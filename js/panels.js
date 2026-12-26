/**
 * panels.js — Left entity browser and right story panel
 * Ports Ferry Narrative GIS
 *
 * The story panel renders authored narrative HTML with live database
 * values inserted. Each showX() function is the narrative entry point
 * for one entity type. Source references open the source tray inline.
 *
 * HTML escaping: all data values pass through h() before insertion.
 */

window.PF = window.PF || {};
PF.panels = {};

/* ================================================================
   HTML escape — used throughout this file
   ================================================================ */
function h(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ================================================================
   Initialization
   ================================================================ */
PF.panels.init = function () {
  /* Search */
  document.getElementById('entity-search').addEventListener('input', function () {
    _renderBrowser();
  });

  /* Filter chips */
  _initFilterChips();

  _initPropertyFilters();
  document.getElementById('browse-smith-maps')?.addEventListener('click', PF.panels.showSmithMaps);

  /* Initial render */
  _renderBrowser();

  /* View switcher */
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      PF.panels.setView(this.dataset.view);
    });
  });

  /* Story panel controls */
  document.getElementById('story-close').addEventListener('click', PF.panels.resetStory);
  document.getElementById('source-tray-close').addEventListener('click', () => {
    document.getElementById('source-tray').classList.add('hidden');
  });

  console.info('[PF.panels] Panels initialised.');
};

/* ================================================================
   Entity browser — smart search + filter chips
   ================================================================ */

/* Affiliation chip → matching affiliation strings */
const _CHIP_AFFILS = {
  patriot:  ['Continental Army', 'State Line', 'Patriot Militia', 'Patriot Volunteer'],
  loyalist: ['Provincial Corps', 'Loyalist Militia', 'Associated Loyalist'],
  british:  ['British Regular'],
  unknown:  ['Unknown', 'Neutral'],
};

PF.panels._activeChips = new Set();

function _initFilterChips() {
  document.querySelectorAll('.filter-chip').forEach(btn => {
    btn.addEventListener('click', function () {
      const key = this.dataset.chip;
      if (PF.panels._activeChips.has(key)) {
        PF.panels._activeChips.delete(key);
        this.classList.remove('chip-active');
      } else {
        PF.panels._activeChips.add(key);
        this.classList.add('chip-active');
      }
      _renderBrowser();
      _applyChipFiltersToMap();
    });
  });
}

function _chipMatchesAffil(aff) {
  if (PF.panels._activeChips.size === 0) return true;
  const normAff = (aff || 'Unknown');
  for (const key of PF.panels._activeChips) {
    if ((_CHIP_AFFILS[key] || []).includes(normAff)) return true;
  }
  return false;
}

PF.panels.matchesAffiliation = _chipMatchesAffil;

function _applyChipFiltersToMap() {
  /* Re-render map markers filtered to active chips, or restore all */
  const view = PF.panels._currentView || 'church';
  if (view === 'individual' || view === 'unit') {
    const allInds = PF.data.getIndividualsByDate(PF.timeline.currentDate);
    const filtered = PF.panels._activeChips.size === 0
      ? allInds
      : allInds.filter(ind => _chipMatchesAffil(ind.affiliation));
    PF.map.renderIndividuals(filtered);
  }
}

function _searchAllEntities(q) {
  const lower = q.toLowerCase();
  const results = { properties: [], churches: [], individuals: [], units: [], battles: [], events: [] };

  (PF.data.raw.CHURCHES || []).forEach(ch => {
    if ((ch.name || '').toLowerCase().includes(lower) ||
        (ch.ch_id || '').toLowerCase().includes(lower)) {
      results.churches.push(ch);
    }
  });

  (PF.data.raw.INDIVIDUALS || []).forEach(ind => {
    if (!_chipMatchesAffil(ind.affiliation)) return;
    if ((ind.full_name || '').toLowerCase().includes(lower) ||
        (ind.rank      || '').toLowerCase().includes(lower) ||
        (ind.ind_id    || '').toLowerCase().includes(lower)) {
      results.individuals.push(ind);
    }
  });

  (PF.data.raw.UNITS || []).forEach(unit => {
    if (!_chipMatchesAffil(unit.affiliation)) return;
    if ((unit.name    || '').toLowerCase().includes(lower) ||
        (unit.unit_id || '').toLowerCase().includes(lower)) {
      results.units.push(unit);
    }
  });

  (PF.data.raw.BATTLES || []).forEach(b => {
    if ((b.name      || '').toLowerCase().includes(lower) ||
        (b.battle_id || '').toLowerCase().includes(lower)) {
      results.battles.push(b);
    }
  });

  (PF.data.raw.EVENTS || []).forEach(evt => {
    if ((evt.name   || '').toLowerCase().includes(lower) ||
        (evt.evt_id || '').toLowerCase().includes(lower)) {
      results.events.push(evt);
    }
  });

  results.properties=(PF.data.raw.PROPERTIES||[]).filter(p=>(p.name||'').toLowerCase().includes(lower));
  return results;
}

/* Property browsing uses the shared PROPERTIES / IND_PROPERTY records. */
function _propertyRegion(property) {
  if (property.region) return property.region;
  const lat = PF.data._parseCoord(property.lat), lng = PF.data._parseCoord(property.lng);
  return lat !== null && lng !== null ? (PF.basins.lookup(lat, lng)?.basin_name || 'Unassigned') : 'Unassigned';
}
function _initPropertyFilters() {
  for (const [id, values] of [
    ['property-region', (PF.data.raw.PROPERTIES || []).map(_propertyRegion)],
    ['property-type', (PF.data.raw.PROPERTIES || []).map(p => p.type || 'Unspecified')]
  ]) {
    const select = document.getElementById(id);
    [...new Set(values)].sort().forEach(value => {
      const option = document.createElement('option'); option.value = value; option.textContent = value; select.appendChild(option);
    });
    select.addEventListener('change', _renderBrowser);
  }
}
function _filteredProperties() {
  const query = document.getElementById('entity-search').value.trim().toLowerCase();
  const region = document.getElementById('property-region').value;
  const type = document.getElementById('property-type').value;
  return (PF.data.raw.PROPERTIES || []).filter(p =>
    (!region || _propertyRegion(p) === region) && (!type || (p.type || 'Unspecified') === type) &&
    (!query || [p.name, p.type, p.notes, p.county, _propertyRegion(p), ..._propertyPeople(p).map(({person}) => person.full_name)].some(v => (v || '').toLowerCase().includes(query)))
  ).sort((a,b) => (a.name || a.prop_id).localeCompare(b.name || b.prop_id));
}

function _getFocalEntities() {
  const view = PF.panels._currentView || 'church';
  const res  = { churches: [], individuals: [], units: [], battles: [], events: [] };
  const chips = PF.panels._activeChips;

  if (view === 'property') {
    res.properties = _filteredProperties();
  } else if (view === 'church') {
    res.churches = PF.data.getMappableChurches();
  } else if (view === 'individual') {
    res.individuals = (PF.data.raw.INDIVIDUALS || [])
      .filter(ind => _chipMatchesAffil(ind.affiliation));
  } else if (view === 'unit') {
    res.units = (PF.data.raw.UNITS || [])
      .filter(u => _chipMatchesAffil(u.affiliation));
    res.individuals = (PF.data.raw.INDIVIDUALS || [])
      .filter(ind => _chipMatchesAffil(ind.affiliation) && !ind.tier);
  } else if (view === 'battle') {
    res.battles = PF.data.raw.BATTLES || [];
  }
  return res;
}

function _buildResultRow(entity, type) {
  const li = document.createElement('div');
  li.className = type === 'property' ? 'sr-item sr-property-item' : 'sr-item';
  li.setAttribute('role', 'button');
  li.setAttribute('tabindex', '0');

  let dot = '';
  let name = '';
  let meta = '';

  if (type === 'property') {
    dot = '<span class="property-inline-dot"></span>';
    name=h(entity.name);meta=h(entity.type||'Property');
    if (!_propertyHasLocation(entity)) meta += ' · Location pending';
    const imageCount = PF.sourceImages.forProperty(entity).length;
    if (imageCount) meta += ` · ${imageCount} image${imageCount === 1 ? '' : 's'}`;
  } else if (type === 'church') {
    dot  = `<span class="dot dot-church"></span>`;
    name = h(entity.name || entity.ch_id);
    meta = h(entity.founded_yr || '');
  } else if (type === 'individual') {
    const affCls = PF.map.affiliationClass(entity.affiliation);
    dot  = `<span class="dot dot-${affCls}"></span>`;
    name = h(entity.full_name || entity.ind_id);
    meta = h(entity.rank || entity.affiliation || '');
  } else if (type === 'unit') {
    const affCls = PF.map.affiliationClass(entity.affiliation);
    dot  = `<span class="dot dot-${affCls}"></span>`;
    name = h(entity.name || entity.unit_id);
    meta = h(entity.affiliation || '');
  } else if (type === 'battle') {
    dot  = `<span style="width:8px;height:8px;background:#8b2020;border-radius:1px;transform:rotate(45deg);display:inline-block;flex-shrink:0"></span>`;
    name = h(entity.name || entity.battle_id);
    meta = h(entity.date || '');
  } else if (type === 'event') {
    dot  = `<span class="dot" style="background:#777;border-radius:1px;width:6px;height:6px;flex-shrink:0"></span>`;
    name = h(entity.name || entity.evt_id);
    meta = h(entity.date || '');
  }

  li.innerHTML = `${dot}<span style="flex:1;min-width:0">${name}</span>${meta ? `<span class="sr-item-meta">${meta}</span>` : ''}`;
  li.addEventListener('click', () => _openEntity(entity, type));
  li.addEventListener('keydown', e => { if (e.key === 'Enter') _openEntity(entity, type); });
  return li;
}

function _openEntity(entity, type) {
  /* Mark active */
  document.querySelectorAll('#browser-results .sr-item').forEach(el => el.classList.remove('active'));

  if (type === 'property') {
    PF.panels.showProperty(entity);
    PF.map.openPropertyPopup(entity);
  } else if (type === 'church') {
    PF.panels.showChurch(entity);
  } else if (type === 'individual') {
    PF.panels.showIndividual(entity);
    PF.network.renderForIndividual(entity.ind_id);
    const active = PF.data.getIndividualsByDate(PF.timeline.currentDate).find(ind => ind.ind_id === entity.ind_id);
    const lat = PF.data._parseCoord(active?.lat);
    const lng = PF.data._parseCoord(active?.lng);
    if (lat !== null && lng !== null) PF.map.focusOn(lat, lng, 12);
  } else if (type === 'unit') {
    PF.panels.showUnit(entity);
  } else if (type === 'battle') {
    PF.panels.showBattle(entity);
  } else if (type === 'event') {
    PF.panels.showEvent(entity);
  }
}

