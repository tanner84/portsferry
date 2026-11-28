/**
 * data.js — Google Sheets data loader and client-side query engine
 * Ports Ferry Narrative GIS
 *
 * All 14 sheets are fetched on startup via the Sheets API v4 and stored
 * in PF.data.raw. All queries run against the in-memory cache.
 * Falls back to data/seed/*.json if SHEETS_ID is not yet configured.
 */

/* ================================================================
   CONFIGURATION — fill these in before connecting your spreadsheet
   ================================================================

   SHEETS_ID : The document ID from the Google Sheets URL.
               https://docs.google.com/spreadsheets/d/SHEETS_ID/edit

   API_KEY   : A Google Cloud API key restricted to:
               - Sheets API v4
               - HTTP referrers: your Netlify domain + localhost

   Both values must be set before live data will load.
   ================================================================ */
const SHEETS_CONFIG = {
  SHEETS_ID: 'via-netlify-function',  // actual ID lives in GOOGLE_SHEETS_ID env var; function reads it server-side
  API_KEY:   'YOUR_API_KEY_HERE',

  /* Sheet tab names — must match Google Sheets exactly (case-sensitive) */
  SHEET_NAMES: [
    'PLACES',
    'IND_LOCATIONS',
    'INDIVIDUALS',
    'CHURCHES',
    'PROPERTIES',
    'UNITS',
    'EVENTS',
    'SOURCES',
    'BATTLES',
    'UNIT_POSITIONS',
    'BATTLE_PARTICIPANTS',
    'IND_CHURCH',
    'IND_UNIT',
    'IND_PROPERTY',
    'IND_IND',
    'EVT_LINKS',
    'WEATHER',
  ],
};

/* ================================================================
   Global namespace
   ================================================================ */
window.PF = window.PF || {};

PF.data = {
  raw:        {},    // { SHEET_NAME: [rowObject, …] }
  loaded:     false,
  loading:    false,
  loadErrors: [],    // [{ sheet, error }]
};

/* ================================================================
   Internal utilities
   ================================================================ */

/**
 * Fetch one sheet from the Sheets API v4.
 * Returns an array of plain objects, using the first row as headers.
 */
async function _fetchSheet(sheetName) {
  const base  = 'https://sheets.googleapis.com/v4/spreadsheets';
  const range = encodeURIComponent(sheetName);
  const url   = `${base}/${SHEETS_CONFIG.SHEETS_ID}/values/${range}?key=${SHEETS_CONFIG.API_KEY}`;

  const resp = await fetch(url);
  if (!resp.ok) {
    throw new Error(`HTTP ${resp.status} fetching sheet "${sheetName}"`);
  }

  const json = await resp.json();
  const rows = json.values || [];
  if (rows.length < 2) return [];          // empty or header-only

  const headers = rows[0].map(h => String(h).trim());
  return rows.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = row[i] !== undefined ? String(row[i]).trim() : '';
    });
    return obj;
  });
}

/** Parse a pipe-delimited multi-value field into a trimmed array. */
function _parseList(val) {
  if (!val) return [];
  return String(val).split('|').map(s => s.trim()).filter(Boolean);
}

/** Source references accept historical comma and pipe separators. */
function _parseSourceIds(val) {
  const values = Array.isArray(val) ? val : [val];
  return [...new Set(values.flatMap(v => String(v || '').split(/[|,]/)).map(v => v.trim()).filter(Boolean))];
}

/** Parse a numeric coordinate; returns null if not a finite number. */
function _parseCoord(val) {
  const n = parseFloat(val);
  return isFinite(n) ? n : null;
}

/* ================================================================
   Loader — public entry point
   ================================================================ */

/**
 * PF.data.load()
 * Fetches all 14 sheets and stores results in PF.data.raw.
 * Uses seed data if SHEETS_ID is not yet configured.
 * Returns a Promise that resolves when loading is complete.
 */
