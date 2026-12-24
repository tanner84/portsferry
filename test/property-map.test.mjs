import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../js/map.js', import.meta.url), 'utf8');
function setup() {
  const popupCalls = [];
  const map = {
    zoom: 9, groups: new Set(), pans: [], views: [],
    getZoom() { return this.zoom; },
    setView(point, zoom) { this.views.push({point: [...point], zoom}); this.zoom = zoom; return this; },
    hasLayer(layer) { return this.groups.has(layer) || [...this.groups].some(group => group.hasLayer(layer)); },
    addLayer(layer) { this.groups.add(layer); return this; },
    removeLayer(layer) { this.groups.delete(layer); return this; },
    panTo(point, options) { this.pans.push({ point: [...point], options }); return this; },
  };
  function group() {
    return {
      markers: new Set(),
      clearLayers() { this.markers.clear(); return this; },
      addLayer(marker) { this.markers.add(marker); marker._events?.add?.(); return this; },
      hasLayer(marker) { return this.markers.has(marker); },
      getLayers() { return [...this.markers]; },
      addTo(instance) { instance.addLayer(this); return this; },
    };
  }
  const L = {
    divIcon: options => options,
    circle(point, options) { return { point: [...point], options }; },
    marker(point, options) {
      const dot = { style: {} };
      const element = { attributes: {}, setAttribute(k, v) { this.attributes[k] = v; }, querySelector() { return dot; } };
      return {
        point: [...point], options, _events: {}, opened: 0,
        on(name, handler) { this._events[name] = handler; return this; },
        bindTooltip(content, opts) { this.tooltip = { content, opts }; return this; },
        bindPopup(content, opts) { this.popup = { content, opts }; return this; },
        openPopup() { this.opened++; this.renderedPopup = this.popup.content(); this._events.popupopen?.(); return this; },
        getElement() { return element; },
      };
    },
  };
  const PF = { panels: { buildPropertyPopup(property, relationship) {
    const node = { nodeType: 1, property, relationship };
    popupCalls.push(node); return node;
  } } };
  const context = vm.createContext({ window: { PF }, PF, L, console, setTimeout: () => 0, clearTimeout() {} });
  vm.runInContext(source, context);
  PF.map.instance = map;
  PF.map._activeBase = 'mouzon';
  PF.map.setBaseLayer = base => { PF.map._activeBase = base; };
  PF.map.layers = { routes: group().addTo(map), properties: group().addTo(map) };
  return { PF, map, popupCalls };
}
const property = (id, extra = {}) => ({ prop_id: id, name: `Property ${id}`, type: 'Plantation', lat: '33.8', lng: '-79.4', acreage: '100', ...extra });

test('property reference uses a generous keyboard target, escaped tooltip, and real popup DOM', () => {
  const { PF, popupCalls } = setup();
  const p = property('a', { name: '<script>unsafe</script>' });
  PF.map.renderProperties([{ property: p, relationship: 'Owner & tenant' }]);
  const marker = PF.map.layers.routes.getLayers()[0];
  assert.deepEqual([...marker.options.icon.iconSize], [44, 44]);
  assert.equal(marker.options.keyboard, true);
  assert.equal(marker.options.icon.className, 'pf-property-reference-marker');
  assert.match(marker.options.icon.html, /pf-property-reference-dot/);
  assert.match(marker.getElement().attributes['aria-label'], /open property preview/);
  assert.doesNotMatch(marker.tooltip.content, /<script>/);
  assert.match(marker.tooltip.content, /Owner &amp; tenant/);
  marker.openPopup();
  assert.equal(marker.renderedPopup.nodeType, 1);
  assert.equal(popupCalls[0].property, p);
  assert.equal(popupCalls[0].relationship, 'Owner & tenant');
});

test('invalid and unlocated coordinates never create a dot or pan', () => {
  const { PF, map } = setup();
  const invalid = [
    { lat: '' }, { lat: ' ' }, { lat: null }, { lat: undefined }, { lat: true },
    { lng: Infinity }, { lng: '33.4 west' }, { lat: 91 }, { lng: -181 }, { lng: [] },
  ];
  for (const [i, values] of invalid.entries()) {
    const p = property(`bad${i}`, values);
    PF.map.renderProperties([{ property: p }]);
    assert.equal(PF.map.layers.routes.getLayers().length, 0);
    assert.equal(PF.map.openPropertyPopup(p), false);
  }
  assert.equal(map.pans.length, 0);
  assert.equal(PF.map.openPropertyPopup(property('zero', { lat: 0, lng: '0' })), true);
});

