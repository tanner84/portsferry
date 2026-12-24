import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function environment() {
  const PF = {};
  const ctx = vm.createContext({ PF, window: { PF }, console });
  vm.runInContext(readFileSync(new URL('../js/data.js', import.meta.url), 'utf8'), ctx);
  vm.runInContext(readFileSync(new URL('../js/panels.js', import.meta.url), 'utf8'), ctx);
  return { PF, ctx };
}

test('property evidence resolves mixed-delimiter citations and preserves an undated qualified connection', () => {
  const { PF } = environment();
  PF.data.raw = {
    PROPERTIES: [{ prop_id: 'prop_plat', name: '336-acre plat', lat: '', lng: '' }],
    SOURCES: [{ src_id: 'SRC_PLAT' }, { src_id: 'SRC_SMITH' }],
    IND_PROPERTY: [{ ind_id: 'ind_082', prop_id: 'prop_plat', relationship: 'Named in reproduced plat caption',
      role: 'Caption association; ownership and tenure not established.', date_from: '', date_to: '',
      source_ids: ' SRC_PLAT, SRC_SMITH | SRC_PLAT ' }],
  };
  const [connection] = PF.data.getIndividualProperties('ind_082');
  assert.equal(connection.role, 'Caption association; ownership and tenure not established.');
  assert.equal(connection.date_from, '');
  assert.equal(connection.date_to, '');
  assert.deepEqual(Array.from(connection.source_ids), ['SRC_PLAT', 'SRC_SMITH']);
  assert.deepEqual(Array.from(PF.data.getSourcesForEntity(connection), row => row.src_id), ['SRC_PLAT', 'SRC_SMITH']);
  assert.deepEqual(Array.from(PF.data.getSourcesForEntity({ source_ids: 'SRC_PLAT,missing|SRC_SMITH' }), row => row.src_id), ['SRC_PLAT', 'SRC_SMITH']);
});

test('individual property connections render source qualifications without claiming tenure or injecting markup', () => {
  const { PF, ctx } = environment();
  PF.data.raw.SOURCES = [{ src_id: 'SRC_PLAT', title: 'Caption <only>' }];
  ctx.connections = [{ property: { prop_id: 'prop_1', name: '<img src=x onerror=bad()>', type: 'Plat', acreage: '0' },
    relationship: 'Named in caption', role: 'Identity <unresolved>', date_from: '', date_to: '', source_ids: ['SRC_PLAT'] }];
  const html = vm.runInContext('_buildPropertyHoldings(connections)', ctx);
  assert.match(html, /Property connections/);
  assert.match(html, /data-prop-id="prop_1"/);
  assert.match(html, /Named in caption/);
  assert.match(html, /Identity &lt;unresolved&gt;/);
  assert.match(html, /Caption &lt;only&gt;/);
  assert.doesNotMatch(html, /<img|from |0 acres|Property holdings/);
});

test('property popup uses text nodes and offers evidence and the property record without changing map zoom', () => {
  const { PF, ctx } = environment();
  const nodes = [];
  ctx.document = { createElement(tag) {
    const node = { tag, children: [], listeners: {}, textContent: '',
      append(...items) { this.children.push(...items); },
      addEventListener(event, action) { this.listeners[event] = action; },
      setAttribute() {},
    };
    Object.defineProperty(node, 'innerHTML', { set() { throw new Error('Popup must use safe DOM text'); } });
    nodes.push(node); return node;
  } };
  const property = { prop_id: 'prop_1', name: '<script>bad()</script>', lat: '33.8', lng: '-79.3', coordinate_confidence: 'Approximate' };
  PF.data.raw = { IND_PROPERTY: [], INDIVIDUALS: [] };
  let selected;
  PF.panels.showProperty = (...args) => { selected = args; };
  PF.sourceImages = {
    forProperty: () => [{ id: 'figure_1' }, { id: 'figure_2' }],
    gallery(figures) { assert.equal(figures.length, 1); return { tag: 'gallery' }; },
  };
  PF.map = new Proxy({}, { get() { throw new Error('Building or reading a popup must not move the map'); } });
  const popup = PF.panels.buildPropertyPopup(property, 'Named in caption');
  assert.equal(popup.children[0].textContent, '<script>bad()</script>');
  assert.equal(popup.children[1].textContent, 'Approximate');
  assert.ok(popup.children.some(node => node.tag === 'gallery'));
  const openRecord = nodes.find(node => node.textContent === 'Open property record');
  openRecord.listeners.click();
  assert.equal(selected[0], property);
  assert.equal(selected[1], 'Named in caption');
});

test('location status rejects absent, malformed, or out-of-range coordinates', () => {
  const { ctx } = environment();
  for (const property of [
    { lat: '', lng: '' }, { lat: null, lng: null }, { lat: '33wrong', lng: '-79' },
    { lat: '91', lng: '-79' }, { lat: '33', lng: '-181' },
  ]) {
    ctx.property = property;
    assert.equal(vm.runInContext('_propertyHasLocation(property)', ctx), false);
  }
  ctx.property = { lat: '33.8', lng: '-79.3' };
  assert.equal(vm.runInContext('_propertyHasLocation(property)', ctx), true);
});

test('ferry preview deduplicates exact people while full property panel retains each role and source', () => {
  const {PF, ctx} = environment();
  const nodes=[];
  ctx.document = {
    createElement(tag) { const n={tag,children:[],textContent:'',listeners:{},append(...items){this.children.push(...items)},addEventListener(e,f){this.listeners[e]=f}};nodes.push(n);return n; },
    getElementById:()=>null, querySelectorAll:()=>[]
  };
  const prop = {prop_id:'PROP_PORTS_FERRY',name:'Port’s Ferry',lat:'33.88',lng:'-79.40',coordinate_confidence:'Approximate ~1–2 km',region:'Pee Dee'};
  PF.data.raw={PROPERTIES:[prop],INDIVIDUALS:[{ind_id:'frances',full_name:'Frances Port'},{ind_id:'mary',full_name:'Mary Port Snow'}],
    IND_PROPERTY:[{prop_id:prop.prop_id,ind_id:'frances',relationship:'Legal ferry franchise',role:'1778 right',source_ids:'S1'},
      {prop_id:prop.prop_id,ind_id:'frances',relationship:'Landholder',role:'1811 will',source_ids:'S2'},
      {prop_id:prop.prop_id,ind_id:'mary',relationship:'Devisee',source_ids:'S2'}],
    SOURCES:[{src_id:'S1',title:'1778 charter'},{src_id:'S2',title:'1811 will'}]};
  PF.sourceImages={forProperty:()=>[]};
  let focused; PF.map={focusFerryLocality(p){focused=p;}};
  ctx.capture=(title,html)=>{ctx.capturedHtml=html};
  vm.runInContext('_showEntity = capture',ctx);
  const popup = PF.panels.buildPropertyPopup(prop);
  assert.equal(popup.children.filter(n=>n.textContent==='Frances Port').length,1);
  assert.equal(popup.children.filter(n=>n.textContent==='Mary Port Snow').length,1);
  assert.match(popup.children.map(n=>n.textContent).join(' '), /2 km context radius.*not an exact ferry landing.*displaced/);
  PF.panels.showProperty(prop);
  assert.equal(focused,prop);
  assert.match(ctx.capturedHtml,/Legal ferry franchise/);
  assert.match(ctx.capturedHtml,/Landholder/);
  assert.match(ctx.capturedHtml,/1778 charter/);
  assert.match(ctx.capturedHtml,/1811 will/);
  assert.equal(PF.data.raw.IND_PROPERTY.length,3);
});
