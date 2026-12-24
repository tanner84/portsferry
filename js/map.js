/**
 * map.js — Leaflet map initialization and marker management
 * Ports Ferry Narrative GIS
 */

window.PF = window.PF || {};
PF.map = {};

/* ================================================================
   CONFIGURATION
   ================================================================ */
const MAP_CONFIG = {
  /* Cumberland County, NC — approximate centroid */
  center: [35.05, -78.88],
  zoom:   10,
  minZoom: 6,
  maxZoom: 18,

  /* Mouzon 1775 — locally hosted, globally affine regional fit.
     Source/provenance and measured residuals live in the manifest. */
  mouzonManifestURL:  'data/gis/mouzon-1775.json?v=20260913',
  mouzonOpacity:      0.9,

  /* OSM fallback */
  osmTileURL:         'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  osmAttribution:     '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};

/* ================================================================
   Affiliation → marker fill color
   Ten-category taxonomy. Keys are stored affiliation field values
   (canonical mixed-case + lowercase for lookup safety).
   CSS custom properties in style.css must match these values exactly.
   ================================================================ */
const PIN_COLORS = {
  /* Patriot side — blue spectrum */
  'Continental Army':     '#1a3a6b',
  'continental army':     '#1a3a6b',
  'State Line':           '#2e6da4',
  'state line':           '#2e6da4',
  'Patriot Militia':      '#5b9bd5',
  'patriot militia':      '#5b9bd5',
  'Patriot Volunteer':    '#a8c8e8',
  'patriot volunteer':    '#a8c8e8',

  /* Loyalist / British side — red spectrum */
  'British Regular':      '#6b1a1a',
  'british regular':      '#6b1a1a',
  'Provincial Corps':     '#a43232',
  'provincial corps':     '#a43232',
  'Loyalist Militia':     '#c45c5c',
  'loyalist militia':     '#c45c5c',
  'Associated Loyalist':  '#d89090',
  'associated loyalist':  '#d89090',

  /* Neutral / Unknown */
  'Unknown':              '#888888',
  'unknown':              '#888888',
  'Neutral':              '#b8a882',
  'neutral':              '#b8a882',

  /* Legacy aliases — old seed data used bare "Loyalist" / "Patriot".
     Map to Loyalist Militia / Patriot Militia respectively.
     Remove once seed data and Sheets are updated to full taxonomy. */
  'Loyalist':             '#c45c5c',
  'loyalist':             '#c45c5c',
  'Patriot':              '#5b9bd5',
  'patriot':              '#5b9bd5',
};

/* Tier → pin size (diameter px) */
const PIN_SIZES = {
  Command:   15,
  Company:   10,
  Exception: 13,
};

/* ================================================================
   Initialization
   ================================================================ */