function _renderBrowser() {
  const container = document.getElementById('browser-results');
  if (!container) return;

  const q = (document.getElementById('entity-search').value || '').trim();
  const propertyView = PF.panels._currentView === 'property';
  const entities = !propertyView && q.length >= 2 ? _searchAllEntities(q) : _getFocalEntities();
  if (propertyView) PF.map.renderProperties((entities.properties || []).map(property => ({property})), PF.map.layers.properties);

  const GROUPS = [
    {key:'properties',label:'Properties',type:'property'},
    { key: 'churches',    label: 'Churches',     type: 'church'     },
    { key: 'individuals', label: 'Individuals',  type: 'individual' },
    { key: 'units',       label: 'Units',        type: 'unit'       },
    { key: 'battles',     label: 'Battles',      type: 'battle'     },
    { key: 'events',      label: 'Events',       type: 'event'      },
  ];

  container.innerHTML = '';
  let totalCount = 0;

  GROUPS.forEach(({ key, label, type }) => {
    const items = entities[key] || [];
    if (items.length === 0) return;
    totalCount += items.length;

    const group = document.createElement('div');
    group.className = 'sr-group';

    const groupLabel = document.createElement('div');
    groupLabel.className = 'sr-group-label';
    groupLabel.textContent = `${label} (${items.length})`;
    group.appendChild(groupLabel);

    items.forEach(entity => {
      group.appendChild(_buildResultRow(entity, type));
    });

    container.appendChild(group);
  });

  if (totalCount === 0) {
    const empty = document.createElement('div');
    empty.className = 'sr-empty';
    empty.textContent = q.length >= 2
      ? `No results for "${q}"`
      : 'No entities to display for current view and filters.';
    container.appendChild(empty);
  }
}

PF.panels._onSearch = function () { _renderBrowser(); };

/* ================================================================
   Left panel — Battle Mode phase-locked roster
   ================================================================ */

const _PATRIOT_AFFILS_SET = new Set([
  'Continental Army', 'State Line', 'Patriot Militia', 'Patriot Volunteer',
]);
const _ROSTER_FACING = { N:'↑', S:'↓', E:'→', W:'←', NE:'↗', NW:'↖', SE:'↘', SW:'↙' };

PF.panels._inBattleRoster = false;

function _enterBattlePanel(battle) {
  if (!PF.panels._inBattleRoster) {
    PF.panels._inBattleRoster = true;

    /* Hide normal search elements */
    const search = document.getElementById('entity-search');
    const chips  = document.getElementById('filter-chips');
    const h2     = document.querySelector('#panel-left .panel-header h2');
    if (search) search.style.display = 'none';
    if (chips)  chips.style.display  = 'none';
    if (h2)     h2.style.display     = 'none';

    /* Inject battle meta header into the panel-header */
    if (!document.getElementById('battle-panel-meta')) {
      const meta = document.createElement('div');
      meta.id    = 'battle-panel-meta';
      const hdr  = document.querySelector('#panel-left .panel-header');
      if (hdr) hdr.appendChild(meta);
    }
  }

  /* Update battle name every time (handles battle-to-battle switch) */
  const meta = document.getElementById('battle-panel-meta');
  if (meta) {
    meta.innerHTML =
      `<div class="broster-battle-name">${h(battle.name || 'Battle')}</div>` +
      (battle.date ? `<div class="broster-battle-date">${h(battle.date)}</div>` : '');
  }
}

function _exitBattlePanel() {
  if (!PF.panels._inBattleRoster) return;
  PF.panels._inBattleRoster = false;

  /* Restore normal search elements */
  const search = document.getElementById('entity-search');
  const chips  = document.getElementById('filter-chips');
  const h2     = document.querySelector('#panel-left .panel-header h2');
  if (search) search.style.display = '';
  if (chips)  chips.style.display  = '';
  if (h2)     h2.style.display     = '';

  const meta = document.getElementById('battle-panel-meta');
  if (meta) meta.remove();

  _renderBrowser();
}

function _renderBattleRoster(phase) {
  const container = document.getElementById('browser-results');
  if (!container) return;

  /* Group positions by side */
  const patriot = [];
  const british = [];
  phase.positions.forEach(pos => {
    const unit = PF.data.getUnitById(pos.unit_id);
    const aff  = unit ? (unit.affiliation || 'Unknown') : 'Unknown';
    if (_PATRIOT_AFFILS_SET.has(aff)) {
      patriot.push({ pos, unit });
    } else {
      british.push({ pos, unit });
    }
  });

  /* Fade out existing rows, then swap content */
  container.querySelectorAll('.broster-row').forEach(el => { el.style.opacity = '0'; });

  setTimeout(() => {
    container.innerHTML = '';
    if (patriot.length > 0) container.appendChild(_buildRosterGroup('PATRIOT', patriot, 'patriot'));
    if (british.length > 0) container.appendChild(_buildRosterGroup('BRITISH / LOYALIST', british, 'british'));
    if (patriot.length === 0 && british.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'sr-empty';
      empty.textContent = 'No units recorded for this phase.';
      container.appendChild(empty);
    }
    /* Fade in */
    requestAnimationFrame(() => {
      container.querySelectorAll('.broster-row').forEach(el => { el.style.opacity = '1'; });
    });
  }, 80);
}

function _buildRosterGroup(label, items, side) {
  const group = document.createElement('div');
  group.className = `broster-group broster-group-${side}`;

  const header = document.createElement('div');
  header.className = `broster-group-label broster-label-${side}`;
  header.textContent = label;
  group.appendChild(header);

  items.forEach(({ pos, unit }) => {
    const row = document.createElement('div');
    row.className   = 'broster-row';
    row.role        = 'button';
    row.tabIndex    = 0;
    row.dataset.unitId = pos.unit_id;

    const affCls   = unit ? PF.map.affiliationClass(unit.affiliation) : 'unknown';
    const facing   = _ROSTER_FACING[(pos.facing || '').toUpperCase()] || '';
    const strength = pos.strength_estimated && pos.strength_estimated !== '0'
      ? `~${h(pos.strength_estimated)}`
      : '';

    row.innerHTML =
      `<span class="dot dot-${affCls}" style="flex-shrink:0"></span>` +
      `<span class="broster-unit-name">${h(unit ? unit.name : pos.unit_id)}</span>` +
      (facing   ? `<span class="broster-facing" title="Facing ${h(pos.facing)}">${facing}</span>` : '') +
      (strength ? `<span class="broster-strength">${strength}</span>` : '');

    const go = () => _rosterRowClick(pos, unit, row);
    row.addEventListener('click', go);
    row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') go(); });

    group.appendChild(row);
  });

  return group;
}

function _rosterRowClick(pos, unit, rowEl) {
  /* Highlight row */
  document.querySelectorAll('#browser-results .broster-row').forEach(r => r.classList.remove('active'));
  rowEl.classList.add('active');

  /* Pan to unit position on map */
  const lat = PF.data._parseCoord(pos.lat);
  const lng = PF.data._parseCoord(pos.lng);
  if (lat !== null && lng !== null) PF.map.focusOn(lat, lng, 15);

  /* Open a dismissible popup on the corresponding battle marker */
  const hasStrength = pos.strength_estimated && pos.strength_estimated !== '0';
  const popupHtml =
    `<strong>${h(unit ? unit.name : pos.unit_id)}</strong>` +
    (hasStrength ? `<br>~${h(pos.strength_estimated)} men` : '') +
    (pos.facing  ? ` · facing ${h(pos.facing)}` : '') +
    (pos.action  ? `<br><span style="font-size:0.78rem;color:#504940">${h(pos.action)}</span>` : '');

  (PF.battle._markers || []).forEach(({ pos: mpos, marker }) => {
    if (mpos.unit_id === pos.unit_id) {
      marker.unbindPopup().bindPopup(popupHtml, { maxWidth: 260 }).openPopup();
    }
  });

  /* Load unit record in right panel */
  if (unit) PF.panels.showUnit(unit);
}

/* (old _renderOrderOfBattle removed — replaced by smart search) */
PF.panels._renderOrderOfBattle = function (filterQuery) {
  const container = document.getElementById('browser-tob');
  if (!container) return;

  const q = filterQuery ? filterQuery.toLowerCase() : null;

  /* ── Build unit → members index ───────────────────────────── */
  const unitMemberMap = {};   // unit_id → [{ ind, rank }]
  const inAnyUnit     = new Set();

  (PF.data.raw.IND_UNIT || []).forEach(link => {
    const ind = PF.data.getIndividualById(link.ind_id);
    if (!ind) return;
    if (!unitMemberMap[link.unit_id]) unitMemberMap[link.unit_id] = [];
    unitMemberMap[link.unit_id].push({ ind, rank: link.rank || ind.rank || '' });
    inAnyUnit.add(link.ind_id);
  });

  /* ── Gather relevant individuals ──────────────────────────── */
  const renderTiers = new Set(['Command', 'Company', 'Exception']);
  const allInds = (PF.data.raw.INDIVIDUALS || [])
    .filter(ind => renderTiers.has(ind.tier));

  /* Apply search filter across name, rank, affiliation */
  const matchesFilter = ind => {
    if (!q) return true;
    return (ind.full_name  || '').toLowerCase().includes(q)
        || (ind.rank       || '').toLowerCase().includes(q)
        || (ind.affiliation|| '').toLowerCase().includes(q);
  };

  /* ── Determine affiliation order ──────────────────────────── */
  const AFFIL_ORDER = [
    'Continental Army',
    'State Line',
    'Patriot Militia',
    'Patriot Volunteer',
    'British Regular',
    'Provincial Corps',
    'Loyalist Militia',
    'Associated Loyalist',
    'Unknown',
    'Neutral',
  ];

  /* ── Build affiliation → units map ────────────────────────── */
  const affiliationUnits = {};   // affiliation → [UNITS rows]
  (PF.data.raw.UNITS || []).forEach(unit => {
    const aff = unit.affiliation || 'Unknown';
    if (!affiliationUnits[aff]) affiliationUnits[aff] = [];
    affiliationUnits[aff].push(unit);
  });

  /* Also collect unattached individuals per affiliation */
  const unattachedByAffil = {};
  allInds
    .filter(ind => !inAnyUnit.has(ind.ind_id) && ind.tier !== 'Exception')
    .forEach(ind => {
      const aff = ind.affiliation || 'Unknown';
      if (!unattachedByAffil[aff]) unattachedByAffil[aff] = [];
      unattachedByAffil[aff].push(ind);
    });

  /* Exception tier individuals */
  const exceptions = allInds.filter(ind => ind.tier === 'Exception' && matchesFilter(ind));

  /* ── Render ────────────────────────────────────────────────── */
  const allAffiliations = [...new Set([
    ...AFFIL_ORDER,
    ...Object.keys(affiliationUnits),
    ...Object.keys(unattachedByAffil),
  ])].filter(aff => affiliationUnits[aff] || unattachedByAffil[aff]);

  let html = '';

  allAffiliations.forEach(aff => {
    const units       = affiliationUnits[aff]   || [];
    const unattached  = unattachedByAffil[aff]  || [];
    const affCls      = PF.map.affiliationClass(aff);
    const affColor    = PF.map.affiliationColor(aff);

    /* Filter units to those with at least one matching member */
    const filteredUnits = units.map(unit => {
      const members = (unitMemberMap[unit.unit_id] || [])
        .filter(({ ind }) => matchesFilter(ind));
      return { unit, members };
    }).filter(({ members, unit }) =>
      members.length > 0
      || !q
      || (unit.name || '').toLowerCase().includes(q)
    );

    const filteredUnattached = unattached.filter(matchesFilter);

    if (filteredUnits.length === 0 && filteredUnattached.length === 0) return;

    html += `
    <details class="tob-group" open>
      <summary class="tob-group-header">
        <span class="tob-affil-swatch" style="background:${affColor}"></span>
        <span class="tob-affil-label">${h(aff)}</span>
        <span class="tob-chevron">&#9658;</span>
      </summary>`;

    /* Units with members */
    filteredUnits.forEach(({ unit, members }) => {
      /* Sort members: Command tier first, then Company */
      members.sort((a, b) => {
        const tierOrder = { Command: 0, Company: 1, Exception: 2 };
        const aOrd = tierOrder[a.ind.tier] ?? 9;
        const bOrd = tierOrder[b.ind.tier] ?? 9;
        return aOrd - bOrd;
      });

      html += `
        <details class="tob-unit" open>
          <summary class="tob-unit-header">
            <span class="tob-chevron">&#9658;</span>
            <span class="tob-unit-name">${h(unit.name || unit.unit_id)}</span>
          </summary>
          <ul class="tob-members">
            ${members.map(({ ind, rank }) => `
              <li class="tob-ind-row" data-ind-id="${h(ind.ind_id)}" role="button" tabindex="0">
                <span class="dot dot-${affCls}" style="flex-shrink:0"></span>
                <span class="tob-ind-name">${h(ind.full_name || 'Unknown')}</span>
                <span class="tob-ind-rank">${h(rank)}</span>
              </li>`).join('')}
          </ul>
        </details>`;
    });

    /* Unattached individuals (in this affiliation but not in any unit) */
    if (filteredUnattached.length > 0) {
      html += `<ul class="tob-members">
        ${filteredUnattached.map(ind => `
          <li class="tob-ind-row" data-ind-id="${h(ind.ind_id)}" role="button" tabindex="0">
            <span class="dot dot-${affCls}" style="flex-shrink:0"></span>
            <span class="tob-ind-name">${h(ind.full_name || 'Unknown')}</span>
            <span class="tob-ind-rank">${h(ind.rank || '')}</span>
          </li>`).join('')}
      </ul>`;
    }

    html += `</details>`;
  });

  /* Exception individuals */
  if (exceptions.length > 0) {
    html += `
    <div class="tob-exception-section">
      <div class="tob-exception-header">
        <span class="tob-exception-label">Exception individuals</span>
      </div>
      ${exceptions.map(ind => `
        <div class="tob-exception-row" data-ind-id="${h(ind.ind_id)}" role="button" tabindex="0">
          <span class="dot dot-${PF.map.affiliationClass(ind.affiliation)}" style="flex-shrink:0;margin-top:3px"></span>
          <div>
            <div class="tob-exception-name">${h(ind.full_name || 'Unknown')}</div>
            <div class="tob-exception-reason">${h(ind.rank || '')}</div>
          </div>
        </div>`).join('')}
    </div>`;
  }

  if (!html) {
    html = `<div style="padding:0.75rem 1rem;font-size:0.8rem;color:var(--text-muted);font-style:italic;">No results.</div>`;
  }

  container.innerHTML = html;

  /* ── Wire click handlers ──────────────────────────────────── */
  container.querySelectorAll('[data-ind-id]').forEach(el => {
    const activate = () => {
      const ind = PF.data.getIndividualById(el.dataset.indId);
      if (!ind) return;
      PF.panels.showIndividual(ind);
      PF.network.renderForIndividual(ind.ind_id);
      const lat = PF.data._parseCoord(ind.lat);
      const lng = PF.data._parseCoord(ind.lng);
      if (lat !== null && lng !== null) PF.map.focusOn(lat, lng, 12);
      /* Highlight active row */
      container.querySelectorAll('.tob-ind-row, .tob-exception-row')
        .forEach(r => r.classList.remove('active'));
      el.classList.add('active');
    };
    el.addEventListener('click', activate);
    el.addEventListener('keydown', e => { if (e.key === 'Enter') activate(); });
  });
};

