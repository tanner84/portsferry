import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const repo = new URL('../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('data/smith/figures.json', repo), 'utf8'));
const byId = new Map(manifest.figures.map(figure => [figure.id, figure]));
function asset(path) {
  assert.match(path, /^\/assets\/sources\/smith\/fig-\d+-\d+(?:-thumb)?\.webp$/);
  return readFileSync(fileURLToPath(new URL(path.slice(1), repo)));
}
test('Smith catalog contains all 33 figures with distinct viewer and thumbnail assets', () => {
  assert.equal(manifest.version, 1);
  assert.equal(manifest.figures.length, 33);
  assert.equal(byId.size, 33);
  for (const figure of manifest.figures) {
    const full = asset(figure.image);
    const thumb = asset(figure.thumbnail);
    assert.equal(full.toString('ascii', 0, 4), 'RIFF');
    assert.equal(full.toString('ascii', 8, 12), 'WEBP');
    assert.equal(thumb.toString('ascii', 8, 12), 'WEBP');
    assert.ok(full.includes(Buffer.from('VP8L')), `${figure.id}: full scan must use lossless WebP`);
    assert.equal(createHash('sha256').update(full).digest('hex'), figure.image_sha256);
    assert.equal(full.length, figure.image_bytes);
    assert.equal(thumb.length, figure.thumbnail_bytes);
    assert.ok(figure.width > figure.thumbnail_width && figure.height > figure.thumbnail_height);
    assert.ok(figure.thumbnail_width <= 384);
    assert.match(figure.original_filename, /^Smith_Fig.+\.png$/);
    assert.ok(figure.citation && figure.caption && figure.source_credits && figure.note);
    assert.ok(figure.source_ids.includes('SRC_SMITH_2021'));
    assert.ok(Array.isArray(figure.property_ids) && Array.isArray(figure.individual_ids));
  }
});
test('parcel source images remain linked only to their reviewed records', () => {
  assert.deepEqual(byId.get('SMITH_F3.2').property_ids, ['PROP_MICHIE_1783_313']);
  assert.deepEqual(byId.get('SMITH_F4.4').property_ids, ['PROP_PORT_336_S213184_6_68']);
  assert.deepEqual(byId.get('SMITH_F4.4').individual_ids, ['ind_082']);
  const ferryContext = manifest.figures.filter(figure => figure.property_ids.includes('PROP_PORTS_FERRY'));
  assert.deepEqual(ferryContext.map(figure => figure.id).sort(), ['SMITH_F8.4', 'SMITH_F8.5']);
  for (const figure of ferryContext) {
    assert.equal(figure.association_type, 'general_ferry_area_archaeological_context');
    assert.match(figure.note, /general ferry-area archaeological context only/);
    assert.match(figure.note, /does not establish a parcel boundary, confirmed ferry landing, or confirmed redoubt/);
    assert.match(figure.source_credits, /Brock Shattuck/);
  }
  assert.ok(!manifest.figures.some(figure => figure.individual_ids.includes('ind_151')));
  assert.deepEqual(byId.get('SMITH_F8.21').individual_ids, []);
  for (const id of ['SMITH_F1.1', 'SMITH_F1.2', 'SMITH_F3.1', 'SMITH_F3.3']) {
    assert.equal(byId.get(id).association_type, 'general_landscape_context');
  }
});
test('Canady highlights are closed source-image traces for five reviewed parcels', () => {
  const figure = byId.get('SMITH_F4.3');
  assert.equal(figure.property_ids.length, 10);
  const highlights = figure.property_highlights;
  assert.deepEqual(Object.keys(highlights).sort(), [1, 2, 5, 6, 7].map(n => `PROP_CANADY_BRITTONSNECK_${String(n).padStart(2, '0')}`));
  for (const [propId, highlight] of Object.entries(highlights)) {
    assert.ok(figure.property_ids.includes(propId));
    assert.equal(highlight.coordinate_space, 'image_pixels');
    assert.ok(highlight.points.length >= 4);
    assert.deepEqual(highlight.points[0], highlight.points.at(-1));
    for (const [x, y] of highlight.points) {
      assert.ok(Number.isFinite(x) && x >= 0 && x <= figure.width);
      assert.ok(Number.isFinite(y) && y >= 0 && y <= figure.height);
    }
  }
});
test('source discrepancies remain visible in the catalog', () => {
  assert.match(byId.get('SMITH_F8.1').caption, /28MA206/);
  assert.match(byId.get('SMITH_F8.1').note, /repeats I/);
  assert.match(byId.get('SMITH_F8.16').caption, /38FL382/);
  assert.match(byId.get('SMITH_F8.16').note, /38FL282/);
  assert.match(byId.get('SMITH_F8.6').note, /relic collector camp/);
});