PF.map.init = function () {
  /* ── Base layers ────────────────────────────────────────────── */
  const osmLayer = L.tileLayer(MAP_CONFIG.osmTileURL, {
    attribution: MAP_CONFIG.osmAttribution,
    maxZoom:     MAP_CONFIG.maxZoom,
  });

  const mouzonLayer = PF.mouzon.createLayer({
    manifestURL: MAP_CONFIG.mouzonManifestURL,
    opacity: MAP_CONFIG.mouzonOpacity,
    pane: 'mouzonPane',
  });

  /* ── Map instance ───────────────────────────────────────────── */
  PF.map.instance = L.map('map', {
    center:     MAP_CONFIG.center,
    zoom:       MAP_CONFIG.zoom,
    minZoom:    MAP_CONFIG.minZoom,
    maxZoom:    MAP_CONFIG.maxZoom,
    layers:     [],
    zoomControl: false,          // repositioned below to avoid panel overlap
  });

  /* Keep the already-parchment Mouzon scan out of the CSS filter used to
     subdue modern OSM tiles. Research vectors and markers remain above it. */
  const mouzonPane = PF.map.instance.createPane('mouzonPane');
  mouzonPane.style.zIndex = '200';
  mouzonLayer.addTo(PF.map.instance);
  document.getElementById('map').classList.add('pf-base-mouzon');

  L.control.zoom({ position: 'topright' }).addTo(PF.map.instance);

  /* One shared GIS overlay control. New research layers register here. */
  PF.map.overlayControl = L.control.layers({}, {}, {
    position:  'bottomright',
    collapsed: window.innerWidth <= 767,
  }).addTo(PF.map.instance);

  /* ── Data layer groups ──────────────────────────────────────── */
  PF.map.layers = {
    mouzon:      mouzonLayer,
    osm:         osmLayer,
    churches:    L.layerGroup().addTo(PF.map.instance),
    individuals: L.layerGroup().addTo(PF.map.instance),
    network:     L.layerGroup().addTo(PF.map.instance),
    assembly:    L.layerGroup().addTo(PF.map.instance),
    properties:  L.layerGroup().addTo(PF.map.instance),
    routes:      L.layerGroup().addTo(PF.map.instance),
  };

  PF.map._activeBase = 'mouzon';
  PF.map._mouzonFallbackTriggered = false;

  const fallBackToModernMap = event => {
    const detail = event && (event.error || event.panel || event);
    console.error('[PF.map] Mouzon layer failed; showing OpenStreetMap.', detail);
    if (PF.map._activeBase !== 'mouzon' || PF.map._mouzonFallbackTriggered) return;
    PF.map._mouzonFallbackTriggered = true;
    PF.map.setBaseLayer('osm');
    const button = document.getElementById('layer-toggle');
    button.title = 'Mouzon map unavailable — click to retry';
  };
  mouzonLayer.on('loaderror', fallBackToModernMap);
  mouzonLayer.on('panelerror', fallBackToModernMap);

  /* ── Layer toggle button ────────────────────────────────────── */
  document.getElementById('layer-toggle').addEventListener('click', PF.map.toggleBaseLayer);

  /* ── Church burned-state sync on timeline tick ──────────────────
     timeline.js documents: "Other modules subscribe by replacing or
     wrapping this function." We wrap _onDateChange here so church
     markers update in real time as the slider moves, without touching
     any other module.
     Churches are re-rendered only when the church layer is actively
     shown (i.e. not in individual-only view and not in battle mode). */
  const _origOnDateChange = PF.timeline._onDateChange;
  PF.timeline._onDateChange = function (date) {
    _origOnDateChange.call(this, date);
    const inBattle = PF.battle && PF.battle._active;
    const view     = PF.panels && PF.panels._currentView;
    /* Suppress individual markers outside individual view —
       _origOnDateChange always calls renderIndividuals; undo it here. */
    if (view !== 'individual') {
      PF.map.layers.individuals.clearLayers();
    }
    // Battle browse markers share the individuals group. A timeline tick
    // clears that group twice; restore the existing battle-site view without
    // fitting the map again or disturbing a selected animated battle.
    if (!inBattle && view === 'battle') {
      PF.panels._renderBattleMarkers();
    }
    if (!inBattle && view !== 'individual' && view !== 'property') {
      PF.map.renderChurches(PF.data.getMappableChurches(), date);
    }
  };

  console.info('[PF.map] Map initialized. Center:', MAP_CONFIG.center, 'Zoom:', MAP_CONFIG.zoom);
};

/* ================================================================
   Base layer toggle
   ================================================================ */
PF.map.setBaseLayer = function (base) {
  const { instance, layers } = PF.map;
  const btn = document.getElementById('layer-toggle');

  if (base === 'osm') {
    instance.removeLayer(layers.mouzon);
    instance.addLayer(layers.osm);
    instance.getContainer().classList.remove('pf-base-mouzon');
    PF.map._activeBase = 'osm';
    btn.textContent = 'Mouzon, 1775';
    btn.title = 'Show Mouzon’s 1775 historical map';
    btn.setAttribute('aria-label', 'Show Mouzon’s 1775 historical map');
  } else {
    instance.removeLayer(layers.osm);
    PF.map._mouzonFallbackTriggered = false;
    instance.addLayer(layers.mouzon);
    instance.getContainer().classList.add('pf-base-mouzon');
    PF.map._activeBase = 'mouzon';
    btn.textContent = 'Modern map';
    btn.title = 'Show the modern OpenStreetMap base layer';
    btn.setAttribute('aria-label', 'Show the modern OpenStreetMap base layer');
  }
};

PF.map.toggleBaseLayer = function () {
  PF.map.setBaseLayer(PF.map._activeBase === 'mouzon' ? 'osm' : 'mouzon');
};