PF.panels._renderEventList = function () {
  const list  = document.getElementById('event-list');
  const items = (PF.data.raw.EVENTS || []).slice(0, 25);

  list.innerHTML = items.map(evt => {
    const isBattle = evt.type === 'battle';
    const dot = isBattle
      ? `<span style="width:8px;height:8px;background:#8b2020;border-radius:1px;transform:rotate(45deg);display:inline-block;flex-shrink:0"></span>`
      : `<span class="dot" style="background:#777;border-radius:1px;width:6px;height:6px;"></span>`;
    return `
      <li role="button" tabindex="0" data-evt-id="${h(evt.evt_id)}" data-evt-type="${h(evt.type || '')}">
        ${dot}
        <span>${h(evt.name || evt.evt_id)}</span>
        <span class="entity-meta">${h(evt.date || '')}</span>
      </li>`;
  }).join('');

  list.querySelectorAll('li').forEach(li => {
    li.addEventListener('click', () => {
      const evt = (PF.data.raw.EVENTS || []).find(e => e.evt_id === li.dataset.evtId);
      if (!evt) return;

      /* Battle-type events: find matching BATTLES record and enter Battle Mode */
      if (li.dataset.evtType === 'battle') {
        const battle = PF.data.getBattleForEvent(evt);
        if (battle) { PF.panels.showBattle(battle); return; }
      }

      PF.panels.showEvent(evt);
    });
  });
};

PF.panels._renderBattleList = function () {
  const list = document.getElementById('battle-list');
  if (!list) return;
  const battles = PF.data.raw.BATTLES || [];
  list.innerHTML = battles.map(b => `
    <li role="button" tabindex="0" data-battle-id="${h(b.battle_id)}">
      <span style="width:8px;height:8px;background:#8b2020;border-radius:1px;transform:rotate(45deg);display:inline-block;flex-shrink:0"></span>
      <span>${h(b.name || b.battle_id)}</span>
      <span class="entity-meta">${h(b.date || '')}</span>
    </li>`).join('');

  list.querySelectorAll('li').forEach(li => {
    li.addEventListener('click', () => {
      const b = (PF.data.raw.BATTLES || []).find(x => x.battle_id === li.dataset.battleId);
      if (b) PF.panels.showBattle(b);
    });
  });
};

PF.panels._filterBrowser = function (view) {
  const show = (id, visible) => {
    const el = document.getElementById(id);
    if (el) el.style.display = visible ? '' : 'none';
  };

  show('panel-section-churches', view === 'church');
  show('browser-tob',            view === 'individual' || view === 'unit');
  show('panel-section-battles',  view === 'battle');
  show('panel-section-events',   false);   // Option B: events not shown in any mode
};

/* ================================================================
   Search
   ================================================================ */
PF.panels._onSearch = function (query) {
  if (!query || query.length < 2) {
    PF.panels._buildBrowser();
    return;
  }
  const results = PF.data.search(query);
  PF.panels._renderChurchList(results.churches);
  PF.panels._renderOrderOfBattle(query);
  PF.panels._filterBrowser(PF.panels._currentView || 'church');
};

/* ================================================================
   View switching
   ================================================================ */
PF.panels.setView = function (view) {
  PF.panels._currentView = view;
  PF.panels._selectedIndividualId = null;
  if (PF.map._churchHighlight) {
    PF.map.instance.removeLayer(PF.map._churchHighlight);
    PF.map._churchHighlight = null;
  }
  PF.network.clear();
  PF.map.clearProperties();
  PF.map.layers.properties.clearLayers();
  PF.map.clearAssembly();
  document.getElementById('property-filters').classList.toggle('hidden', view !== 'property');
  document.getElementById('filter-chips').classList.toggle('hidden', view === 'property');

  const allInds  = PF.data.getIndividualsByDate(PF.timeline.currentDate);
  const churches = PF.data.getMappableChurches();

  switch (view) {
    case 'property':
      PF.map.layers.individuals.clearLayers();
      PF.map.layers.churches.clearLayers();
      break;
    case 'church':
      PF.map.layers.individuals.clearLayers();
      PF.map.renderChurches(churches);
      break;

    case 'individual':
      PF.map.layers.churches.clearLayers();
      PF.map.renderIndividuals(allInds);
      break;

    case 'unit':
      PF.map.renderIndividuals(allInds);
      PF.map.renderChurches(churches);
      break;

    case 'battle':
      PF.map.layers.individuals.clearLayers();
      PF.map.renderChurches(churches);
      PF.panels._renderBattleMarkers();
      /* Fit map to show all battle sites */
      PF.panels._fitBattles();
      break;
  }

  _renderBrowser();
};

PF.panels._renderBattleMarkers = function () {
  (PF.data.raw.BATTLES || []).forEach(b => {
    const coordinates = PF.data.getBattleCoordinates(b);
    if (!coordinates) return;
    const { lat, lng } = coordinates;

    /* X-shaped battle site marker using divIcon */
    const icon = L.divIcon({
      className: '',
      html: `<div style="
        width:18px; height:18px;
        position:relative; display:flex;
        align-items:center; justify-content:center;
      ">
        <div style="
          position:absolute;
          width:14px; height:3px;
          background:#8b2020;
          border-radius:1px;
          transform:rotate(45deg);
          box-shadow:0 1px 4px rgba(0,0,0,0.5);
        "></div>
        <div style="
          position:absolute;
          width:14px; height:3px;
          background:#8b2020;
          border-radius:1px;
          transform:rotate(-45deg);
          box-shadow:0 1px 4px rgba(0,0,0,0.5);
        "></div>
      </div>`,
      iconSize:   [18, 18],
      iconAnchor: [9, 9],
      popupAnchor:[0, -12],
    });

    const m = L.marker([lat, lng], { icon, title: b.name || b.battle_id, zIndexOffset: 50 });
    m.addTo(PF.map.layers.individuals);

    m.bindTooltip(
      `<strong>${h(b.name || b.battle_id)}</strong><br>${h(b.date || '')}` +
      `<br><em style="color:#9aafcc">Click to enter Battle Mode</em>`,
      { className: 'pf-tooltip' }
    );
    m.on('click', () => PF.panels.showBattle(b));
  });
};

PF.panels._fitBattles = function () {
  const battles = (PF.data.raw.BATTLES || []).filter(b =>
    PF.data._parseCoord(b.lat) !== null && PF.data._parseCoord(b.lng) !== null
  );
  if (battles.length === 0) return;

  if (battles.length === 1) {
    const b = battles[0];
    PF.map.focusOn(PF.data._parseCoord(b.lat), PF.data._parseCoord(b.lng), 12);
    return;
  }

  const lats = battles.map(b => PF.data._parseCoord(b.lat));
  const lngs = battles.map(b => PF.data._parseCoord(b.lng));
  PF.map.instance.fitBounds(
    [[Math.min(...lats), Math.min(...lngs)], [Math.max(...lats), Math.max(...lngs)]],
    { padding: [60, 60], maxZoom: 12, animate: true, duration: 0.7 }
  );
};

/* ================================================================
   Story panel — INDIVIDUAL
   ================================================================ */
