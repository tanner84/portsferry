import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const code = readFileSync(new URL('../js/source-images.js', import.meta.url), 'utf8');
const manifest = JSON.parse(readFileSync(new URL('../data/smith/figures.json', import.meta.url)));
function load(fetch) {
  const context = vm.createContext({fetch, window: {}});
  context.window.PF = {}; context.PF = context.window.PF;
  vm.runInContext(code, context);
  return context.PF.sourceImages;
}
const listIds = records => Array.from(records, record => record.id);

test('Smith catalogue initializes once, keeps legacy evidence, and resolves only explicit person/property IDs', async () => {
  let requests = 0;
  const api = load(async url => {
    requests++;
    assert.equal(url, 'data/smith/figures.json');
    return {ok: true, json: async () => manifest};
  });
  const [first, second] = await Promise.all([api.init(), api.init()]);
  assert.equal(requests, 1);
  assert.equal(first.length, manifest.figures.length);
  assert.equal(second.length, first.length);
  assert.ok(api.forProperty({prop_id: 'prop_peachtree_santee'}).some(record => record.image.includes('peachtree-altizer')));
  for (const figure of manifest.figures) {
    for (const id of figure.property_ids || []) assert.ok(listIds(api.forProperty({prop_id: id})).includes(figure.id), `${figure.id}: ${id}`);
    for (const id of figure.individual_ids || []) assert.ok(listIds(api.forIndividual({ind_id: id})).includes(figure.id), `${figure.id}: ${id}`);
  }
  assert.equal(api.forIndividual({ind_id: 'unmatched', surname: 'Britton', name: 'Thomas Port'}).length, 0);
  assert.equal(api.forProperty({prop_id: 'unmatched', name: 'Britton land'}).length, 0);
  assert.equal(api.forProperty(null).length, 0);
  first.pop();
  assert.equal(api.allFigures().length, manifest.figures.length, 'callers cannot remove entries from the shared catalogue');
});

test('missing catalogue is recoverable and never hides Peachtree or embedded source images', async () => {
  let attempts = 0;
  const api = load(async () => {
    attempts++;
    return attempts === 1 ? {ok: false, status: 503} : {ok: true, json: async () => manifest};
  });
  assert.equal((await api.init()).length, 0);
  assert.match(api.loadError, /503/);
  const embedded = {title: 'Local transcription', image: '/source.png'};
  const records = api.forProperty({prop_id: 'prop_peachtree_santee', source_images: [embedded]});
  assert.equal(records.length, 2);
  assert.equal(records[0], embedded);
  assert.equal((await api.init()).length, manifest.figures.length);
  assert.equal(api.loadError, null);
});

test('per-property highlights retain original pixel provenance and do not contaminate the shared figure or another tract', async () => {
  const api = load(async () => ({ok: true, json: async () => manifest}));
  await api.init();
  const figure = api.allFigures().find(item => item.id === 'SMITH_F4.3');
  const entries = Object.entries(figure.property_highlights);
  assert.equal(entries.length, 5);
  for (const [id, annotation] of entries) {
    const selected = api.forProperty(id).find(item => item.id === figure.id);
    assert.notEqual(selected, figure);
    assert.equal(selected.highlight_label, annotation.label);
    assert.equal(selected.highlight.length, annotation.points.length);
    for (let i = 0; i < annotation.points.length; i++) {
      assert.equal(selected.highlight[i][0], annotation.points[i][0] / figure.width);
      assert.equal(selected.highlight[i][1], annotation.points[i][1] / figure.height);
      assert.ok(selected.highlight[i].every(value => value >= 0 && value <= 1));
    }
  }
  assert.equal(figure.highlight, undefined);
  assert.equal(figure.highlight_label, undefined);
});

test('duplicate/invalid manifest entries are ignored without duplicating existing source images', async () => {
  const source = {id: 'F1', image: '/f1.png', property_ids: ['P1'], individual_ids: ['I1']};
  const api = load(async () => ({ok: true, json: async () => ({version: 1, figures: [source, source, null, {id: 'missing'}]})}));
  await api.init();
  assert.equal(api.allFigures().length, 1);
  assert.equal(api.forProperty({prop_id: 'P1', source_images: [source]}).length, 1);
  assert.equal(api.forIndividual({ind_id: 'I1', source_images: [source]}).length, 1);
});

test('viewer waits for decoded pixels and survives reopening before a queued close event', async () => {
  const nodes = [], frames = [];
  let finishDecode;
  const decode = new Promise(resolve => { finishDecode = resolve; });
  const makeNode = tag => {
    const node = {
      tagName: tag.toUpperCase(), children: [], attributes: {}, handlers: {}, style: {},
      clientWidth: 600, clientHeight: 500, naturalWidth: 1505, naturalHeight: 2048,
      classList: {toggle() {}}, hidden: false,
      append(...children) { this.children.push(...children); },
      replaceChildren(...children) { this.children = children; },
      setAttribute(name, value) { this.attributes[name] = value; },
      addEventListener(name, handler) { this.handlers[name] = handler; },
      removeEventListener(name) { delete this.handlers[name]; },
      showModal() { this.open = true; }, focus() {}, decode: () => decode,
    };
    nodes.push(node); return node;
  };
  const context = vm.createContext({
    URL, requestAnimationFrame: callback => frames.push(callback),
    document: {createElement: makeNode, getElementById: id => nodes.find(node => node.id === id), body: makeNode('body')},
    window: {PF: {}, location: {href: 'https://portsferry.test/'}, addEventListener() {}, removeEventListener() {}},
  });
  context.PF = context.window.PF;
  vm.runInContext(code, context);
  context.PF.sourceImages.open({title: 'Full source', image: '/source.webp'});
  const image = nodes.find(node => node.className === 'source-image-full');
  const viewport = nodes.find(node => node.className === 'source-image-viewport');
  const canvas = nodes.find(node => node.className === 'source-image-canvas');
  const loaded = image.handlers.load();
  assert.equal(canvas.hidden, true, 'load alone must not expose an undecoded raster');
  assert.equal(viewport.attributes['aria-busy'], 'true');
  finishDecode();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(canvas.hidden, false);
  assert.equal(viewport.attributes['aria-busy'], 'true', 'remain busy through the paint boundary');
  frames.shift()();
  assert.equal(viewport.attributes['aria-busy'], 'true');
  frames.shift()();
  await loaded;
  assert.equal(viewport.attributes['aria-busy'], 'false');
  assert.ok(parseFloat(canvas.style.width) > 0);
  context.PF.sourceImages.open({title: 'Next image', image: '/missing.webp'});
  const dialog = nodes.find(node => node.tagName === 'DIALOG');
  dialog.handlers.close(); // A queued close from the prior image after this one reopened.
  const nextImage = nodes.filter(node => node.className === 'source-image-full').at(-1);
  const nextViewport = nodes.filter(node => node.className === 'source-image-viewport').at(-1);
  const nextStatus = nodes.filter(node => node.className === 'source-image-status').at(-1);
  nextImage.handlers.error();
  assert.equal(nextViewport.attributes['aria-busy'], 'false', 'stale close must not dispose the new image callbacks');
  assert.equal(nextStatus.hidden, false);
  assert.match(nextStatus.textContent, /could not load/);
});