/** Register a research overlay in the shared GIS layer control. */
PF.map.registerOverlay = function (layer, label) {
  if (!PF.map.overlayControl) {
    throw new Error('Map overlay control is not initialized');
  }
  PF.map.overlayControl.addOverlay(layer, label);
};

/* ================================================================
   Marker factories
   ================================================================ */

/**
 * Circular div icon for individuals.
 * Command tier = larger; Exception tier = medium with dashed ring.
 */
PF.map.makeIndividualIcon = function (individual) {
  const color = PF.map.affiliationColor(individual.affiliation);
  const size  = PIN_SIZES[individual.tier] || PIN_SIZES.Company;
  const ring  = individual.tier === 'Exception'
    ? `outline: 2px dashed ${color}; outline-offset: 2px;`
    : '';

  return L.divIcon({
    className: '',
    html: `<div style="
      width:${size}px; height:${size}px;
      background:${color};
      border: 2px solid rgba(255,255,255,0.55);
      border-radius: 50%;
      box-shadow: 0 1px 5px rgba(0,0,0,0.55);
      ${ring}
    "></div>`,
    iconSize:   [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor:[0, -size / 2 - 2],
  });
};

/**
 * Diamond icon for churches.
 * @param {boolean} [burned=false] — if true, render in destroyed/burned state
 */
PF.map.makeChurchIcon = function (burned) {
  if (burned) {
    /* Charcoal diamond with orange-red border and glow — burned/destroyed */
    return L.divIcon({
      className: '',
      html: `<div style="
        width:11px; height:11px;
        background:#1a0800;
        border: 2px solid #cc4400;
        transform: rotate(45deg);
        box-shadow: 0 0 6px rgba(200,60,0,0.65), 0 1px 3px rgba(0,0,0,0.7);
      "></div>`,
      iconSize:   [11, 11],
      iconAnchor: [5, 5],
      popupAnchor:[0, -8],
    });
  }
  /* Normal standing church */
  return L.divIcon({
    className: '',
    html: `<div style="
      width:11px; height:11px;
      background:#6b5528;
      border: 2px solid rgba(255,255,255,0.6);
      transform: rotate(45deg);
      box-shadow: 0 1px 5px rgba(0,0,0,0.55);
    "></div>`,
    iconSize:   [11, 11],
    iconAnchor: [5, 5],
    popupAnchor:[0, -8],
  });
};

/* ================================================================
   Render methods
   ================================================================ */

/**
 * Render church pins.
 * Clears and rebuilds PF.map.layers.churches.
 * @param {Array}  churches — CHURCHES rows
 * @param {Date}   [date]   — current timeline date; defaults to PF.timeline.currentDate
 */
PF.map.renderChurches = function (churches, date) {
  const currentDate = date || (PF.timeline && PF.timeline.currentDate) || new Date();
  PF.map.layers.churches.clearLayers();

  churches.forEach(ch => {
    const lat = PF.data._parseCoord(ch.lat);
    const lng = PF.data._parseCoord(ch.lng);
    if (lat === null || lng === null) return;

    /* Determine burned state */
    const burnedAt = _parseBurnedDate(ch.burned_date);
    const burned   = burnedAt !== null && currentDate >= burnedAt;

    const marker = L.marker([lat, lng], {
      icon:  PF.map.makeChurchIcon(burned),
      title: ch.name || '',
      zIndexOffset: 100,
    });

    const burnedNote = burned
      ? `<br><em style="color:#e07040">Burned ${_mapEsc(ch.burned_date)}</em>`
      : '';
    const basinNote = _basinTooltipLine(lat, lng);

    marker.bindTooltip(
      `<strong>${_mapEsc(ch.name || 'Church')}</strong>` +
      `<br>${_mapEsc(ch.denomination || '')} · est. ${ch.founded_yr || '?'}` +
      burnedNote + basinNote,
      { direction: 'top', offset: [0, -10], className: 'pf-tooltip' }
    );

    marker.on('click', () => PF.panels.showChurch(ch));
    PF.map.layers.churches.addLayer(marker);
  });
};

/**
 * Render individual pins for Command, Company, and Exception tier.
 * Clears and rebuilds PF.map.layers.individuals.
 * @param {Array} individuals — INDIVIDUALS rows
 */
PF.map.renderIndividuals = function (individuals) {
  PF.map.layers.individuals.clearLayers();
  PF.map._individualMarkers = new Map();   // ind_id → marker

  const renderTiers = new Set(['Command', 'Company', 'Exception']);
  const view = PF.panels?._currentView;
  const selectedId = view === 'individual' ? PF.panels._selectedIndividualId : null;
  const selectedNetwork = new Set(selectedId ? [selectedId, ...PF.data.getNetworkNeighbors(selectedId).map(n => n.individual.ind_id)] : []);

  individuals.forEach(ind => {
    if (['individual', 'unit'].includes(view) && !PF.panels.matchesAffiliation(ind.affiliation)) return;
    if (!renderTiers.has(ind.tier) && !(ind.tier === 'Network' && selectedNetwork.has(ind.ind_id))) return;

    const lat = PF.data._parseCoord(ind.lat);
    const lng = PF.data._parseCoord(ind.lng);
    if (lat === null || lng === null) return;

    const marker = L.marker([lat, lng], {
      icon:  PF.map.makeIndividualIcon(ind),
      title: ind.full_name || '',
      zIndexOffset: ind.ind_id === selectedId ? 300 : 0,
    });

    marker.bindTooltip(
      `<strong>${_mapEsc(ind.full_name || 'Unknown')}</strong>` +
      `<br>${_mapEsc(ind.affiliation || 'Unknown')} · ${_mapEsc(ind.tier || '')}` +
      (ind.rank ? `<br><em>${_mapEsc(ind.rank)}</em>` : '') +
      (ind.location_observation ? `<br>${ind.location_observation.last_known ? 'Last documented' : 'Documented'}: ${_mapEsc(ind.location_observation.date_from)} · ${_mapEsc(ind.location_place?.name || '')}<br>${_mapEsc(ind.location_observation.source_page || '')}` : '') +
      _basinTooltipLine(lat, lng),
      { direction: 'top', offset: [0, -10], className: 'pf-tooltip' }
    );

    marker.on('click', () => {
      PF.panels.showIndividual(ind);
      PF.network.renderForIndividual(ind.ind_id);
    });

    PF.map.layers.individuals.addLayer(marker);
    PF.map._individualMarkers.set(ind.ind_id, marker);
  });
  PF.network.clear();
  if (selectedId) PF.network.renderForIndividual(selectedId);
  PF.panels?.updateIndividualMapStatus?.();
};

/**
 * Remove specific individual markers from the individuals layer.
 * Used by showChurch to hide congregation members before animation.
 * @param {Set<string>} indIds — set of ind_id values to hide
 */
PF.map.hideIndividuals = function (indIds) {
  if (!PF.map._individualMarkers) return;
  indIds.forEach(id => {
    const marker = PF.map._individualMarkers.get(id);
    if (marker) PF.map.layers.individuals.removeLayer(marker);
  });
};

/* ================================================================
   Map interactions
   ================================================================ */

/**
 * Pan and zoom to a coordinate.
 * @param {number} lat
 * @param {number} lng
 * @param {number} [zoom=13]
 */
PF.map.focusOn = function (lat, lng, zoom) {
  PF.map.instance.setView([lat, lng], zoom || 13, { animate: true, duration: 0.6 });
};

/**
 * Draw a dashed circle around a church to indicate its parish area.
 * Replaces any previous highlight.
 * @param {number} lat
 * @param {number} lng
 * @param {number} [radius=2500] metres
 */
PF.map.highlightChurch = function (lat, lng, radius) {
  if (PF.map._churchHighlight) {
    PF.map.instance.removeLayer(PF.map._churchHighlight);
  }
  PF.map._churchHighlight = L.circle([lat, lng], {
    radius:      radius || 2500,
    color:       '#6b5528',
    fillColor:   '#6b5528',
    fillOpacity: 0.05,
    weight:      1.5,
    dashArray:   '5 4',
  }).addTo(PF.map.instance);
};

/**
 * Animate congregation assembly.
 * Fades in member markers, scattered around the church if they
 * have no coordinates of their own, staggered over time.
 *
 * @param {Array}  members    — INDIVIDUALS rows
 * @param {number} churchLat
 * @param {number} churchLng
 */
PF.map.animateAssembly = function (members, churchLat, churchLng) {
  PF.map.layers.assembly.clearLayers();

  members.forEach((ind, i) => {
    let lat = PF.data._parseCoord(ind.lat);
    let lng = PF.data._parseCoord(ind.lng);

    /* Scatter individuals without coords around the church */
    if (lat === null || lng === null) {
      const angle = (i / Math.max(members.length, 1)) * 2 * Math.PI;
      const r     = 0.008 + (i % 5) * 0.004;
      lat = churchLat + r * Math.sin(angle);
      lng = churchLng + r * Math.cos(angle);
    }

    const color = PF.map.affiliationColor(ind.affiliation);

    const marker = L.circleMarker([lat, lng], {
      radius:      5,
      color:       color,
      fillColor:   color,
      fillOpacity: 0,
      weight:      1.5,
      opacity:     0,
    });

    marker.addTo(PF.map.layers.assembly);
    marker.bindTooltip(
      `${_mapEsc(ind.full_name || 'Unknown')}<br><em>${_mapEsc(ind.affiliation || '')}</em>`,
      { className: 'pf-tooltip' }
    );
    marker.on('click', () => PF.panels.showIndividual(ind));

    /* Staggered CSS transition emulated with setTimeout */
    setTimeout(() => {
      marker.setStyle({ fillOpacity: 0.85, opacity: 1 });
    }, i * 45 + 80);
  });
};

/**
 * Clear the assembly animation layer.
 */
PF.map.clearAssembly = function () {
  PF.map.layers.assembly.clearLayers();
};

/* ================================================================
   Property reference dots — selected-person and Properties layers.
   These points are references, not parcel boundaries or centroids.
   ================================================================ */

PF.map._propertyMarkersByLayer = new Map();

/* Accept complete numeric coordinates only. Empty values must never
   become zero and partial strings such as "33.8 north" are not points. */
PF.map._propertyCoordinates = function (property) {
  if (!property) return null;
  const number = value => {
    if (typeof value !== 'number' && typeof value !== 'string') return null;
    if (typeof value === 'string' && !value.trim()) return null;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  };
  const lat = number(property.lat), lng = number(property.lng);
  if (lat === null || lng === null || lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  return [lat, lng];
};

/* Port's Ferry is a source-derived 1–2 km locality, not a surveyed point.
   Keep the source WGS84 coordinate and the schematic Mouzon raster separate. */
PF.map.isFerryLocality = property => property?.prop_id === 'PROP_PORTS_FERRY';

PF.map.focusFerryLocality = function (property) {
  if (!PF.map.isFerryLocality(property)) return false;
  const point = PF.map._propertyCoordinates(property);
  const map = PF.map.instance;
  if (!point || !map) return false;
  if (PF.map._activeBase !== 'osm') PF.map.setBaseLayer('osm');
  if (map.getZoom() < 12) map.setView(point, 12, { animate: false });
  return true;
};

PF.map._visiblePropertyMarker = function (propId) {
  for (const [layer, markers] of PF.map._propertyMarkersByLayer) {
    const marker = markers.get(propId);
    if (!marker) continue;
    /* Other views may clear a group directly. Discard stale index entries. */
    if (!layer.hasLayer(marker)) { markers.delete(propId); continue; }
    if (PF.map.instance?.hasLayer(layer) && PF.map.instance.hasLayer(marker)) return marker;
  }
  return null;
};

PF.map._bindPropertyPopup = function (marker, property, relationship) {
  marker.bindPopup(() => PF.panels.buildPropertyPopup(property, relationship), {
    className: 'pf-property-popup', maxWidth: 340, minWidth: 220,
  });
};

PF.map._createPropertyMarker = function (property, relationship, layer) {
  const point = PF.map._propertyCoordinates(property);
  if (!point) return null;
  const ferry = PF.map.isFerryLocality(property);
  const prior = PF.map._propertyMarkersByLayer.get(layer)?.get(property.prop_id);
  // Multiple sourced roles must not render the same locality circle twice.
  if (ferry && prior && layer.hasLayer(prior)) return prior;
  const icon = L.divIcon({
    className: 'pf-property-reference-marker' + (ferry ? ' pf-ferry-locality-marker' : '') + (layer === PF.map.layers.routes && PF.panels?._selectedIndividualId ? ' pf-property-preview-marker' : ''),
    html: '<span class="pf-property-reference-dot" aria-hidden="true"></span>',
    iconSize: [44, 44], iconAnchor: [22, 22], popupAnchor: [0, -8],
  });
  const marker = L.marker(point, {
    icon, keyboard: true, title: property.name || property.prop_id,
    zIndexOffset: 200,
  });
  marker.on('add', () => {
    const element = marker.getElement();
    if (element) {
      element.setAttribute('aria-label', `${property.name || property.prop_id} — ${ferry ? 'approximate locality — ' : ''}open property preview`);
      element.setAttribute('role', 'button');
    }
  });
  const acreageLine = property.acreage ? `<br>${_mapEsc(property.acreage)} acres` : '';
  const relLine = relationship ? `<br><em>${_mapEsc(relationship)}</em>` : '';
  marker.bindTooltip(
    `<strong>${_mapEsc(property.name || property.prop_id)}</strong>` +
    (property.type ? `<br>${_mapEsc(property.type)}` : '') + acreageLine + relLine +
    (ferry ? '<br>Approximate 2 km context; not a surveyed crossing. Mouzon may be displaced.' : '') +
    _basinTooltipLine(point[0], point[1]),
    { direction: 'top', offset: [0, -10], className: 'pf-tooltip' }
  );
  PF.map._bindPropertyPopup(marker, property, relationship);
  if (ferry) {
    layer.addLayer(L.circle(point, {
      radius: 2000, color: '#8b5b1e', weight: 2, dashArray: '6 5',
      fillColor: '#c8a86b', fillOpacity: 0.12, interactive: false,
      className: 'pf-ferry-context-ring',
    }));
    // Leaflet emits popupopen on the source marker for mouse, keyboard,
    // and programmatically opened previews. A manual base toggle remains valid.
    marker.on('popupopen', () => PF.map.focusFerryLocality(property));
  }
  layer.addLayer(marker);
  let index = PF.map._propertyMarkersByLayer.get(layer);
  if (!index) PF.map._propertyMarkersByLayer.set(layer, index = new Map());
  index.set(property.prop_id, marker);
  return marker;
};

/** Render only the requested layer; keep the other property index intact. */
PF.map.renderProperties = function (propLinks, layer = PF.map.layers.routes) {
  layer.clearLayers();
  PF.map._propertyMarkersByLayer.set(layer, new Map());
  (propLinks || []).forEach(({ property, relationship }) => {
    if (property) PF.map._createPropertyMarker(property, relationship, layer);
  });
};

/** Open a geographic reference at the current zoom. Unlocated records
    remain available in the property list and source-image viewer. */
PF.map.openPropertyPopup = function (property, relationship) {
  const point = PF.map._propertyCoordinates(property);
  if (!point || !PF.map.instance) return false;
  PF.map.focusFerryLocality(property);
  let marker = PF.map._visiblePropertyMarker(property.prop_id);
  if (!marker) {
    const layer = PF.map.layers.routes;
    if (!layer) return false;
    const indexed = PF.map._propertyMarkersByLayer.get(layer)?.get(property.prop_id);
    if (indexed && layer.hasLayer(indexed)) marker = indexed;
    if (!PF.map.instance.hasLayer(layer)) layer.addTo(PF.map.instance);
    if (!marker) marker = PF.map._createPropertyMarker(property, relationship, layer);
  }
  PF.map._bindPropertyPopup(marker, property, relationship);
  PF.map.instance.panTo(point, { animate: false });
  marker.openPopup();
  return true;
};

/** Briefly pulse a visible property reference dot. */
PF.map.pulseProperty = function (propId) {
  const marker = PF.map._visiblePropertyMarker(propId);
  const dot = marker?.getElement()?.querySelector('.pf-property-reference-dot');
  if (!dot) return;
  dot.style.filter = 'brightness(2.2) drop-shadow(0 0 5px #c8a86b)';
  setTimeout(() => { dot.style.filter = ''; }, 700);
};

/** Clear selected-person references without losing the Properties layer. */
PF.map.clearProperties = function () {
  const layer = PF.map.layers.routes;
  layer.clearLayers();
  PF.map._propertyMarkersByLayer.delete(layer);
};

/* ================================================================
   affiliationClass(str)
   Converts a stored affiliation value to its CSS class slug.
   "Patriot Militia" → "patriot-militia"
   "Continental Army" → "continental-army"
   Unknown values fall back to "unknown".
   Used by panels.js and any module that builds dot/badge classes.
   ================================================================ */
const AFFIL_CLASS_MAP = {
  'Continental Army':     'continental-army',
  'State Line':           'state-line',
  'Patriot Militia':      'patriot-militia',
  'Patriot Volunteer':    'patriot-volunteer',
  'British Regular':      'british-regular',
  'Provincial Corps':     'provincial-corps',
  'Loyalist Militia':     'loyalist-militia',
  'Associated Loyalist':  'associated-loyalist',
  'Unknown':              'unknown',
  'Neutral':              'neutral',
  /* Legacy */
  'Loyalist':             'loyalist-militia',
  'Patriot':              'patriot-militia',
};

PF.map.affiliationClass = function (affiliation) {
  if (!affiliation) return 'unknown';
  return AFFIL_CLASS_MAP[affiliation]
    || AFFIL_CLASS_MAP[affiliation.trim()]
    || affiliation.toLowerCase().replace(/\s+/g, '-');
};

/* Resolve pin color with fallback */
PF.map.affiliationColor = function (affiliation) {
  if (!affiliation) return PIN_COLORS.unknown;
  return PIN_COLORS[affiliation]
    || PIN_COLORS[affiliation.toLowerCase()]
    || PIN_COLORS.unknown;
};

/* Internal HTML escape for tooltip strings */
function _mapEsc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function _basinTooltipLine(lat, lng) {
  const basin = PF.basins?.lookup?.(lat, lng);
  if (!basin) return '';
  return `<br><span class="basin-tooltip-line">${_mapEsc(basin.basin_name)} basin</span>`;
}

/**
 * Parse a burned_date string to a Date object.
 * Accepts: "1779", "1780", "5/1/1779", "April 1781", ISO strings, etc.
 * Always extracts at minimum the year; returns null if unparseable.
 */
function _parseBurnedDate(str) {
  if (!str || !String(str).trim()) return null;
  const s = String(str).trim();

  /* Pure 4-digit year — most common case */
  if (/^\d{4}$/.test(s)) return new Date(parseInt(s, 10), 0, 1);

  /* Try native Date parse (handles "5/1/1779", "April 1, 1781", ISO) */
  const native = new Date(s);
  if (!isNaN(native.getTime()) &&
      native.getFullYear() >= 1600 && native.getFullYear() <= 1900) {
    return native;
  }

  /* Fallback: pull first 4-digit year out of any string ("April 1781") */
  const m = /\b(1[6-9]\d{2})\b/.exec(s);
  if (m) return new Date(parseInt(m[1], 10), 0, 1);

  return null;
}

/* ================================================================
   County Origin Lines — Table 2 Cowpens Network
   Weighted polylines from NC county centroids → Cowpens battlefield.
   Data: data/static/table2_county_coords.json
   Called from app.js after PF.map.init().
   ================================================================ */
PF.map.initCountyOriginLayer = function () {
  const DATA_URL = 'data/static/table2_county_coords.json';

  /* Layer group starts off the map — user toggles it on via the control */
  const countyLayer = L.layerGroup();

  fetch(DATA_URL)
    .then(r => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json();
    })
    .then(data => {
      const battleLat = data.battle_lat;
      const battleLng = data.battle_lng;

      (data.counties || []).forEach(county => {
        const isZone3 = county.zone === 3;
        const isZone4 = county.zone === 4;

        const color     = isZone3 ? '#c0392b' : isZone4 ? '#e67e22' : '#95a5a6';
        const weight    = Math.max(1, county.pensioners / 4);
        const opts      = { color, weight, opacity: 0.85 };
        if (!isZone3 && !isZone4) opts.dashArray = '4,6';

        const line = L.polyline(
          [[county.lat, county.lng], [battleLat, battleLng]],
          opts
        );

        line.bindTooltip(
          `${_mapEsc(county.county)} County — ${county.pensioners} pensioners`,
          { sticky: true, className: 'pf-tooltip' }
        );

        countyLayer.addLayer(line);
      });

      /* Control added only after data loads — no widget appears if fetch fails */
      PF.map.registerOverlay(countyLayer, 'NC Cowpens Origins (Table 2)');

      console.info('[PF.map] County origin layer ready.',
        (data.counties || []).length, 'counties.');
    })
    .catch(err => {
      console.warn('[PF.map] County origin layer: failed to load data:', err.message);
    });
};