PF.panels.updateIndividualMapStatus = function () {
  const status = document.getElementById('individual-map-status');
  const id = PF.panels._selectedIndividualId;
  if (!status || !id) return;
  const datedPeople = new Map(PF.data.getIndividualsByDate(PF.timeline.currentDate).map(person => [person.ind_id, person]));
  const dated = datedPeople.get(id);
  const year = PF.timeline.currentDate.getFullYear();
  const record = PF.data.getIndividualById(id);
  const marker = PF.map._individualMarkers?.get(id);
  status.textContent = !dated
    ? 'Not mapped in ' + year + ' (recorded timeline span ' + (record?.date_from || '?') + '–' + (record?.date_to || '?') + '). Property references are historical, not proof of presence.'
    : !PF.panels.matchesAffiliation(dated.affiliation)
      ? 'Hidden by the current affiliation filter.'
      : !marker || !PF.map.layers.individuals.hasLayer(marker)
        ? 'No mappable location for this person in ' + year + '.'
        : 'Person shown for ' + year + '. Gold rings are linked property references, not proof of presence.';
  const visible = personId => {
    const m = PF.map._individualMarkers?.get(personId);
    return !!(m && PF.map.layers.individuals.hasLayer(m) && PF.map.instance.hasLayer(m));
  };
  const reason = personId => {
    const person = datedPeople.get(personId);
    if (!person) return 'outside recorded timeline span';
    if (!PF.panels.matchesAffiliation(person.affiliation)) return 'excluded by affiliation filter';
    if (PF.data._parseCoord(person.lat) === null || PF.data._parseCoord(person.lng) === null) return 'no mappable location';
    return 'person marker not currently displayed';
  };
  document.querySelectorAll('[data-relationship-map-status]').forEach(el => {
    const neighborId = el.dataset.relationshipMapStatus;
    el.textContent = !visible(id) ? 'No map line: selected person — ' + reason(id) + '.'
      : !visible(neighborId) ? 'No map line: related person — ' + reason(neighborId) + '.'
      : PF.map._individualMarkers.get(id).getLatLng().lat === PF.map._individualMarkers.get(neighborId).getLatLng().lat && PF.map._individualMarkers.get(id).getLatLng().lng === PF.map._individualMarkers.get(neighborId).getLatLng().lng
        ? 'No map line: both people share the same mapped reference point.'
        : 'Mapped relationship (not a travel route).';
  });
};

function _clearIndividualSelection() {
  const selectedId = PF.panels._selectedIndividualId;
  PF.panels._selectedIndividualId = null;
  PF.network?.clear?.();
  PF.map?.clearProperties?.();
  PF.map?.clearAssembly?.();
  if (selectedId && ['individual','unit'].includes(PF.panels._currentView)) {
    PF.map.renderIndividuals(PF.data.getIndividualsByDate(PF.timeline.currentDate));
  }
  if (PF.map._churchHighlight) {
    PF.map.instance.removeLayer(PF.map._churchHighlight);
    PF.map._churchHighlight = null;
  }
}

PF.panels.showIndividual = function (ind) {
  PF.map.clearAssembly();
  if (PF.map._churchHighlight) {
    PF.map.instance.removeLayer(PF.map._churchHighlight);
    PF.map._churchHighlight = null;
  }
  PF.panels._selectedIndividualId = PF.panels._currentView === 'individual' ? ind.ind_id : null;
  _setActive('browser-tob', `[data-ind-id="${ind.ind_id}"]`);

  const sources  = PF.data.getSourcesForEntity(ind);
  const aff      = ind.affiliation || 'Unknown';
  const affCls   = PF.map.affiliationClass(aff);

  const allNeighbors  = PF.data.getNetworkNeighbors(ind.ind_id);

  const propLinks = PF.data.getIndividualProperties(ind.ind_id);
  const parishLinks = (PF.data.raw.IND_CHURCH || []).filter(link => link.ind_id === ind.ind_id && link.ch_id === 'ch_st_james_santee');

  const html = `
    <div class="story-section">
      <div class="story-name">
        ${h(ind.full_name || 'Unknown')}
        <span class="affil-badge badge-${affCls}">${h(aff)}</span>
      </div>
      <div class="story-role">
        ${h(ind.tier || '')}${ind.rank ? ' · ' + h(ind.rank) : ''}
      </div>
      ${PF.panels._selectedIndividualId ? '<p class="property-location-note" id="individual-map-status"></p>' : ''}
    </div>

    <div class="story-section">
      <div class="story-section-label">Biographical</div>
      ${_dataRow('Lived', `${h(ind.birth_year || '?')} – ${h(ind.death_year || '?')}`)}
      ${ind.evidence_type ? _dataRow('Evidence', h(ind.evidence_type)) : ''}
      ${ind.occupation ? _dataRow('Occupation', h(ind.occupation)) : ''}
      ${ind.pension_filed === 'Y' ? _dataRow('Pension', 'Filed pension application') : ''}
    </div>

    ${ind.ind_id === 'ind_006' ? `
    <div class="story-section" style="border-left:3px solid #c8a86b;padding-left:0.75rem">
      <p class="story-prose">Co-trustee of Old Bluff Presbyterian Church (1761–) and co-executor of Bluff Hector McNeill&#8217;s estate &#8212; while simultaneously representing Cumberland County at the Hillsboro Convention as a Patriot in 1776.</p>
    </div>` : ''}

    ${_buildOrgContext(ind, [])}

    ${_buildIndividualBattleAssociations(ind.ind_id)}

    ${ind.battles_present ? `
    <div class="story-section">
      <div class="story-section-label">Military record summary</div>
      <p class="story-prose">${h(ind.battles_present)}</p>
    </div>` : ''}

    ${ind.exception_reason ? `
    <div class="story-section">
      <div class="story-section-label">Exception criteria</div>
      <p class="story-prose">${h(ind.exception_reason)}</p>
    </div>` : ''}

    ${_buildRecordedConnections(allNeighbors)}

    ${parishLinks.length ? `<div class="story-section"><div class="story-section-label">St. James Santee parish records</div>${parishLinks.map(link => `<p class="story-prose"><strong>${h(link.role)} · ${h(link.date_from)}${link.date_to !== link.date_from ? ' to '+h(link.date_to) : ''}</strong><br>${h(link.notes)}</p>`).join('')}</div>` : ''}
    ${ind.notes ? `<div class="story-section"><div class="story-section-label">Research notes</div><p class="story-prose">${h(ind.notes)}</p></div>` : ''}
    ${_buildPropertyHoldings(propLinks)}

    ${sources.length > 0 ? `
    <div class="story-section">
      <div class="story-section-label">Sources</div>
      ${sources.map(src => _srcCitation(src)).join('')}
    </div>` : ''}
  `;

  const journeyHtml = ind.ind_id === PF.journey?.personId
    ? '<div class="story-section"><p>Follow Quincy’s documented 1773 journey. Approximate locations and gaps are identified at each stop.</p><button class="story-action-btn" id="story-follow-quincy">Animate journey</button><button class="story-action-btn hidden" id="story-exit-journey">Exit journey</button><div id="journey-stop-slot"></div><p><a href="https://www.colonialsociety.org/node/2791" target="_blank" rel="noopener">Southern Journal (1773), manuscript pp. 41–42, 80–81</a></p></div>' : '';
  _showEntity(ind.full_name || 'Individual', journeyHtml + html);
  _appendSourceFigures(document.getElementById('story-entity'), PF.sourceImages.forIndividual(ind), 'Related maps and plats');
  document.getElementById('story-follow-quincy')?.addEventListener('click',()=>{
    if(!PF.timeline.journey)PF.journey.toggle();
    PF.mob?.switchTab('map');
    PF.timeline.play();
  });

  document.getElementById('story-exit-journey')?.addEventListener('click',()=>{
    if(PF.timeline.journey)PF.journey.toggle();
  });
  PF.journey?.syncControls();
  PF.journey?.render();

  /* Wire recorded connection clicks without intercepting citation links. */
  document.querySelectorAll('#story-entity .conn-list button[data-ind-id]').forEach(li => {
    const go = () => {
      const neighbor = PF.data.getIndividualById(li.dataset.indId);
      if (!neighbor) return;
      PF.panels.showIndividual(neighbor);
      PF.network.renderForIndividual(neighbor.ind_id);
    };
    li.addEventListener('click', go);
  });

  document.querySelectorAll('#story-entity button[data-battle-association]').forEach(button => {
    button.addEventListener('click', () => {
      const battle = (PF.data.raw.BATTLES || []).find(b => b.battle_id === button.dataset.battleAssociation);
      if (battle) PF.panels.showBattle(battle);
    });
  });

  /* Wire lateral coordination clicks */
  document.querySelectorAll('#story-entity .lateral-list li[data-ind-id]').forEach(li => {
    li.addEventListener('click', () => {
      const n = PF.data.getIndividualById(li.dataset.indId);
      if (n) { PF.panels.showIndividual(n); PF.network.renderForIndividual(n.ind_id); }
    });
  });

  /* Wire command chain unit clicks */
  document.querySelectorAll('#story-entity .cmd-chain-node[data-unit-id]').forEach(node => {
    node.addEventListener('click', () => {
      const unit = PF.data.getUnitById(node.dataset.unitId);
      if (unit) PF.panels.showUnit(unit);
    });
  });

  /* Unlocated properties still open their evidence record. */
  document.querySelectorAll('#story-entity .prop-holdings-list button[data-prop-id]').forEach(button => {
    button.addEventListener('click', () => {
      const link = propLinks.find(row => row.property.prop_id === button.dataset.propId);
      if (link) { PF.panels.showProperty(link.property, link.relationship); PF.map.openPropertyPopup(link.property, link.relationship); }
    });
  });

  /* Refresh selected Network pin, then render property references. */
  if (PF.panels._selectedIndividualId) PF.map.renderIndividuals(PF.data.getIndividualsByDate(PF.timeline.currentDate));
  PF.map.clearProperties();
  if (propLinks.length > 0) PF.map.renderProperties(propLinks);
};

function _buildRecordedConnections(neighbors) {
  const labels = ['Social and community connections', 'Military service', 'Operational contacts', 'Opposing actors', 'Other recorded connections'];
  return labels.map(label => {
    const entries = neighbors.filter(n => PF.data.getRelationshipCategory(n.relationship) === label);
    if (!entries.length) return '';
    const render = ({ individual, relationship, edge }) => `
      <li class="recorded-connection">
        <button type="button" class="property-person-button" data-ind-id="${h(individual.ind_id)}">${h(individual.full_name || 'Unknown')}</button>
        <span class="conn-rel">${h(relationship || 'Relationship not specified')}</span>
        ${PF.panels._selectedIndividualId ? `<p class="property-location-note" data-relationship-map-status="${h(individual.ind_id)}"></p>` : ''}
        ${edge.notes ? `<details><summary>Relationship notes</summary><p class="story-prose">${h(edge.notes)}</p></details>` : ''}
        ${PF.data.getSourcesForEntity(edge).map(_srcCitation).join('')}
      </li>`;
    return `<div class="story-section"><div class="story-section-label">${h(label)} — ${entries.length}</div>
      <ul class="conn-list">${entries.slice(0, 8).map(render).join('')}</ul>
      ${entries.length > 8 ? `<details><summary>Show ${entries.length - 8} more connections</summary><ul class="conn-list">${entries.slice(8).map(render).join('')}</ul></details>` : ''}</div>`;
  }).join('');
}

function _buildIndividualBattleAssociations(ind_id) {
  const associations = PF.data.getIndividualBattleAssociations(ind_id);
  if (!associations.length) return '';
  return `<div class="story-section"><div class="story-section-label">Battle and campaign associations</div>
    ${associations.map(({ battle, bp }) => `<div class="battle-association">
      <button type="button" class="property-person-button" data-battle-association="${h(battle.battle_id)}">${h(battle.name || battle.battle_id)}</button>
      <p class="story-prose">${h(battle.date || 'Date not recorded')}${bp.role ? '<br>' + h(bp.role) : ''}</p>
      ${bp.association_basis ? `<p class="story-prose">Basis: ${h(bp.association_basis)}</p>` : ''}
      ${bp.casualty && bp.casualty.toLowerCase() !== 'none' ? `<p class="story-prose">Recorded casualty: ${h(bp.casualty)}</p>` : ''}
      ${PF.data.getSourcesForEntity(bp).map(_srcCitation).join('')}</div>`).join('')}</div>`;
}