PF.data.load = async function () {
  if (PF.data.loading || PF.data.loaded) return;
  PF.data.loading = true;

  /* On localhost, the Netlify Function is unavailable — use seed data.
     On Netlify (any hostname), route through the function proxy. */
  const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  const unconfigured = isLocal || !SHEETS_CONFIG.SHEETS_ID || SHEETS_CONFIG.SHEETS_ID === 'YOUR_SHEETS_ID_HERE';

  if (unconfigured) {
    console.info('[PF.data] Running locally — loading seed data from data/seed/.');
    await PF.data._loadSeedData();
  } else {
    await PF.data._loadSheets();
  }

  PF.data.loading = false;
  PF.data.loaded  = true;
  console.info('[PF.data] Data load complete.', {
    sheets: Object.keys(PF.data.raw).map(k => `${k}:${PF.data.raw[k].length}`),
    errors: PF.data.loadErrors,
  });
};

/** Fetch all sheets via the Netlify Function proxy. */
PF.data._loadSheets = async function () {
  await Promise.all(
    SHEETS_CONFIG.SHEET_NAMES.map(async name => {
      try {
        const resp = await fetch(`/.netlify/functions/sheets-public?sheet=${encodeURIComponent(name)}`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status} fetching sheet "${name}"`);
        const data = await resp.json();
        PF.data.raw[name] = data.rows || [];
        console.info(`[PF.data] ${name}: ${PF.data.raw[name].length} rows`);
      } catch (err) {
        console.error(`[PF.data] ${err.message}`);
        PF.data.loadErrors.push({ sheet: name, error: err.message });
        PF.data.raw[name] = [];
      }
    })
  );
};

/** Load seed JSON files from data/seed/ as fallback. */
PF.data._loadSeedData = async function () {
  const seedMap = {
    PLACES: 'data/seed/places.json',
    IND_LOCATIONS: 'data/seed/ind_locations.json',
    INDIVIDUALS:        'data/seed/individuals.json',
    CHURCHES:           'data/seed/churches.json',
    PROPERTIES:         'data/seed/properties.json',
    UNITS:              'data/seed/units.json',
    EVENTS:             'data/seed/events.json',
    SOURCES:            'data/seed/sources.json',
    BATTLES:            'data/seed/battles.json',
    UNIT_POSITIONS:     'data/seed/unit_positions.json',
    BATTLE_PARTICIPANTS:'data/seed/battle_participants.json',
    IND_CHURCH:         'data/seed/ind_church.json',
    IND_UNIT:           'data/seed/ind_unit.json',
    IND_PROPERTY:       'data/seed/ind_property.json',
    IND_IND:            'data/seed/ind_ind.json',
    EVT_LINKS:          'data/seed/evt_links.json',
    WEATHER:            'data/seed/weather.json',
  };

  await Promise.all(
    Object.entries(seedMap).map(async ([sheet, path]) => {
      try {
        const resp = await fetch(path);
        if (resp.ok) {
          PF.data.raw[sheet] = await resp.json();
        } else {
          PF.data.raw[sheet] = [];   // seed file not yet created — normal for stubs
        }
      } catch {
        PF.data.raw[sheet] = [];
      }
    })
  );
};

/* ================================================================
   Query API
   All functions are pure reads against PF.data.raw.
   ================================================================ */

/**
 * Individuals visible at a given date.
 * Visibility is controlled by optional date_from and date_to fields
 * (compared as years). Absence of a bound means open-ended.
 *
 * @param {Date|string} date
 * @returns {Array}
 */
PF.data.getIndividualsByDate = function (date) {
  const year = (date instanceof Date ? date : new Date(date)).getFullYear();
  return (PF.data.raw.INDIVIDUALS || []).filter(ind => {
    const from = ind.date_from ? parseInt(ind.date_from) : null;
    const to   = ind.date_to   ? parseInt(ind.date_to)   : null;
    if (from !== null && year < from) return false;
    if (to   !== null && year > to)   return false;
    return true;
  }).map(ind => {
    const records=(PF.data.raw.IND_LOCATIONS||[]).filter(r=>r.ind_id===ind.ind_id);
    if(!records.length)return ind;
    const observation=PF.movement.at(records,date);
    const place=observation && (PF.data.raw.PLACES||[]).find(p=>p.place_id===observation.place_id);
    return {...ind,lat:place?.lat||'',lng:place?.lng||'',location_observation:observation,location_place:place};
  });
};

/**
 * All individuals with parseable lat/lng coordinates.
 * @returns {Array}
 */
PF.data.getMappableIndividuals = function () {
  return (PF.data.raw.INDIVIDUALS || []).filter(
    ind => _parseCoord(ind.lat) !== null && _parseCoord(ind.lng) !== null
  );
};

/**
 * Church members for a given ch_id (via IND_CHURCH junction).
 * @param {string} ch_id
 * @returns {Array} INDIVIDUALS rows
 */
PF.data.getChurchMembers = function (ch_id) {
  const indIds = new Set(
    (PF.data.raw.IND_CHURCH || [])
      .filter(row => row.ch_id === ch_id)
      .map(row => row.ind_id)
  );
  return (PF.data.raw.INDIVIDUALS || []).filter(ind => indIds.has(ind.ind_id));
};

/**
 * All IND_IND edges involving an individual (either endpoint).
 * @param {string} ind_id
 * @returns {Array} IND_IND rows
 */
PF.data.getNetworkEdges = function (ind_id) {
  return (PF.data.raw.IND_IND || []).filter(
    row => row.ind_id_a === ind_id || row.ind_id_b === ind_id
  );
};

/**
 * Resolved network neighbors with relationship metadata.
 * @param {string} ind_id
 * @returns {Array} [{ individual, relationship, source_ids, edge }]
 */
PF.data.getNetworkNeighbors = function (ind_id) {
  return PF.data.getNetworkEdges(ind_id).reduce((acc, edge) => {
    const otherId = edge.ind_id_a === ind_id ? edge.ind_id_b : edge.ind_id_a;
    const other   = PF.data.getIndividualById(otherId);
    if (other) {
      acc.push({
        individual:   other,
        relationship: edge.relationship || '',
        source_ids:   _parseSourceIds(edge.source_ids),
        edge,
      });
    }
    return acc;
  }, []);
};

/** Categorize the recorded label only; ambiguous or mixed ties stay unclassified. */
PF.data.getRelationshipCategory = function (relationship) {
  const label = String(relationship || '').trim().toLowerCase();
  if (/^(military_opponent$|opposing (commanders|actors|action)\b)/.test(label)) return 'Opposing actors';
  if (/\b(possible|probable|reported|inferred|contested|unresolved)\b/.test(label)) return 'Other recorded connections';
  if (/\balso served\b/.test(label)) return 'Other recorded connections'; // mixed civic/service label
  if (/^(military$|company comrade$|commander[\/-]subordinate\b|co-commanders\b|colonel commanded\b|captain commanded\b|commanded in service\b|served under\b|first lieutenant served under captain\b|captain\/second lieutenant\b|commander\/adjutant\b|continental chain of command\b|nominal command\b)/.test(label)) return 'Military service';
  if (/^(intelligence (contact|relay)\b|coordination contact\b|supply contact\b|recruiting contact\b|operational\b|combined operations\b|british operational coordination\b|community (provisioner|scout)\/commander\b|commander\/community scout\b)/.test(label)) return 'Operational contacts';
  if (/^(spouse$|kin$|kinship\b|neighbor$|legal$|marriage\b|property (surety|adjacency)\b|property_adjacent$|pastor_congregant$|geographic adjacency\b|session co-elder\b|vestry co-member\b|father[\/-]son\b|father[\/-]daughter\b|mother[\/-](son|daughter)\b|siblings?\b|brothers\b|sisters\b|son.in.law\b|daughter.in.law\b|father.in.law\b|half.siblings\b|uncle[\/-]nephew\b|co.brothers.in.law\b|ministry (partnership|succession)\b|congregant.minister\b|congregation adversary\b|community property network\b|property.community\b|named heir\b|parents named together\b|husband and wife\b|husband\s*\/\s*wife\b|son\s*\/\s*father\b|baptism.*sponsor\b|apprenticeship\b|binding recorded\b|apprentice.*master\b|executor of\b|provincial congress delegates\b|patriot committee co-members\b|cumberland county delegates\b|1794 (georgetown district )?presentment co.signers\b)/.test(label)
    || /^friends?(?:[;,:—– -]|$)/.test(label)
    || /(?:^|[—–]\s*)(father|mother|baptism sponsor) of\b/.test(label)) return 'Social and community connections';
  return 'Other recorded connections';
};

/**
 * Events filtered by type string.
 * Pass null/undefined to return all events.
 * @param {string|null} type
 * @returns {Array}
 */
PF.data.getEventsByType = function (type) {
  if (!type) return PF.data.raw.EVENTS || [];
  return (PF.data.raw.EVENTS || []).filter(evt => evt.type === type);
};

/**
 * Events within an inclusive year range.
 * @param {number} startYear
 * @param {number} endYear
 * @returns {Array}
 */
PF.data.getEventsByDateRange = function (startYear, endYear) {
  return (PF.data.raw.EVENTS || []).filter(evt => {
    const y = parseInt(evt.date);
    return !isNaN(y) && y >= startYear && y <= endYear;
  });
};

/**
 * Sources by evidence zone (1 = primary archival through 4 = tertiary).
 * @param {number|string} zone
 * @returns {Array}
 */
PF.data.getSourcesByZone = function (zone) {
  return (PF.data.raw.SOURCES || []).filter(src => src.zone === String(zone));
};

/**
 * People explicitly linked to a unit, regardless of rank or display tier.
 * @param {string} unit_id
 * @returns {Array}
 */
PF.data.getUnitMembers = function (unit_id) {
  const indIds = new Set(
    (PF.data.raw.IND_UNIT || [])
      .filter(row => row.unit_id === unit_id)
      .map(row => row.ind_id)
  );
  return (PF.data.raw.INDIVIDUALS || []).filter(
    ind => indIds.has(ind.ind_id)
  );
};

/**
 * All churches with parseable lat/lng.
 * @returns {Array}
 */
PF.data.getMappableChurches = function () {
  return (PF.data.raw.CHURCHES || []).filter(
    ch => _parseCoord(ch.lat) !== null && _parseCoord(ch.lng) !== null
  );
};

/* ── Single-record lookups ───────────────────────────────────── */

PF.data.getIndividualById = function (ind_id) {
  return (PF.data.raw.INDIVIDUALS || []).find(r => r.ind_id === ind_id) || null;
};

PF.data.getChurchById = function (ch_id) {
  return (PF.data.raw.CHURCHES || []).find(r => r.ch_id === ch_id) || null;
};

PF.data.getSourceById = function (src_id) {
  return (PF.data.raw.SOURCES || []).find(r => r.src_id === src_id) || null;
};

PF.data.getUnitById = function (unit_id) {
  return (PF.data.raw.UNITS || []).find(r => r.unit_id === unit_id) || null;
};

PF.data.getBattleById = function (battle_id) {
  return (PF.data.raw.BATTLES || []).find(r => r.battle_id === battle_id) || null;
};

/** Missing or malformed battle coordinates never become a map destination. */
PF.data.getBattleCoordinates = function (battle) {
  const values = [battle.lat, battle.lng];
  if (values.some(value => value === null || value === undefined || String(value).trim() === '')) return null;
  const [lat, lng] = values.map(Number);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { lat, lng };
};

/** Resolve an event's battle without conflating same-day or unlocated events. */
PF.data.getBattleForEvent = function (event) {
  const battles = PF.data.raw.BATTLES || [];
  const explicit = (PF.data.raw.EVT_LINKS || []).filter(link =>
    link.evt_id === event.evt_id && String(link.linked_type || '').trim().toLowerCase() === 'battle');
  if (explicit.length) {
    const ids = new Set(explicit.map(link => link.linked_id));
    // A dangling or conflicting explicit link needs review, not a guessed replacement.
    return ids.size === 1 ? PF.data.getBattleById([...ids][0]) : null;
  }

  const normalizeName = value => String(value || '').trim().replace(/\s+/g, ' ').toLowerCase();
  const name = normalizeName(event.name);
  const date = String(event.date || '').trim();
  const exactNames = name ? battles.filter(battle => normalizeName(battle.name) === name &&
    (!date || !battle.date || String(battle.date).trim() === date)) : [];
  if (exactNames.length) return exactNames.length === 1 ? exactNames[0] : null;

  // A full date plus a nearby valid location can resolve a differently named record.
  const eventCoordinates = PF.data.getBattleCoordinates(event);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !eventCoordinates) return null;
  const nearby = battles.filter(battle => {
    if (String(battle.date || '').trim() !== date) return false;
    const coordinates = PF.data.getBattleCoordinates(battle);
    return coordinates && Math.abs(coordinates.lat - eventCoordinates.lat) < 0.01 &&
      Math.abs(coordinates.lng - eventCoordinates.lng) < 0.01;
  });
  return nearby.length === 1 ? nearby[0] : null;
};

/**
 * Resolve source_ids field on any entity row.
 * @param {Object} row — any entity with a source_ids field
 * @returns {Array} SOURCES rows
 */
PF.data.getSourcesForEntity = function (row) {
  if (!row || !row.source_ids) return [];
  return _parseSourceIds(row.source_ids)
    .map(id => PF.data.getSourceById(id))
    .filter(Boolean);
};

/**
 * Full-text search across individuals, churches, and events.
 * Minimum 2 characters. Returns up to 20/10/10 results per type.
 *
 * @param {string} query
 * @returns {{ individuals: Array, churches: Array, events: Array }}
 */
PF.data.search = function (query) {
  if (!query || query.length < 2) return { individuals: [], churches: [], events: [] };
  const q = query.toLowerCase();

  return {
    individuals: (PF.data.raw.INDIVIDUALS || [])
      .filter(r => (r.full_name || '').toLowerCase().includes(q))
      .slice(0, 20),
    churches: (PF.data.raw.CHURCHES || [])
      .filter(r => (r.name || '').toLowerCase().includes(q))
      .slice(0, 10),
    events: (PF.data.raw.EVENTS || [])
      .filter(r =>
        (r.name || '').toLowerCase().includes(q) ||
        (r.description || '').toLowerCase().includes(q)
      )
      .slice(0, 10),
  };
};

/* ================================================================
   Unit community origin query (used by Step 4 story panel)
   ================================================================ */

/**
 * Cross-reference a unit's membership against IND_CHURCH and IND_PROPERTY
 * to surface linked community records. An overlap alone does not establish
 * when people knew one another or how a unit recruited its members.
 *
 * @param {string} unit_id
 * @returns {{
 *   churches:      Array<{ church: Object, members: Array }>,
 *   properties:    Array<{ property: Object, members: Array }>,
 *   totalMembers:  number,   — all members linked in IND_UNIT
 *   linkedMembers: number,   — members with ≥1 community record
 * }}
 */
PF.data.getUnitCommunityOrigin = function (unit_id) {
  /* All ind_ids belonging to this unit */
  const memberLinks = (PF.data.raw.IND_UNIT || []).filter(l => l.unit_id === unit_id);
  const memberIds   = new Set(memberLinks.map(l => l.ind_id));

  /* Church overlap — ch_id → deduplicated INDIVIDUALS array */
  const churchMap = {};
  (PF.data.raw.IND_CHURCH || []).forEach(link => {
    if (!memberIds.has(link.ind_id)) return;
    const ind = PF.data.getIndividualById(link.ind_id);
    if (!ind) return;
    if (!churchMap[link.ch_id]) churchMap[link.ch_id] = { members: [], records: [] };
    churchMap[link.ch_id].records.push(link);
    if (!churchMap[link.ch_id].members.some(m => m.ind_id === ind.ind_id)) {
      churchMap[link.ch_id].members.push(ind);
    }
  });

  const churches = Object.entries(churchMap)
    .map(([ch_id, group]) => ({ church: PF.data.getChurchById(ch_id), ...group }))
    .filter(({ church }) => !!church)
    .sort((a, b) => b.members.length - a.members.length);

  /* Property overlap — prop_id → { property, members } */
  const propMap = {};
  (PF.data.raw.IND_PROPERTY || []).forEach(link => {
    if (!memberIds.has(link.ind_id)) return;
    const ind  = PF.data.getIndividualById(link.ind_id);
    const prop = (PF.data.raw.PROPERTIES || []).find(p => p.prop_id === link.prop_id);
    if (!ind || !prop) return;
    if (!propMap[link.prop_id]) propMap[link.prop_id] = { property: prop, members: [], records: [] };
    propMap[link.prop_id].records.push(link);
    if (!propMap[link.prop_id].members.some(m => m.ind_id === ind.ind_id)) {
      propMap[link.prop_id].members.push(ind);
    }
  });

  const properties = Object.values(propMap)
    .sort((a, b) => b.members.length - a.members.length);

  /* Count members with at least one community link */
  const linkedIds = new Set([
    ...churches.flatMap(({ members }) => members.map(m => m.ind_id)),
    ...properties.flatMap(({ members }) => members.map(m => m.ind_id)),
  ]);

  return {
    churches,
    properties,
    totalMembers:  memberIds.size,
    linkedMembers: linkedIds.size,
  };
};

/**
 * Unit-specific rank for an individual (from IND_UNIT, not INDIVIDUALS.rank).
 * Falls back to the individual's general rank field.
 *
 * @param {string} ind_id
 * @param {string} unit_id
 * @returns {string}
 */
PF.data.getIndUnitRank = function (ind_id, unit_id) {
  const link = (PF.data.raw.IND_UNIT || [])
    .find(l => l.ind_id === ind_id && l.unit_id === unit_id);
  return (link && link.rank) ? link.rank : '';
};

/* ================================================================
   Organizational context queries (used by Step 3 story panel)
   ================================================================ */

/**
 * All IND_UNIT memberships for an individual, sorted by date_from.
 * Most individuals have one; some will have multiple if they
 * changed units or served in multiple capacities.
 *
 * @param {string} ind_id
 * @returns {Array} IND_UNIT rows
 */
PF.data.getUnitMemberships = function (ind_id) {
  return (PF.data.raw.IND_UNIT || [])
    .filter(link => link.ind_id === ind_id)
    .sort((a, b) => (a.date_from || '0') < (b.date_from || '0') ? -1 : 1);
};

/**
 * Command chain for an individual: immediate unit → parent → grandparent → …
 * Returns an object with the primary membership and an ordered unit array
 * (index 0 = closest to the individual).
 *
 * @param {string} ind_id
 * @returns {{ membership: Object|null, chain: Array }}
 */
PF.data.getCommandChain = function (ind_id) {
  const memberships = PF.data.getUnitMemberships(ind_id);
  if (!memberships.length) return { membership: null, chain: [] };

  const membership = memberships[0];   // primary (earliest) unit
  const chain  = [];
  const visited = new Set();
  let currentId = membership.unit_id;

  while (currentId && !visited.has(currentId)) {
    visited.add(currentId);
    const unit = PF.data.getUnitById(currentId);
    if (!unit) break;
    chain.push(unit);
    currentId = unit.parent_unit || null;
    if (chain.length > 8) break;       // guard against malformed data
  }

  return { membership, chain };
};

/**
 * Lateral coordination edges for an individual.
 * These are IND_IND rows whose relationship type indicates cross-institutional
 * contact rather than kinship or command — the horizontal network layer.
 *
 * Relationship types treated as lateral:
 *   'intelligence contact', 'coordination contact', 'supply contact'
 *
 * @param {string} ind_id
 * @returns {Array} [{ individual, relationship, source_ids, edge }]
 */
PF.data.getLateralCoordination = function (ind_id) {
  const LATERAL = new Set([
    'intelligence contact',
    'coordination contact',
    'supply contact',
  ]);
  return PF.data.getNetworkNeighbors(ind_id).filter(
    ({ relationship }) => LATERAL.has((relationship || '').toLowerCase())
  );
};

/**
 * Properties linked to an individual via IND_PROPERTY.
 * Returns resolved property records with junction metadata.
 *
 * @param {string} ind_id
 * @returns {Array<{ property: Object, relationship: string, date_from: string, date_to: string, source_ids: Array }>}
 */
PF.data.getIndividualProperties = function (ind_id) {
  return (PF.data.raw.IND_PROPERTY || [])
    .filter(link => link.ind_id === ind_id)
    .reduce((acc, link) => {
      const property = (PF.data.raw.PROPERTIES || []).find(p => p.prop_id === link.prop_id);
      if (property) {
        acc.push({
          property,
          relationship: link.relationship || '',
          role: link.role || '',
          date_from:    link.date_from   || '',
          date_to:      link.date_to     || '',
          source_ids:   _parseSourceIds(link.source_ids),
        });
      }
      return acc;
    }, []);
};

/* ================================================================
   Battle query API
   ================================================================ */

/**
 * Phase objects for a battle, sorted by phase_index.
 * Groups UNIT_POSITIONS rows by phase_index so the battle module
 * can step through phases without knowing the data layout.
 *
 * @param {string} battle_id
 * @returns {Array<{ phaseIndex: number, phaseLabel: string, positions: Array }>}
 */
PF.data.getBattlePhases = function (battle_id) {
  const positions = (PF.data.raw.UNIT_POSITIONS || [])
    .filter(p => p.battle_id === battle_id);

  const phaseMap = {};
  positions.forEach(pos => {
    const idx = _battlePhaseIndex(pos);
    const key = idx === null ? 'unsequenced' : String(idx);
    if (!phaseMap[key]) {
      phaseMap[key] = {
        phaseIndex: idx,
        phaseLabels: [],
        positions:  [],
      };
    }
    const label = String(pos.phase_label || '').trim();
    if (label && !phaseMap[key].phaseLabels.includes(label)) phaseMap[key].phaseLabels.push(label);
    phaseMap[key].positions.push(pos);
  });

  return Object.values(phaseMap).map(phase => ({ ...phase,
    phaseLabel: phase.phaseIndex === null ? 'Positions — sequence not recorded'
      : phase.phaseLabels.length > 1 ? 'Conflicting recorded labels'
        : phase.phaseLabels[0] || 'Label not recorded',
  })).sort((a, b) => (a.phaseIndex ?? Infinity) - (b.phaseIndex ?? Infinity));
};

function _battlePhaseIndex(position) {
  const index = Number(position.phase_index);
  return Number.isInteger(index) && index > 0 ? index : null;
}

/** Detect sequencing gaps without altering or choosing between source rows. */
PF.data.getBattleSequenceStatus = function (battle_id) {
  const phases = PF.data.getBattlePhases(battle_id);
  let missingMetadata = false, duplicateUnitPhases = false, conflictingLabels = false;
  phases.forEach(phase => {
    const unitIds = new Set();
    if (phase.phaseLabels.length > 1) conflictingLabels = true;
    phase.positions.forEach(position => {
      if (_battlePhaseIndex(position) === null || !String(position.phase_label || '').trim()) missingMetadata = true;
      if (position.unit_id && unitIds.has(position.unit_id)) duplicateUnitPhases = true;
      unitIds.add(position.unit_id);
    });
  });
  return { missingMetadata, duplicateUnitPhases, conflictingLabels,
    canAnimate: phases.length > 0 && !missingMetadata && !duplicateUnitPhases && !conflictingLabels };
};

/**
 * Battle participants enriched with individual records.
 * Returns BATTLE_PARTICIPANTS rows joined to INDIVIDUALS for display
 * in the battle phase story panel.
 *
 * @param {string} battle_id
 * @param {string} [unit_id] — if provided, filter to one unit
 * @returns {Array<{ bp, individual }>}
 */
PF.data.getBattleParticipants = function (battle_id, unit_id) {
  return (PF.data.raw.BATTLE_PARTICIPANTS || [])
    .filter(bp => bp.battle_id === battle_id && (!unit_id || bp.unit_id === unit_id))
    .map(bp => ({ bp, individual: PF.data.getIndividualById(bp.ind_id) }))
    .filter(({ individual }) => !!individual);
};

/**
 * Battle/campaign associations recorded for one person. Rows may describe
 * recruitment, intelligence or command as well as battlefield participation.
 */
PF.data.getIndividualBattleAssociations = function (ind_id) {
  if (!ind_id || !PF.data.getIndividualById(ind_id)) return [];
  const associations = (PF.data.raw.BATTLE_PARTICIPANTS || [])
    .filter(bp => bp.ind_id === ind_id)
    .map(bp => ({ bp, battle: (PF.data.raw.BATTLES || []).find(b => b.battle_id === bp.battle_id) }))
    .filter(({ battle }) => !!battle);
  const representedBattles = new Set(associations.map(({ battle }) => battle.battle_id));
  (PF.data.raw.BATTLES || []).forEach(battle => {
    if (representedBattles.has(battle.battle_id)) return;
    const commandFields = [['american_commander', 'American'], ['british_commander', 'British']]
      .filter(([field]) => battle[field] === ind_id);
    if (!commandFields.length) return;
    associations.push({ battle, bp: {
      battle_id: battle.battle_id,
      ind_id,
      role: commandFields.map(([, side]) => `Recorded ${side} commander`).join('; '),
      association_basis: `Battle record’s ${commandFields.map(([, side]) => side).join(' and ')} commander field${commandFields.length > 1 ? 's' : ''}`,
      source_ids: battle.source_ids || '',
    } });
  });
  return associations.sort((a, b) => (a.battle.date || '').localeCompare(b.battle.date || ''));
};

/**
 * Cross-reference battle/campaign associations against congregation records.
 * Keep the dated, sourced relationship rows alongside unique people; a join
 * does not prove prewar membership or presence at a particular battle phase.
 *
 * @param {string} battle_id
 * @param {string} [unit_id] — if provided, filter to one unit's participants
 * @returns {{ churches: Array<{ church, members }>, participants: Array }}
 */
PF.data.getBattleCommunityOrigin = function (battle_id, unit_id) {
  const participants = (PF.data.raw.BATTLE_PARTICIPANTS || [])
    .filter(bp => bp.battle_id === battle_id && (!unit_id || bp.unit_id === unit_id));
  const indIds = new Set(participants.map(bp => bp.ind_id));

  if (indIds.size === 0) return { churches: [], participants: [], linkedMembers: 0 };

  /* Church overlap */
  const churchMap = {};
  (PF.data.raw.IND_CHURCH || []).forEach(link => {
    if (!indIds.has(link.ind_id)) return;
    const ind = PF.data.getIndividualById(link.ind_id);
    if (!ind) return;
    if (!churchMap[link.ch_id]) churchMap[link.ch_id] = { members: [], records: [] };
    churchMap[link.ch_id].records.push(link);
    if (!churchMap[link.ch_id].members.some(m => m.ind_id === ind.ind_id)) {
      churchMap[link.ch_id].members.push(ind);
    }
  });

  const churches = Object.entries(churchMap)
    .map(([ch_id, group]) => ({ church: PF.data.getChurchById(ch_id), ...group }))
    .filter(({ church }) => !!church)
    .sort((a, b) => b.members.length - a.members.length);

  const linkedIds = new Set(churches.flatMap(({ members }) => members.map(m => m.ind_id)));
  const battle = (PF.data.raw.BATTLES || []).find(b => b.battle_id === battle_id);
  return { churches, participants, linkedMembers: linkedIds.size, battleDate: battle ? battle.date : '' };
};

/** Treat import status separately from an assessed reconstruction confidence. */
PF.data.getBattleConfidence = function (battle) {
  const value = String(battle.reconstruction_confidence || '').trim();
  const known = /^(high|medium|low|inferred)$/i.test(value);
  return { label: known ? value + ' confidence' : 'Confidence not assessed',
    className: known ? value.toLowerCase() : 'unknown' };
};

/* Inclusive bounds avoid treating a year-only date as January 1. */
function _recordDateBounds(value) {
  const match = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(String(value || '').trim());
  if (!match) return null;
  const year = Number(match[1]), month = Number(match[2] || 1), day = Number(match[3] || 1);
  const start = new Date(Date.UTC(year, month - 1, day));
  if (start.getUTCFullYear() !== year || start.getUTCMonth() !== month - 1 || start.getUTCDate() !== day) return null;
  const end = match[3] ? start : new Date(Date.UTC(year, match[2] ? month : 12, 0));
  return { min: start.getTime(), max: end.getTime() };
}

PF.data.getRecordTiming = function (record, referenceDate) {
  const reference = _recordDateBounds(referenceDate);
  const start = _recordDateBounds(record.date_from), end = _recordDateBounds(record.date_to);
  if (!reference || (!start && !end) || (start && end && start.min > end.max)) return 'Timing relative to battle unresolved';
  if (end && end.max < reference.min) return 'Recorded end precedes battle';
  if (start && start.min > reference.max) return 'Recorded start follows battle';
  if (start && start.max < reference.min) return 'Recorded start precedes battle';
  return 'Timing relative to battle unresolved';
};

/* Expose parse helpers for use in other modules */
PF.data._parseCoord = _parseCoord;
PF.data._parseList  = _parseList;