test('opening a visible reference reuses its marker and preserves current map zoom', () => {
  const { PF, map, popupCalls } = setup();
  const p = property('a');
  PF.map.renderProperties([{ property: p, relationship: 'old' }], PF.map.layers.properties);
  const marker = PF.map.layers.properties.getLayers()[0];
  map.zoom = 12;
  assert.equal(PF.map.openPropertyPopup(p, 'source-cited association'), true);
  assert.equal(map.getZoom(), 12);
  assert.deepEqual(map.pans[0].point, [33.8, -79.4]);
  assert.equal(PF.map.layers.routes.getLayers().length, 0);
  assert.equal(marker.opened, 1);
  assert.equal(popupCalls.at(-1).relationship, 'source-cited association');
});

test('renders and clears preserve markers in the other property layer and prune stale indexes', () => {
  const { PF } = setup();
  const p = property('a'), q = property('b');
  PF.map.renderProperties([{ property: p }], PF.map.layers.properties);
  const browserMarker = PF.map.layers.properties.getLayers()[0];
  PF.map.renderProperties([{ property: q }]);
  assert.equal(PF.map._visiblePropertyMarker('a'), browserMarker);
  PF.map.clearProperties();
  assert.equal(PF.map._visiblePropertyMarker('a'), browserMarker);
  assert.equal(PF.map._visiblePropertyMarker('b'), null);
  PF.map.layers.properties.clearLayers();
  assert.equal(PF.map._visiblePropertyMarker('a'), null);
  assert.equal(PF.map.openPropertyPopup(p), true);
  assert.equal(PF.map.layers.routes.getLayers().length, 1);
});

test('opening from a list appends a missing reference and reuses hidden routes without duplicates', () => {
  const { PF, map } = setup();
  const p = property('a'), q = property('b');
  PF.map.renderProperties([{ property: p }]);
  const marker = PF.map.layers.routes.getLayers()[0];
  map.removeLayer(PF.map.layers.routes);
  assert.equal(PF.map.openPropertyPopup(p), true);
  assert.equal(PF.map.layers.routes.getLayers()[0], marker);
  assert.equal(PF.map.layers.routes.getLayers().length, 1);
  assert.equal(map.hasLayer(PF.map.layers.routes), true);
  assert.equal(PF.map.openPropertyPopup(q), true);
  assert.equal(PF.map.layers.routes.getLayers().length, 2);
  assert.equal(PF.map._visiblePropertyMarker('a'), marker);
  assert.equal(map.zoom, 9);
});

test('ferry direct preview and sidebar entry use modern map, one 2 km context ring, and preserve the source location', () => {
  const { PF, map } = setup();
  const p = property('PROP_PORTS_FERRY', {lat:'33.88', lng:'-79.40', coordinate_confidence:'Approximate locality ~1–2 km'});
  const original = JSON.stringify(p);
  PF.map.renderProperties([{property:p,relationship:'franchise'}, {property:p,relationship:'estate'}], PF.map.layers.properties);
  const layers = PF.map.layers.properties.getLayers();
  assert.equal(layers.length, 2);
  const ring = layers.find(layer => layer.options.radius === 2000);
  const marker = layers.find(layer => layer.options.icon);
  assert.ok(ring);
  assert.deepEqual(ring.point, [33.88,-79.4]);
  assert.equal(ring.options.interactive, false);
  assert.match(marker.options.icon.className, /pf-ferry-locality-marker/);
  assert.match(marker.tooltip.content, /not a surveyed crossing/);
  assert.equal(PF.map._activeBase, 'mouzon'); // rendering alone does not switch
  // Actual Leaflet source popupopen route: a directly selected marker.
  marker.openPopup();
  assert.equal(PF.map._activeBase, 'osm');
  assert.equal(map.getZoom(), 12);
  assert.deepEqual(map.views[0].point, [33.88,-79.4]);
  PF.map.toggleBaseLayer();
  assert.equal(PF.map._activeBase, 'mouzon'); // user can return deliberately
  assert.equal(PF.map.openPropertyPopup(p), true); // sidebar/search route
  assert.equal(PF.map._activeBase, 'osm');
  assert.deepEqual(map.pans.at(-1).point, [33.88,-79.4]);
  assert.equal(JSON.stringify(p), original);
  // The historical-map style hides the metric ring, not the reference marker.
  const css = readFileSync(new URL('../css/properties.css', import.meta.url), 'utf8');
  assert.match(css, /\.pf-base-mouzon \.pf-ferry-context-ring \{ display: none; \}/);
  PF.map.toggleBaseLayer();
  PF.map.openPropertyPopup(property('other'));
  assert.equal(PF.map._activeBase, 'mouzon');
});