/**
 * Build the Organizational Context section HTML for an individual.
 * Shows: command chain diagram, affiliation/service timeline, lateral coordination.
 *
 * @param {Object} ind        — INDIVIDUALS row
 * @param {Array}  lateralNeighbors — pre-filtered lateral coordination neighbors
 * @returns {string} HTML
 */
function _buildOrgContext(ind, lateralNeighbors) {
  const { membership, chain } = PF.data.getCommandChain(ind.ind_id);
  const allMemberships = PF.data.getUnitMemberships(ind.ind_id);

  /* ── Command chain diagram ───────────────────────────────── */
  let chainHtml = '';
  if (chain.length === 0) {
    chainHtml = `<div class="cmd-chain-empty">No unit record in database.</div>`;
  } else {
    chainHtml = `<div class="cmd-chain">`;
    chain.forEach((unit, i) => {
      const affCls   = PF.map.affiliationClass(unit.affiliation);
      const affColor = PF.map.affiliationColor(unit.affiliation);
      const dateStr  = unit.active_from
        ? (unit.active_to ? `${unit.active_from}–${unit.active_to}` : `from ${unit.active_from}`)
        : '';

      chainHtml += `
        <div class="cmd-chain-node ${i === 0 ? 'cmd-chain-primary' : ''}"
             data-unit-id="${h(unit.unit_id)}" tabindex="0" role="button"
             title="Click to open unit record">
          <span class="dot dot-${affCls}" style="flex-shrink:0"></span>
          <span class="cmd-unit-name">${h(unit.name || unit.unit_id)}</span>
          ${unit.affiliation && i > 0 ? `<span class="cmd-unit-affil">${h(unit.affiliation)}</span>` : ''}
          ${dateStr ? `<span class="cmd-unit-dates">${h(dateStr)}</span>` : ''}
        </div>`;

      if (i < chain.length - 1) {
        chainHtml += `<div class="cmd-chain-connector"></div>`;
      }
    });

    /* If the chain ends without reaching a top-level parent, show open terminus */
    const topUnit = chain[chain.length - 1];
    if (topUnit && topUnit.parent_unit) {
      chainHtml += `
        <div class="cmd-chain-connector"></div>
        <div class="cmd-chain-node" style="border-style:dashed;color:var(--text-muted)">
          <span style="font-style:italic;font-size:0.75rem;">parent unit not yet in database</span>
        </div>`;
    }

    chainHtml += `</div>`;
  }

  /* ── Service/affiliation timeline ────────────────────────── */
  let timelineHtml = '';
  if (allMemberships.length > 0) {
    timelineHtml = `<div class="affil-timeline">`;
    allMemberships.forEach(link => {
      const unit   = PF.data.getUnitById(link.unit_id);
      const affCls = unit ? PF.map.affiliationClass(unit.affiliation) : 'unknown';
      const period = link.date_from
        ? (link.date_to === link.date_from ? `Recorded ${link.date_from}`
          : link.date_to ? `${link.date_from}–${link.date_to}` : `${link.date_from}–`)
        : '';
      timelineHtml += `
        <div class="affil-timeline-entry">
          <span class="affil-timeline-period">${h(period)}</span>
          <span class="dot dot-${affCls}" style="flex-shrink:0"></span>
          <span>${h(link.rank || '')}${unit ? ', ' + h(unit.name) : ''}</span>
        </div>`;
    });
    timelineHtml += `</div>`;
  }

  /* ── Lateral coordination ─────────────────────────────────── */
  let lateralHtml = '';
  if (lateralNeighbors.length > 0) {
    lateralHtml = `
      <div style="margin-top:0.75rem">
        <div class="story-section-label" style="margin-bottom:0.4rem">Lateral coordination</div>
        <ul class="lateral-list">
          ${lateralNeighbors.map(({ individual: n, relationship }) => `
            <li data-ind-id="${h(n.ind_id)}" role="button" tabindex="0">
              <span class="dot dot-${PF.map.affiliationClass(n.affiliation)}"></span>
              ${h(n.full_name || 'Unknown')}
              <span class="lateral-rel-type">${h(relationship)}</span>
            </li>`).join('')}
        </ul>
      </div>`;
  }

  /* ── Assemble section ────────────────────────────────────── */
  const hasContent = chain.length > 0 || allMemberships.length > 0 || lateralNeighbors.length > 0;
  if (!hasContent) return '';

  return `
    <div class="story-section">
      <div class="story-section-label">Organizational context</div>
      ${chainHtml}
      ${timelineHtml}
      ${lateralHtml}
    </div>`;
}

/**
 * Build the Property Holdings section HTML for an individual story panel.
 * Returns empty string when the individual has no linked properties.
 *
 * Uses only existing CSS classes (story-section, story-section-label,
 * conn-list, conn-rel) — no new styles introduced.
 *
 * @param {Array} propLinks — result of PF.data.getIndividualProperties()
 * @returns {string} HTML
 */
function _buildPropertyHoldings(propLinks) {
  if (!propLinks?.length) return '';
  return `<div class="story-section"><div class="story-section-label">Property connections — ${propLinks.length}</div>
    <ul class="prop-holdings-list">${propLinks.map(link => {
      const {property, relationship, role, date_from, date_to} = link;
      const details = [property.type, Number(property.acreage) > 0 ? property.acreage + ' acres' : '',
        date_from ? (date_to ? date_from + '–' + date_to : 'from ' + date_from) : date_to ? 'to ' + date_to : ''].filter(Boolean);
      return `<li><button type="button" class="property-person-button" data-prop-id="${h(property.prop_id)}"><span class="property-inline-dot"></span>${h(property.name || property.prop_id)}</button>
        <p class="property-connection-role">${h(relationship)}${role ? '<br>' + h(role) : ''}</p>
        ${details.length ? `<p class="property-location-note">${h(details.join(' · '))}</p>` : ''}
        ${PF.data.getSourcesForEntity(link).map(_srcCitation).join('')}</li>`;
    }).join('')}</ul></div>`;
}

/* ================================================================
   Story panel — CHURCH
   ================================================================ */
PF.panels.showChurch = function (ch) {
  _clearIndividualSelection();
  _setActive('church-list', `[data-ch-id="${ch.ch_id}"]`);

  const lat     = PF.data._parseCoord(ch.lat);
  const lng     = PF.data._parseCoord(ch.lng);
  const members = PF.data.getChurchMembers(ch.ch_id);
  const parishRecords = ch.ch_id === 'ch_st_james_santee';
  const churchLinks = (PF.data.raw.IND_CHURCH || []).filter(row => row.ch_id === ch.ch_id);
  const locatedMembers = members.filter(m => PF.data._parseCoord(m.lat) !== null && PF.data._parseCoord(m.lng) !== null);
  const sources = PF.data.getSourcesForEntity(ch);

  /* Clear any prior church's assembly animation, then hide congregation
     members from the individuals layer so the animate button reveals them. */
  PF.map.clearAssembly();
  const memberIds = new Set(members.map(m => m.ind_id));
  PF.map.hideIndividuals(memberIds);

  if (lat !== null && lng !== null) {
    PF.map.focusOn(lat, lng, 12);
    PF.map.highlightChurch(lat, lng);
  }

  /* Count members by side using the full taxonomy */
  const PATRIOT_AFFILIATIONS  = new Set(['Continental Army','State Line','Patriot Militia','Patriot Volunteer','Patriot']);
  const LOYALIST_AFFILIATIONS = new Set(['British Regular','Provincial Corps','Loyalist Militia','Associated Loyalist','Loyalist']);
  const loyalists = members.filter(m => LOYALIST_AFFILIATIONS.has(m.affiliation)).length;
  const patriots  = members.filter(m => PATRIOT_AFFILIATIONS.has(m.affiliation)).length;
  const unknowns  = members.length - loyalists - patriots;

  /* Coordinate provenance note — flag if the church record itself has a note */
  const coordNote = ch.note
    ? `<p style="font-size:0.76rem;color:#a06030;margin-top:0.4rem;font-style:italic;">${h(ch.note)}</p>`
    : '';

  const html = `
    <div class="story-section">
      <div class="story-name">${h(ch.name || 'Church')}</div>
      <div class="story-role">${h(ch.denomination || '')} · est. ${h(ch.founded_yr || '?')}</div>
      ${parishRecords ? `<details><summary>Location and record scope</summary>${coordNote}</details>` : coordNote}
    </div>

    <div class="story-section">
      <div class="story-section-label">${parishRecords ? 'Parish network (recorded)' : 'Congregation (recorded)'}</div>
      ${_dataRow(parishRecords ? 'People recorded' : 'Total members', members.length)}
      ${members.length > 0 ? `
        ${_dataRow('Loyalist',  loyalists)}
        ${_dataRow('Patriot',   patriots)}
        ${_dataRow('Unknown',   unknowns)}` : ''}
    </div>

    ${ch.record_repository ? `
    <div class="story-section">
      <div class="story-section-label">Archival record</div>
      ${_dataRow('Repository', h(ch.record_repository))}
    </div>` : ''}

    ${members.length > 0 ? `
    <div class="story-section">
      <div class="story-section-label">${parishRecords ? 'Documented roles and dates' : 'Known members'}</div>
      ${parishRecords ? '<p class="story-prose">Selected register households and construction commissioners. Entries span different dates; this is not a simultaneous attendance roll. Residences remain unlocated.</p>' : ''}
      <ul class="conn-list ${parishRecords ? 'parish-connections' : ''}" style="max-height:420px;overflow-y:auto">
        ${(parishRecords ? members : members.slice(0, 16)).map(m => `
          <li data-ind-id="${h(m.ind_id)}" role="button" tabindex="0">
            <span class="dot dot-${PF.map.affiliationClass(m.affiliation)}"></span>
            ${h(m.full_name || 'Unknown')}
            <span class="conn-rel">${h(m.affiliation || '')}</span>
            ${parishRecords ? churchLinks.filter(link => link.ind_id === m.ind_id).map(link => `<div class="parish-role">${h(link.role)} · ${h(link.date_from)}${link.date_to !== link.date_from ? ' to ' + h(link.date_to) : ''}<small>${h(link.notes)}</small></div>`).join('') : ''}
          </li>`).join('')}
        ${!parishRecords && members.length > 16 ? `<li style="font-style:italic;color:var(--text-muted)">…and ${members.length - 16} more</li>` : ''}
      </ul>
      ${!parishRecords || locatedMembers.length ? '<button class="story-action-btn" id="btn-assemble">' + (parishRecords ? 'Show people with located residences' : 'Animate congregation assembly') + '</button>' : '<p class="story-prose">Residence animation will become available as properties are located. No residential dots are invented around the church.</p>'}
    </div>` : ''}

    ${sources.length > 0 ? `
    <div class="story-section">
      <div class="story-section-label">Sources</div>
      ${sources.map(src => _srcCitation(src)).join('')}
    </div>` : ''}
  `;

  _showEntity(ch.name || 'Church', html);

  /* Wire member clicks */
  document.querySelectorAll('#story-entity .conn-list li[data-ind-id]').forEach(li => {
    li.addEventListener('click', () => {
      const ind = PF.data.getIndividualById(li.dataset.indId);
      if (!ind) return;
      PF.panels.showIndividual(ind);
      PF.network.renderForIndividual(ind.ind_id);
    });
  });

  /* Assembly animation */
  const assembleBtn = document.getElementById('btn-assemble');
  if (assembleBtn && lat !== null && lng !== null) {
    assembleBtn.addEventListener('click', () => {
      PF.map.animateAssembly(parishRecords ? locatedMembers : members, lat, lng);
    });
  }
};

/* ================================================================
   Story panel — EVENT
   ================================================================ */
PF.panels.showEvent = function (evt) {
  _clearIndividualSelection();
  const lat = PF.data._parseCoord(evt.lat);
  const lng = PF.data._parseCoord(evt.lng);
  if (lat !== null && lng !== null) PF.map.focusOn(lat, lng, 12);

  const sources = PF.data.getSourcesForEntity(evt);

  const html = `
    <div class="story-section">
      <div class="story-name">${h(evt.name || 'Event')}</div>
      <div class="story-role">${h(evt.type || '')} · ${h(evt.date || '')}</div>
    </div>

    ${evt.description ? `
    <div class="story-section">
      <p class="story-prose">${h(evt.description)}</p>
    </div>` : ''}

    ${sources.length > 0 ? `
    <div class="story-section">
      <div class="story-section-label">Sources</div>
      ${sources.map(src => _srcCitation(src)).join('')}
    </div>` : ''}
  `;

  _showEntity(evt.name || 'Event', html);
};

/* ================================================================
   Story panel — UNIT
   ================================================================ */
PF.panels.showUnit = function (unit) {
  _clearIndividualSelection();
  const affCls  = PF.map.affiliationClass(unit.affiliation);
  const members = PF.data.getUnitMembers(unit.unit_id);
  const sources = PF.data.getSourcesForEntity(unit);
  const origin  = PF.data.getUnitCommunityOrigin(unit.unit_id);

  const dateStr = unit.active_from
    ? (unit.active_to
        ? `${h(unit.active_from)}–${h(unit.active_to)}`
        : `active from ${h(unit.active_from)}`)
    : '';

  const html = `
    <div class="story-section">
      <div class="story-name">${h(unit.name || unit.unit_id)}</div>
      <div class="story-role">
        <span class="affil-badge badge-${affCls}">${h(unit.affiliation || '')}</span>
        ${dateStr ? ` &nbsp;·&nbsp; ${dateStr}` : ''}
      </div>
    </div>

    ${unit.notes ? `
    <div class="story-section">
      <p class="story-prose">${h(unit.notes)}</p>
    </div>` : ''}

    ${members.length > 0 ? `
    <div class="story-section">
      <div class="story-section-label">People with recorded service — ${members.length}</div>
      <ul class="conn-list">
        ${members.map(m => {
          const unitRank = PF.data.getIndUnitRank(m.ind_id, unit.unit_id) || m.rank || m.tier || '';
          return `
          <li data-ind-id="${h(m.ind_id)}" role="button" tabindex="0">
            <span class="dot dot-${PF.map.affiliationClass(m.affiliation)}"></span>
            ${h(m.full_name || 'Unknown')}
            <span class="conn-rel">${h(unitRank)}</span>
          </li>`;
        }).join('')}
      </ul>
    </div>` : ''}

    ${_buildCommunityOrigin(unit, origin)}

    ${sources.length > 0 ? `
    <div class="story-section">
      <div class="story-section-label">Sources</div>
      ${sources.map(src => _srcCitation(src)).join('')}
    </div>` : ''}
  `;

  _showEntity(unit.name || 'Unit', html);

  /* Recorded service list clicks */
  document.querySelectorAll('#story-entity .conn-list li[data-ind-id]').forEach(li => {
    li.addEventListener('click', () => {
      const ind = PF.data.getIndividualById(li.dataset.indId);
      if (ind) { PF.panels.showIndividual(ind); PF.network.renderForIndividual(ind.ind_id); }
    });
  });

  /* Community origin — church name clicks */
  document.querySelectorAll('#story-entity .community-church-header[data-ch-id]').forEach(el => {
    el.addEventListener('click', () => {
      const ch = PF.data.getChurchById(el.dataset.chId);
      if (ch) PF.panels.showChurch(ch);
    });
  });

  /* Community origin — member name clicks */
  document.querySelectorAll('#story-entity .community-member-list button[data-ind-id]').forEach(li => {
    li.addEventListener('click', () => {
      const ind = PF.data.getIndividualById(li.dataset.indId);
      if (ind) { PF.panels.showIndividual(ind); PF.network.renderForIndividual(ind.ind_id); }
    });
  });
};

/**
 * Build the Community Origin section HTML for a unit story panel.
 * Churches and properties cross-referenced against recorded unit membership.
 * Dates and roles remain visible; overlap does not establish recruitment.
 *
 * @param {Object} unit    — UNITS row
 * @param {Object} origin  — result of PF.data.getUnitCommunityOrigin()
 * @returns {string} HTML
 */
function _buildCommunityOrigin(unit, origin) {
  const { churches, properties, totalMembers, linkedMembers } = origin;
  const hasData = churches.length > 0 || properties.length > 0;

  /* Counts describe linked records, not the composition of the whole unit. */
  let lede = '';
  if (totalMembers > 0 && linkedMembers > 0) {
    lede = `
      <p class="community-origin-lede">
        <strong>${linkedMembers} of ${totalMembers}</strong> people with recorded unit membership
        also have linked church or property records. These records do not by themselves establish recruitment or acquaintance.
      </p>`;
  }

  const churchesHtml = _buildChurchRecordGroups(churches);

  /* Property entries */
  let propertiesHtml = '';
  properties.forEach(({ property, members, records }) => {
    propertiesHtml += `
      <div class="community-property-entry">
        <div style="display:flex;align-items:center;gap:0.4rem;margin-bottom:0.25rem">
          <span style="font-size:0.78rem;font-weight:500;color:var(--text-secondary)">${h(property.name || property.prop_id)}</span>
          <span class="community-church-count">${members.length}</span>
        </div>
        <ul class="community-member-list">
          ${members.map(m => _buildCommunityMember(m, records || [])).join('')}
        </ul>
      </div>`;
  });

  /* Empty state for seed data */
  const emptyNote = !hasData && totalMembers > 0
    ? `<p class="community-origin-empty">No church or property records yet linked for this unit's recorded members.</p>`
    : '';

  return `
    <div class="story-section">
      <div class="story-section-label">Linked community records</div>
      <div class="community-origin">
        ${lede}
        ${churchesHtml}
        ${propertiesHtml}
        ${emptyNote}
      </div>
    </div>`;
}

/* ================================================================
   Story panel — PROPERTY
   ================================================================ */

/**
 * Show a brief property record in the story panel.
 * Called when the user clicks a property marker on the map.
 *
 * @param {Object} property    — PROPERTIES row
 * @param {string} relationship — relationship type from IND_PROPERTY link
 */
function _propertyPeople(property) {
  return (PF.data.raw.IND_PROPERTY || []).filter(link => link.prop_id === property.prop_id)
    .map(link => ({link, person: PF.data.getIndividualById(link.ind_id)})).filter(row => row.person);
}
function _propertyHasLocation(property) {
  const valid = (value, limit) => value !== null && value !== undefined && String(value).trim() !== '' && Number.isFinite(Number(value)) && Math.abs(Number(value)) <= limit;
  return valid(property.lat, 90) && valid(property.lng, 180);
}
function _propertyLocationLabel(property) {
  return property.coordinate_confidence || property.location_accuracy || (_propertyHasLocation(property) ? 'Reference location; precision unspecified' : 'Location pending');
}
function _appendSourceFigures(container, figures, label) {
  if (!figures.length || !container) return;
  const section = document.createElement('section'); section.className = 'story-section';
  const heading = document.createElement('h3'); heading.className = 'story-section-label'; heading.textContent = label;
  section.append(heading, PF.sourceImages.gallery(figures)); container.append(section);
}
PF.panels.showProperty = function (property, relationship) {
  _clearIndividualSelection();
  const ferry = property.prop_id === 'PROP_PORTS_FERRY';
  if (ferry) PF.map.focusFerryLocality(property);
  const sources = PF.data.getSourcesForEntity(property);
  const people = _propertyPeople(property);
  const dates = [property.date_from, property.date_to].filter(Boolean).join('–');
  const html = `<div class="story-section"><div class="story-name">${h(property.name || property.prop_id)}</div>
    <div class="story-role">${h(property.type || 'Property')}${relationship ? ' · ' + h(relationship) : ''}</div>
    <p class="property-location-note">${h(_propertyLocationLabel(property))}</p>
    ${ferry ? '<p class="property-location-note">The dashed modern-map ring shows a 2 km context radius, not an exact ferry landing or parcel. Mouzon’s 1775 map is regionally aligned; its river drawing may be displaced from modern coordinates. Choose Modern map to compare the locality.</p>' : ''}
    ${_propertyHasLocation(property) ? '<button type="button" class="story-action-btn" id="property-show-map">Show on map</button>' : '<p class="property-location-note">This tract has not been located on the map. Its source images remain available below.</p>'}</div>
    <div id="property-source-figures"></div>
    <div class="story-section"><div class="story-section-label">Details</div>
    ${_dataRow('Region', h(_propertyRegion(property)))}
    ${property.county ? _dataRow('County', h(property.county)) : ''}
    ${Number(property.acreage) > 0 ? _dataRow('Acreage', h(property.acreage)) : ''}
    ${property.plat_ref ? _dataRow('Plat ref', h(property.plat_ref)) : ''}
    ${dates ? _dataRow('Record dates', h(dates)) : ''}</div>
    ${property.notes ? `<div class="story-section"><div class="story-section-label">Research notes</div><p class="story-prose">${h(property.notes)}</p></div>` : ''}
    ${people.length ? `<div class="story-section"><div class="story-section-label">Associated people</div>${people.map(({link,person}) => `<p><button type="button" class="property-person-button" data-property-person="${h(person.ind_id)}">${h(person.full_name || person.ind_id)}</button></p><p class="property-connection-role">${h(link.relationship)}${link.role ? '<br>' + h(link.role) : ''}${link.date_from || link.date_to ? '<br>' + h([link.date_from,link.date_to].filter(Boolean).join('–')) : ''}</p>${PF.data.getSourcesForEntity(link).map(_srcCitation).join('')}`).join('')}</div>` : ''}
    ${sources.length ? `<div class="story-section"><div class="story-section-label">Sources</div>${sources.map(_srcCitation).join('')}</div>` : ''}`;
  _showEntity(property.name || 'Property', html);
  _appendSourceFigures(document.getElementById('property-source-figures'), PF.sourceImages.forProperty(property), 'Maps and plats');
  document.getElementById('property-show-map')?.addEventListener('click', () => {
    PF.mob?.switchTab('map'); PF.map.openPropertyPopup(property, relationship);
  });
  document.querySelectorAll('[data-property-person]').forEach(button => button.addEventListener('click', () => {
    const person = PF.data.getIndividualById(button.dataset.propertyPerson);
    if (person) PF.panels.showIndividual(person);
  }));
};
PF.panels.buildPropertyPopup = function (property, relationship) {
  const content = document.createElement('div'); content.className = 'property-popup-content';
  const title = document.createElement('h3'); title.textContent = property.name || property.prop_id;
  const status = document.createElement('p'); status.className = 'property-location-note'; status.textContent = _propertyLocationLabel(property);
  content.append(title, status);
  if (property.prop_id === 'PROP_PORTS_FERRY') {
    const context = document.createElement('p'); context.className = 'property-location-note';
    context.textContent = 'The dashed modern-map ring shows a 2 km context radius, not an exact ferry landing or parcel. Mouzon’s 1775 map is regionally aligned; its river drawing may be displaced from modern coordinates. Choose Modern map to compare the locality.';
    content.append(context);
  }
  const figures = PF.sourceImages.forProperty(property);
  if (figures.length) {
    content.append(PF.sourceImages.gallery(figures.slice(0, 1)));
    const hint = document.createElement('p'); hint.className = 'property-location-note'; hint.textContent = `Select the image to enlarge. ${figures.length} source image${figures.length === 1 ? '' : 's'} in the property record.`; content.append(hint);
  }
  // Only preview links are deduplicated by exact ID; the full property
  // record above still lists every sourced relationship and role.
  const previewPeople = [...new Map(_propertyPeople(property).map(row => [row.person.ind_id, row])).values()];
  for (const {person} of previewPeople.slice(0, 3)) {
    const personButton = document.createElement('button'); personButton.type = 'button'; personButton.className = 'property-person-button'; personButton.textContent = person.full_name || person.ind_id;
    personButton.addEventListener('click', () => PF.panels.showIndividual(person)); content.append(personButton);
  }
  const record = document.createElement('button'); record.type = 'button'; record.className = 'story-action-btn'; record.textContent = 'Open property record';
  record.addEventListener('click', () => PF.panels.showProperty(property, relationship)); content.append(record);
  return content;
};
PF.panels.showSmithMaps = function () {
  const figures = PF.sourceImages.allFigures();
  _showEntity('Smith’s maps and plats', `<div class="story-section"><p class="story-prose">Browse ${figures.length} source images from Steven D. Smith’s study. Select any image to zoom and read its caption, attribution, and research qualifications. Property links appear where the evidence identifies a specific record.</p></div>`);
  _appendSourceFigures(document.getElementById('story-entity'), figures, 'Source images');
};

/* ================================================================
   Story panel — BATTLE
   Entry point: if UNIT_POSITIONS exist, enter Battle Mode.
   If no positions are available (future battle not yet populated),
   fall back to a basic info panel.
   ================================================================ */
PF.panels.showBattle = function (battle) {
  _clearIndividualSelection();
  /* Enter Battle Mode if position data exists */
  if (PF.battle && typeof PF.battle.enter === 'function') {
    const entered = PF.battle.enter(battle);
    if (entered !== false) return;
  }

  /* Fallback — no UNIT_POSITIONS for this battle yet */
  const coordinates = PF.data.getBattleCoordinates(battle);
  if (coordinates) PF.map.focusOn(coordinates.lat, coordinates.lng, 13);

  const html = `
    <div class="story-section">
      <div class="story-name">${h(battle.name || battle.battle_id || 'Battle')}</div>
      <div class="story-role">${h(battle.date || '')}${battle.location ? ' · ' + h(battle.location) : ''}</div>
    </div>

    <div class="story-section">
      <div class="battle-confidence-banner confidence-medium">
        No unit positions are mapped for this battle yet.
      </div>
    </div>

    ${_buildBattleRecord(battle)}
    ${_buildBattleParticipants(battle.battle_id)}
    ${_buildBattleCommunityOrigin(PF.data.getBattleCommunityOrigin(battle.battle_id))}
  `;

  _showEntity(battle.name || 'Battle', html);
  _wireBattleRecordLinks();
};

function _buildBattleRecord(battle, include3D = true) {
  const sources = PF.data.getSourcesForEntity(battle);
  return `<div class="story-section">
    ${include3D && battle.battle_id === 'bat_002' ? `<p><a class="story-prose" href="/battle/cowpens/">Open Cowpens 3D battle study</a></p>` : ''}
    ${battle.outcome ? _dataRow('Recorded outcome', h(battle.outcome)) : ''}
    ${battle.imported_from ? _dataRow('Reconstruction attribution', h(battle.imported_from)) : ''}
    ${battle.description ? `<p class="story-prose">${h(battle.description)}</p>` : ''}
    ${battle.strategic_significance ? `<details><summary>Recorded interpretation</summary><p class="story-prose">${h(battle.strategic_significance)}</p></details>` : ''}
    ${battle.terrain_notes ? `<details><summary>Terrain notes</summary><p class="story-prose">${h(battle.terrain_notes)}</p></details>` : ''}
    ${sources.length ? `<div class="story-section-label">Battle sources</div>${sources.map(_srcCitation).join('')}` : '<p class="story-prose">No source references are linked to this battle record.</p>'}
  </div>`;
}

function _buildPositionConfidence(position) {
  const value = String(position.confidence || '').trim();
  const coordinateConfidence = String(position.coord_confidence || '').trim();
  if (!value && !coordinateConfidence) return '';
  const assessment = PF.data.getBattleConfidence({ reconstruction_confidence: value });
  const label = /^imported$/i.test(value) ? 'Imported position record'
    : assessment.className !== 'unknown' ? 'Position confidence: ' + value
      : value ? 'Position assessment: ' + value : '';
  const parts = [label, coordinateConfidence ? 'Coordinate confidence: ' + coordinateConfidence : ''].filter(Boolean);
  return `<span class="battle-pos-confidence confidence-${assessment.className}">${parts.map(h).join(' · ')}</span>`;
}

/* ================================================================
   Story panel — BATTLE PHASE (called by PF.battle while in Battle Mode)
   Shows: confidence banner, phase label, per-unit sections with
   action text, cited battle associations and dated community records.
   ================================================================ */
PF.panels.showBattlePhase = function (battle, phase) {
  /* Sync left panel roster — idempotent, safe to call on every phase change */
  _enterBattlePanel(battle);
  _renderBattleRoster(phase);

  const confidence = PF.data.getBattleConfidence(battle);
  const sequence = PF.data.getBattleSequenceStatus(battle.battle_id);
  const sequenceNeedsReview = sequence.missingMetadata || sequence.duplicateUnitPhases || sequence.conflictingLabels;

  /* Build a section for each unit position in this phase */
  const unitSectionsHtml = phase.positions.map(pos => {
    const unit    = PF.data.getUnitById(pos.unit_id);
    const affCls  = unit ? PF.map.affiliationClass(unit.affiliation) : 'unknown';
    const sources = PF.data.getSourcesForEntity(pos);
    const origin  = PF.data.getBattleCommunityOrigin(battle.battle_id, pos.unit_id);

    return `
      <div class="battle-unit-section">
        <div class="battle-unit-header">
          <span class="affil-badge badge-${affCls}">${h(unit ? unit.affiliation : 'Unknown')}</span>
          <span class="battle-unit-name">${h(unit ? unit.name : pos.unit_id)}</span>
        </div>

        <div class="battle-action-text">${h(pos.action || '')}</div>
        ${sequenceNeedsReview && pos.phase_label ? _dataRow('Recorded phase label', h(pos.phase_label)) : ''}

        <div style="margin-bottom:0.35rem">
          ${pos.strength_estimated && pos.strength_estimated !== '0' ? _dataRow('Strength', '~' + h(pos.strength_estimated) + ' men') : ''}
          ${pos.facing ? _dataRow('Facing', h(pos.facing)) : ''}
        </div>

        ${_buildPositionConfidence(pos)}

        ${_buildBattleParticipants(battle.battle_id, pos.unit_id)}

        ${_buildBattleCommunityOrigin(origin)}

        ${sources.length > 0 ? `
          <div class="story-section" style="margin-top:0.5rem">
            <div class="story-section-label">Sources — this position</div>
            ${sources.map(src => _srcCitation(src)).join('')}
          </div>` : ''}
      </div>`;
  }).join('');

  const phaseUnitIds = new Set(phase.positions.map(pos => pos.unit_id));
  const otherAssociations = PF.data.getBattleParticipants(battle.battle_id)
    .filter(({ bp }) => !phaseUnitIds.has(bp.unit_id));

  const html = `
    <div class="story-section">
      <div class="battle-confidence-banner confidence-${confidence.className}">
        <strong>${h(confidence.label)}</strong>
        ${battle.imported_from ? ' · ' + h(battle.imported_from) : ''}
      </div>
      ${sequenceNeedsReview ? `<p class="battle-confidence-banner confidence-low">Movement animation unavailable: recorded positions contain conflicting or missing sequence information. All position records remain available to browse.</p>` : ''}
      ${battle.battle_id === 'bat_002' ? `<p><a class="story-prose" href="/battle/cowpens/">Open Cowpens 3D battle study</a></p>` : ''}
      <details><summary>Battle record and sources</summary>${_buildBattleRecord(battle, false)}</details>
    </div>

    ${_buildWeatherSection(battle)}

    <div class="story-section">
      <div class="story-section-label">
        ${phase.phaseIndex === null ? '' : 'Phase ' + phase.phaseIndex + ' — '}${h(phase.phaseLabel)}
      </div>
      ${unitSectionsHtml}
    </div>
    ${otherAssociations.length ? `<details><summary>Other battle and campaign associations</summary>${_buildBattleParticipants(battle.battle_id, null, otherAssociations)}</details>` : ''}
  `;

  _showEntity((phase.phaseIndex === null ? '' : `Phase ${phase.phaseIndex}: `) + phase.phaseLabel, html);
  _wireBattleRecordLinks();
};

function _wireBattleRecordLinks() {
  document.querySelectorAll('#story-entity button[data-ind-id]').forEach(li => {
    li.addEventListener('click', () => {
      const ind = PF.data.getIndividualById(li.dataset.indId);
      if (ind) PF.panels.showIndividual(ind);
    });
  });

  /* Wire community church clicks */
  document.querySelectorAll('#story-entity .community-church-header[data-ch-id]').forEach(el => {
    el.addEventListener('click', () => {
      const ch = PF.data.getChurchById(el.dataset.chId);
      if (ch) PF.panels.showChurch(ch);
    });
  });
}

/**
 * Build the weather conditions section for a battle story panel.
 * Returns empty string if no WEATHER rows exist for this battle.
 */
const _WEATHER_EMOJI = { fog:'🌫️', rain:'🌧️', clear:'☀️', snow:'🌨️', overcast:'☁️', wind:'💨', sleet:'🌦️', storm:'⛈️' };

function _buildWeatherSection(battle) {
  const rows = (PF.data.raw.WEATHER || []).filter(w => w.battle_id === battle.battle_id);
  if (rows.length === 0) return '';

  const conf      = rows[0].confidence || 'Medium';
  const confClass = conf.toLowerCase();

  return `
    <div class="story-section">
      <div class="story-section-label">Weather conditions</div>

      ${rows.map(w => {
        const emoji = _WEATHER_EMOJI[(w.icon || '').toLowerCase()] || '';
        return `
        <div class="weather-phase-block">
          <div class="weather-phase-header">
            ${emoji ? `<span class="weather-icon">${emoji}</span>` : ''}
            <span class="weather-condition">${h(w.condition_label || '')}</span>
            ${w.phase ? `<span class="weather-phase-label">${h(w.phase)}</span>` : ''}
            ${w.temp_estimate ? `<span class="weather-temp">${h(w.temp_estimate)}</span>` : ''}
          </div>
          ${w.narrative ? `<p class="weather-narrative">${h(w.narrative)}</p>` : ''}
        </div>`;
      }).join('')}

      ${rows[0].seasonal_context ? `<p class="weather-seasonal">${h(rows[0].seasonal_context)}</p>` : ''}

      <div class="weather-footer">
        ${rows[0].primary_ref ? `<span class="weather-ref">${h(rows[0].primary_ref)}</span>` : ''}
        <span class="battle-pos-confidence confidence-${confClass}">${h(conf)} confidence</span>
      </div>
    </div>`;
}

/**
 * Build the named participants list for a unit at a battle.
 * Shows individuals in BATTLE_PARTICIPANTS for this unit, with role and
 * casualty status. Clicking a name opens the individual story panel.
 */
function _buildBattleParticipants(battle_id, unit_id, records) {
  const participants = records || PF.data.getBattleParticipants(battle_id, unit_id);
  if (participants.length === 0) return '';

  return `
    <div class="story-section" style="margin-top:0.5rem">
      <div class="story-section-label">Battle and campaign associations</div>
      <ul class="conn-list">
        ${participants.map(({ bp, individual }) => {
          const casualty = bp.casualty && bp.casualty !== 'None'
            ? `<span style="color:#a04040;font-size:0.68rem;margin-left:0.3rem">${h(bp.casualty)}</span>`
            : '';
          return `
            <li class="recorded-connection">
              <button type="button" class="property-person-button" data-ind-id="${h(individual.ind_id)}">${h(individual.full_name || 'Unknown')}</button>
              ${casualty}
              <span class="conn-rel">${h(bp.role || '')}</span>
              ${PF.data.getSourcesForEntity(bp).map(_srcCitation).join('')}
            </li>`;
        }).join('')}
      </ul>
    </div>`;
}

/**
 * Build the community origin section for a battle unit phase.
 * Shows which documented participants appear in congregation records.
 */
function _buildBattleCommunityOrigin(origin) {
  if (!origin || origin.churches.length === 0) return '';

  const { churches, battleDate } = origin;
  const linkedCount = new Set(churches.flatMap(({ members }) => members.map(m => m.ind_id))).size;

  return `
    <div class="battle-community-origin">
      <div class="story-section-label" style="margin-bottom:0.4rem;border-bottom:none">
        Linked congregation records
      </div>
      <p class="community-origin-lede">
        <strong>${linkedCount} ${linkedCount === 1 ? 'person' : 'people'}</strong>
        associated with this battle or campaign also have congregation records.
        Dates and roles below describe those records, not presence in this battle phase.
      </p>
      ${_buildChurchRecordGroups(churches, battleDate)}
    </div>`;
}

function _buildChurchRecordGroups(churches, battleDate) {
  return churches.map(({ church, members, records }) => `
        <div class="community-church-entry">
          <button type="button" class="community-church-header" data-ch-id="${h(church.ch_id)}" title="Open church record">
            <span class="dot dot-church"></span>
            <span class="community-church-name">${h(church.name || church.ch_id)}</span>
            <span class="community-church-count">${members.length}</span>
          </button>
          <ul class="community-member-list">
            ${members.map(m => _buildCommunityMember(m, records || [], battleDate)).join('')}
          </ul>
        </div>`).join('');
}

function _buildCommunityMember(person, records, battleDate) {
  return `<li class="recorded-connection"><button type="button" class="property-person-button" data-ind-id="${h(person.ind_id)}">${h(person.full_name || 'Unknown')}</button>
    ${records.filter(record => record.ind_id === person.ind_id).map(record => {
      const dates = record.date_from && record.date_to ? (record.date_from === record.date_to ? record.date_from : `${record.date_from}–${record.date_to}`)
        : record.date_from ? 'From ' + record.date_from : record.date_to ? 'Until ' + record.date_to : 'Dates not recorded';
      return `<p class="story-prose">${h(record.role || record.relationship || 'Role not recorded')} · ${h(dates)}
        ${battleDate ? '<br>' + h(PF.data.getRecordTiming(record, battleDate)) : ''}</p>
        ${record.notes ? `<details><summary>Record notes</summary><p class="story-prose">${h(record.notes)}</p></details>` : ''}
        ${PF.data.getSourcesForEntity(record).map(_srcCitation).join('')}`;
    }).join('')}</li>`;
}

/* ================================================================
   Source tray
   ================================================================ */
PF.panels.showSource = function (src_id) {
  const src = PF.data.getSourceById(src_id);
  if (!src) return;

  document.getElementById('source-tray-title').textContent = `Source · ${src.src_id}`;

  const digitized = /^(y|yes)$/i.test(src.digitized || '');
  const url = String(src.url || '').trim();
  const hasUrl = /^https?:\/\//i.test(url);

  document.getElementById('source-tray-body').innerHTML = `
    <div class="src-doc-title">${h(src.title || 'Untitled')}</div>
    <div class="src-doc-meta">
      ${src.type       ? h(src.type) + ' &nbsp;·&nbsp; ' : ''}
      ${src.repository ? h(src.repository) : ''}
      ${src.region     ? ' &nbsp;·&nbsp; Region: ' + h(src.region) : ''}
    </div>
    ${src.evidence_type ? `<div class="src-doc-meta">Evidence type: ${h(src.evidence_type)}</div>` : ''}
    ${hasUrl
      ? `<a class="src-doc-link" href="${h(url)}" target="_blank" rel="noopener noreferrer">Open source link ↗</a>`
      : digitized
        ? '<div class="src-doc-meta"><em>Digitized — URL not yet entered</em></div>'
        : '<div class="src-doc-meta"><em>Not yet digitized — consult repository</em></div>'
    }
  `;

  document.getElementById('source-tray').classList.remove('hidden');
};

/* ================================================================
   Timeline hook — weather card
   ================================================================ */
PF.panels.onDateChange = function (date) {
  const cardEl = document.getElementById('weather-card');
  if (!cardEl) return;

  const year = date.getFullYear();

  /* Find battles whose date falls in this year */
  const battles = (PF.data.raw.BATTLES || []).filter(b => {
    const m = /(\d{4})/.exec(b.date || '');
    return m && parseInt(m[1]) === year;
  });

  /* For each matching battle, collect WEATHER rows */
  let html = '';
  battles.forEach(battle => {
    const rows = (PF.data.raw.WEATHER || []).filter(w => w.battle_id === battle.battle_id);
    if (rows.length === 0) return;

    const conf      = rows[0].confidence || 'Medium';
    const confClass = conf.toLowerCase();

    html += `
      <div class="story-section">
        <div class="story-section-label">Weather conditions</div>
        <div class="weather-battle-meta">${h(battle.name || battle.battle_id)} &nbsp;·&nbsp; ${h(battle.date || '')}</div>

        ${rows.map(w => `
          <div class="weather-phase-block">
            <div class="weather-phase-header">
              ${w.icon ? `<span class="weather-icon">${h(w.icon)}</span>` : ''}
              <span class="weather-condition">${h(w.condition_label || '')}</span>
              ${w.phase ? `<span class="weather-phase-label">${h(w.phase)}</span>` : ''}
              ${w.temp_estimate ? `<span class="weather-temp">${h(w.temp_estimate)}</span>` : ''}
            </div>
            ${w.narrative ? `<p class="weather-narrative">${h(w.narrative)}</p>` : ''}
          </div>`).join('')}

        ${rows[0].seasonal_context ? `<p class="weather-seasonal">${h(rows[0].seasonal_context)}</p>` : ''}

        <div class="weather-footer">
          ${rows[0].primary_ref ? `<span class="weather-ref">${h(rows[0].primary_ref)}</span>` : ''}
          <span class="battle-pos-confidence confidence-${confClass}">${h(conf)} confidence</span>
        </div>
      </div>`;
  });

  if (!html) {
    cardEl.classList.add('hidden');
    cardEl.innerHTML = '';
    return;
  }

  cardEl.innerHTML = html;
  cardEl.classList.remove('hidden');
};

/* ================================================================
   Reset
   ================================================================ */
PF.panels.resetStory = function () {
  /* Restore left panel to search mode if we were showing the battle roster */
  _exitBattlePanel();

  /* If in battle mode, exit cleanly first (but silently to avoid recursion) */
  if (PF.battle && PF.battle._active) {
    PF.battle.exit(true);
  }

  document.getElementById('story-title').textContent = 'Explore Port’s Ferry';
  document.getElementById('story-close').classList.add('hidden');
  document.getElementById('story-default').classList.remove('hidden');
  document.getElementById('story-entity').classList.add('hidden');
  document.getElementById('source-tray').classList.add('hidden');

  PF.panels._selectedIndividualId = null;
  PF.network.clear();
  PF.map.clearAssembly();
  PF.map.clearProperties();

  /* Restore congregation members that showChurch hid — but only in views
     that show the individuals layer (church view intentionally keeps it empty). */
  const view = PF.panels._currentView;
  if (view === 'individual' || view === 'unit') {
    PF.map.renderIndividuals(PF.data.getIndividualsByDate(PF.timeline.currentDate));
  }

  if (PF.map._churchHighlight) {
    PF.map.instance.removeLayer(PF.map._churchHighlight);
    PF.map._churchHighlight = null;
  }

  /* Clear active states in browser */
  document.querySelectorAll('#browser-results .sr-item.active').forEach(el => el.classList.remove('active'));
};

/* ================================================================
   Internal helpers
   ================================================================ */

function _showEntity(title, html) {
  if (PF.mob) PF.mob.switchTab('story');   // auto-switch on mobile; no-op on desktop
  document.getElementById('story-title').textContent = title;
  document.getElementById('story-close').classList.remove('hidden');
  document.getElementById('story-default').classList.add('hidden');

  const entityEl = document.getElementById('story-entity');
  entityEl.classList.remove('hidden');
  const journeyCard = document.getElementById('journey-card');
  if (journeyCard) document.getElementById('story-content').append(journeyCard);
  entityEl.innerHTML = html;
  const stopSlot = document.getElementById('journey-stop-slot');
  if (stopSlot && journeyCard) stopSlot.append(journeyCard);

  /* Wire source refs */
  entityEl.querySelectorAll('.src-ref[data-src-id]').forEach(el => {
    el.addEventListener('click', () => PF.panels.showSource(el.dataset.srcId));
  });

  /* Scroll to top */
  document.getElementById('story-content').scrollTop = 0;
}

function _dataRow(label, value) {
  return `<div class="data-row">
    <span class="data-label">${label}</span>
    <span>${value}</span>
  </div>`;
}

function _srcCitation(src) {
  const viewLink = src.url && /^https?:\/\//i.test(src.url.trim())
    ? `<a href="${h(src.url.trim())}" target="_blank" rel="noopener noreferrer" class="src-view-link">View Source →</a>`
    : '';
  return `<div class="data-row">
    <button type="button" class="src-ref" data-src-id="${h(src.src_id)}">[${h(src.src_id)}] ${h(src.title || '')}</button>${viewLink ? `<br>${viewLink}` : ''}
  </div>`;
}

function _setActive(containerId, selector) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll('.active').forEach(el => el.classList.remove('active'));
  const target = container.querySelector(selector);
  if (target) target.classList.add('active');
}
