import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function environment() {
  const PF = { map: { affiliationClass: () => 'unknown', focusOn() {} } };
  const nodes = new Map();
  const document = { querySelectorAll: () => [], getElementById(id) {
    if (!nodes.has(id)) nodes.set(id, { innerHTML: '', textContent: '', classList: { remove() {}, add() {} } });
    return nodes.get(id);
  } };
  const ctx = vm.createContext({ PF, window: { PF }, console, document });
  vm.runInContext(readFileSync(new URL('../js/data.js', import.meta.url), 'utf8'), ctx);
  vm.runInContext(readFileSync(new URL('../js/panels.js', import.meta.url), 'utf8'), ctx);
  ctx._showEntity = (title, html) => { ctx.rendered = { title, html }; };
  return { PF, ctx, nodes };
}

test('explicit service and operational ties are separated from social ties; uncertain ties stay unclassified', () => {
  const { PF } = environment();
  for (const [relationship, category] of [
    ['spouse', 'Social and community connections'],
    ['Property adjacency', 'Social and community connections'],
    ['property_adjacent', 'Social and community connections'],
    ['Lewis Mouzon — father of Henry Mouzon (born 1771)', 'Social and community connections'],
    ['Siblings — sons of Allan and Flora MacDonald', 'Social and community connections'],
    ['Company comrade', 'Military service'],
    ['Commander/subordinate — Captain and private', 'Military service'],
    ['Commanded in service — Captain and private', 'Military service'],
    ['Served under — Lieutenant in British Legion', 'Military service'],
    ['Served under Marion — Blue Savannah participant', 'Military service'],
    ['Friends; pension and audited-account witness', 'Social and community connections'],
    ['Intelligence contact', 'Operational contacts'],
    ['Operational co-presence', 'Operational contacts'],
    ['military_opponent', 'Opposing actors'],
    ['Opposing commanders — alleged action', 'Opposing actors'],
    ['Loyalist network — inferred command tier', 'Other recorded connections'],
    ['Reported joint political service (identity unresolved)', 'Other recorded connections'],
    ['Served under — probable service relationship', 'Other recorded connections'],
    ['Friends; also served together', 'Other recorded connections'],
    ['Commander/community member', 'Other recorded connections'],
    ["Provincial Congress delegates 1775 — also served together in Port's company", 'Other recorded connections'],
    ['', 'Other recorded connections'],
  ]) assert.equal(PF.data.getRelationshipCategory(relationship), category, relationship);
});

test('relationship lists retain every connection, evidence and qualifications safely', () => {
  const { PF, ctx } = environment();
  PF.data.raw = { SOURCES: [{ src_id: 's1', title: 'Record <one>' }, { src_id: 's2', title: 'Record two' }],
    INDIVIDUALS: [{ ind_id: 'a' }, { ind_id: 'b', full_name: 'Name <b>' }],
    IND_IND: [{ ind_id_a: 'a', ind_id_b: 'b', relationship: 'military', source_ids: 's1,s2|s1', notes: 'Qualification <only>' }] };
  const neighbors = PF.data.getNetworkNeighbors('a');
  assert.deepEqual(Array.from(neighbors[0].source_ids), ['s1', 's2']);
  ctx.neighbors = Array.from({ length: 16 }, () => neighbors[0]);
  const html = vm.runInContext('_buildRecordedConnections(neighbors)', ctx);
  assert.match(html, /Military service — 16/);
  assert.match(html, /Show 8 more connections/);
  assert.equal((html.match(/data-ind-id="b"/g) || []).length, 16);
  assert.match(html, /Qualification &lt;only&gt;/);
  assert.match(html, /Record &lt;one&gt;/);
  assert.doesNotMatch(html, /Social network|Name <b>/);
});

test('battle associations remain visible without unit positions and link back from a person', () => {
  const { PF, ctx } = environment();
  const battle = { battle_id: 'b1', name: 'Campaign action', date: '1781-03-20', source_ids: 's1' };
  PF.data.raw = { BATTLES: [battle], UNIT_POSITIONS: [], INDIVIDUALS: [{ ind_id: 'p1', full_name: 'An intelligence contact' }],
    BATTLE_PARTICIPANTS: [{ bp_id: 'bp1', battle_id: 'b1', ind_id: 'p1', unit_id: '', role: 'Intelligence operative; not a combatant', source_ids: 's1' }],
    SOURCES: [{ src_id: 's1', title: 'Campaign letter' }] };
  PF.battle = { enter: () => false };
  PF.map.focusOn = () => { throw new Error('An unlocated battle must not move the map'); };
  PF.panels.showBattle(battle);
  assert.match(ctx.rendered.html, /No unit positions are mapped/);
  assert.match(ctx.rendered.html, /Battle and campaign associations/);
  assert.match(ctx.rendered.html, /Intelligence operative; not a combatant/);
  assert.match(ctx.rendered.html, /Campaign letter/);
  assert.match(ctx.rendered.html, /data-ind-id="p1"/);
  const html = vm.runInContext('_buildIndividualBattleAssociations("p1")', ctx);
  assert.match(html, /data-battle-association="b1"/);
  assert.match(html, /1781-03-20/);
  assert.match(html, /not a combatant/);
});

test('unlocated battles remain in the battle list and never produce malformed map markers', () => {
  const { PF, ctx, nodes } = environment();
  const unlocated = [{ battle_id: 'blue', name: 'Blue Savannah', lat: '', lng: '' },
    { battle_id: 'unknown', name: 'Unknown location', lat: null, lng: undefined },
    { battle_id: 'malformed', lat: '33invalid', lng: '-79' }, { battle_id: 'invalid', lat: 91, lng: -79 }];
  PF.data.raw = { BATTLES: unlocated };
  nodes.set('battle-list', { innerHTML: '', querySelectorAll: () => [] });
  PF.panels._renderBattleList();
  assert.match(nodes.get('battle-list').innerHTML, /data-battle-id="blue"/);
  assert.match(nodes.get('battle-list').innerHTML, /Blue Savannah/);
  ctx.L = new Proxy({}, { get() { throw new Error('Unlocated battles must not create map markers'); } });
  PF.panels._renderBattleMarkers();
  for (const row of unlocated) assert.equal(PF.data.getBattleCoordinates(row), null);
  assert.equal(PF.data.getBattleCoordinates({ lat: '33.80', lng: '-79.30' }).lat, 33.8);
});

test('event matching prioritizes explicit links and rejects date-only, missing-location and ambiguous matches', () => {
  const { PF } = environment();
  const b1 = { battle_id: 'b1', name: 'First action', date: '1781-03-20', lat: '', lng: '' };
  const b2 = { battle_id: 'b2', name: 'Second action', date: '1781-03-20', lat: '33.80', lng: '-79.30' };
  PF.data.raw = { BATTLES: [b1, b2], EVT_LINKS: [{ evt_id: 'e1', linked_type: 'Battle', linked_id: 'b1' }] };
  assert.equal(PF.data.getBattleForEvent({ evt_id: 'e1', name: 'Second action', date: b2.date, lat: b2.lat, lng: b2.lng }), b1);
  assert.equal(PF.data.getBattleForEvent({ evt_id: 'e2', name: 'Different action', date: b1.date, lat: '', lng: '' }), null);
  assert.equal(PF.data.getBattleForEvent({ evt_id: 'e2', name: '', date: '', lat: null, lng: null }), null);
  assert.equal(PF.data.getBattleForEvent({ evt_id: 'e2', name: ' FIRST  ACTION ', date: b1.date }), b1);
  assert.equal(PF.data.getBattleForEvent({ evt_id: 'e2', name: 'Different action', date: b2.date, lat: b2.lat, lng: b2.lng }), b2);
  PF.data.raw.BATTLES.push({ ...b2, battle_id: 'b3' });
  assert.equal(PF.data.getBattleForEvent({ evt_id: 'e2', name: b2.name, date: b2.date, lat: b2.lat, lng: b2.lng }), null);
  assert.equal(PF.data.getBattleForEvent({ evt_id: 'e2', name: 'Different action', date: b2.date, lat: b2.lat, lng: b2.lng }), null);
  PF.data.raw.EVT_LINKS.push({ evt_id: 'e1', linked_type: 'Battle', linked_id: 'b2' });
  assert.equal(PF.data.getBattleForEvent({ evt_id: 'e1', name: b1.name, date: b1.date }), null);
  PF.data.raw.EVT_LINKS = [{ evt_id: 'e1', linked_type: 'Battle', linked_id: 'missing' }];
  assert.equal(PF.data.getBattleForEvent({ evt_id: 'e1', name: b1.name, date: b1.date }), null);
});

test('community overlap counts people once and preserves dated, undated and later church records', () => {
  const { PF, ctx } = environment();
  PF.data.raw = {
    BATTLES: [{ battle_id: 'b1', date: '1776-02-27' }],
    INDIVIDUALS: [{ ind_id: 'p1', full_name: 'One person' }],
    BATTLE_PARTICIPANTS: [{ battle_id: 'b1', unit_id: 'u1', ind_id: 'p1' }, { battle_id: 'b1', unit_id: 'u1', ind_id: 'p1' }],
    CHURCHES: [{ ch_id: 'c1', name: 'First church' }, { ch_id: 'c2', name: 'Second church' }],
    IND_CHURCH: [
      { ind_id: 'p1', ch_id: 'c1', role: 'Elder', date_from: '1774', date_to: '1776', source_ids: 's1' },
      { ind_id: 'p1', ch_id: 'c1', role: 'Trustee', date_from: '', date_to: '', source_ids: 's1' },
      { ind_id: 'p1', ch_id: 'c2', role: 'Witness', date_from: '1780', source_ids: 's1' },
    ],
    SOURCES: [{ src_id: 's1', title: 'Church register' }],
  };
  ctx.origin = PF.data.getBattleCommunityOrigin('b1', 'u1');
  assert.equal(ctx.origin.linkedMembers, 1);
  assert.equal(ctx.origin.churches[0].members.length, 1);
  assert.equal(ctx.origin.churches[0].records.length, 2);
  const html = vm.runInContext('_buildBattleCommunityOrigin(origin)', ctx);
  assert.match(html, /<strong>1 person<\/strong>/);
  assert.match(html, /Elder · 1774–1776/);
  assert.match(html, /Dates not recorded/);
  assert.match(html, /Recorded start follows battle/);
  assert.match(html, /Church register/);
  assert.doesNotMatch(html, /pre-war|officers|men on the bridge/);
});

test('year-only and incomplete dates never establish prewar or same-day membership', () => {
  const { PF } = environment();
  assert.equal(PF.data.getRecordTiming({ date_from: '1776' }, '1776-02-27'), 'Timing relative to battle unresolved');
  assert.equal(PF.data.getRecordTiming({ date_from: '1775', date_to: '1776' }, '1776-02-27'), 'Recorded start precedes battle');
  assert.equal(PF.data.getRecordTiming({ date_from: '1775', date_to: '1775' }, '1776-02-27'), 'Recorded end precedes battle');
  assert.equal(PF.data.getRecordTiming({ date_from: '1776-03' }, '1776-02-27'), 'Recorded start follows battle');
  assert.equal(PF.data.getRecordTiming({ date_from: '1776-02-30' }, '1776-02-27'), 'Timing relative to battle unresolved');
  assert.equal(PF.data.getRecordTiming({ date_from: '1780', date_to: '1774' }, '1776-02-27'), 'Timing relative to battle unresolved');
  assert.equal(PF.data.getRecordTiming({}, '1776-02-27'), 'Timing relative to battle unresolved');
});

test('unit community records do not turn undated overlap into a recruiting coalition', () => {
  const { PF, ctx } = environment();
  PF.data.raw = { INDIVIDUALS: [{ ind_id: 'p1', full_name: 'Private One' }],
    IND_UNIT: [{ ind_id: 'p1', unit_id: 'u1', rank: 'Private' }, { ind_id: 'p1', unit_id: 'u1', rank: 'Private', date_from: '1781-01-17' }],
    CHURCHES: [{ ch_id: 'c1', name: 'Church' }],
    IND_CHURCH: [{ ind_id: 'p1', ch_id: 'c1', role: 'Baptism witness' }],
    PROPERTIES: [{ prop_id: 'pr1', name: 'Property' }],
    IND_PROPERTY: [{ ind_id: 'p1', prop_id: 'pr1', relationship: 'Named in plat', date_from: '1813' }], SOURCES: [] };
  ctx.origin = PF.data.getUnitCommunityOrigin('u1');
  assert.equal(ctx.origin.linkedMembers, 1);
  assert.equal(ctx.origin.properties[0].records[0].date_from, '1813');
  const html = vm.runInContext('_buildCommunityOrigin({unit_id:"u1"}, origin)', ctx);
  assert.match(html, /1 of 1/);
  assert.match(html, /Baptism witness/);
  assert.match(html, /Named in plat · From 1813/);
  assert.doesNotMatch(html, /pre-war|officers|broader community coalition|drew its core/);
  PF.panels.showUnit({ unit_id: 'u1', name: 'Unit One' });
  assert.match(ctx.rendered.html, /People with recorded service — 1/);
  assert.match(ctx.rendered.html, /Private/);
  assert.doesNotMatch(ctx.rendered.html, /Officers on record/);
});

test('person battle associations include explicit command fields without duplicating participant records', () => {
  const { PF, ctx } = environment();
  PF.data.raw = {
    INDIVIDUALS: [{ ind_id: 'p1', full_name: 'Recorded commander' }, { ind_id: 'p2', full_name: 'Another commander' }],
    BATTLES: [
      { battle_id: 'b1', name: 'First action', date: '1780-01-01', american_commander: 'p1', source_ids: 's1' },
      { battle_id: 'b2', name: 'Second action', date: '1781-01-01', british_commander: 'p1', source_ids: 's1' },
      { battle_id: 'b3', name: 'Unresolved command', american_commander: 'missing' },
      { battle_id: 'b4', name: 'Unnamed command', american_commander: '', british_commander: '' },
    ],
    BATTLE_PARTICIPANTS: [{ battle_id: 'b1', ind_id: 'p1', role: 'Existing command association', source_ids: 's1' },
      { battle_id: 'absent', ind_id: 'p1', role: 'Unresolved battle' }],
    SOURCES: [{ src_id: 's1', title: 'Command evidence' }],
  };
  const associations = PF.data.getIndividualBattleAssociations('p1');
  assert.equal(associations.length, 2);
  assert.equal(associations[0].bp.role, 'Existing command association');
  assert.equal(associations[1].bp.role, 'Recorded British commander');
  assert.equal(associations[1].bp.source_ids, 's1');
  assert.equal(associations[1].bp.association_basis, 'Battle record’s British commander field');
  assert.equal(PF.data.getIndividualBattleAssociations('missing').length, 0);
  assert.equal(PF.data.getIndividualBattleAssociations('').length, 0);
  assert.equal(PF.data.getIndividualBattleAssociations('p2').length, 0);
  const html = vm.runInContext('_buildIndividualBattleAssociations("p1")', ctx);
  assert.match(html, /Recorded British commander/);
  assert.match(html, /Basis: Battle record’s British commander field/);
  assert.match(html, /Command evidence/);
  assert.equal((html.match(/data-battle-association="b1"/g) || []).length, 1);
});

test('Cowpens phase uses its own sources and import attribution, including associations without phase positions', () => {
  const { PF, ctx } = environment();
  const battle = { battle_id: 'cowpens', name: 'Cowpens', reconstruction_confidence: 'Imported', imported_from: 'Babits 1998', source_ids: 'babits' };
  PF.battle = { _phases: [{}] };
  PF.data.raw = { BATTLES: [battle], UNITS: [{ unit_id: 'u1', name: 'Unit' }],
    INDIVIDUALS: [{ ind_id: 'p1', full_name: 'Associated officer' }],
    BATTLE_PARTICIPANTS: [{ battle_id: 'cowpens', ind_id: 'p1', unit_id: 'unmapped', role: 'Command association', source_ids: 'babits' }],
    SOURCES: [{ src_id: 'babits', title: 'A Devil of a Whipping' }], IND_CHURCH: [], WEATHER: [] };
  ctx._enterBattlePanel = () => {};
  ctx._renderBattleRoster = () => {};
  PF.panels.showBattlePhase(battle, { phaseIndex: 1, phaseLabel: 'Deployment', positions: [{ unit_id: 'u1', confidence: 'Imported', coord_confidence: 'Medium' }] });
  assert.match(ctx.rendered.html, /Confidence not assessed/);
  assert.match(ctx.rendered.html, /Babits 1998/);
  assert.match(ctx.rendered.html, /A Devil of a Whipping/);
  assert.match(ctx.rendered.html, /Associated officer/);
  assert.match(ctx.rendered.html, /Imported position record · Coordinate confidence: Medium/);
  assert.doesNotMatch(ctx.rendered.html, /Moore's|Rankin|Imported confidence|Position confidence: Imported/);
  assert.doesNotMatch(vm.runInContext('_buildPositionConfidence({confidence:"Imported"})', ctx), /Coordinate confidence/);
});

test('unsequenced and conflicting imported positions remain intact with animation disabled', () => {
  const { PF, ctx } = environment();
  const positions = [
    { pos_id: 'p1', battle_id: 'b1', unit_id: 'u1', phase_index: '1', phase_label: 'Deployment' },
    { pos_id: 'p2', battle_id: 'b1', unit_id: 'u1', phase_index: '3', phase_label: 'Main action' },
    { pos_id: 'p3', battle_id: 'b1', unit_id: 'u1', phase_index: '3', phase_label: 'Counterattack' },
    { pos_id: 'p4', battle_id: 'b1', unit_id: 'u2', phase_index: '', phase_label: '' },
  ];
  PF.data.raw = { UNIT_POSITIONS: positions };
  const phases = PF.data.getBattlePhases('b1');
  assert.deepEqual(Array.from(phases, phase => phase.phaseIndex), [1, 3, null]);
  assert.equal(phases[1].positions.length, 2);
  assert.equal(phases[1].phaseLabel, 'Conflicting recorded labels');
  assert.equal(phases[2].phaseLabel, 'Positions — sequence not recorded');
  assert.deepEqual(Array.from(phases.flatMap(phase => phase.positions), p => p.pos_id), ['p1', 'p2', 'p3', 'p4']);
  const status = PF.data.getBattleSequenceStatus('b1');
  assert.equal(status.canAnimate, false);
  assert.equal(status.missingMetadata, true);
  assert.equal(status.duplicateUnitPhases, true);
  assert.equal(status.conflictingLabels, true);
  vm.runInContext(readFileSync(new URL('../js/battle.js', import.meta.url), 'utf8'), ctx);
  PF.battle._active = true; PF.battle._battle = { battle_id: 'b1' }; PF.battle._phases = phases;
  let rendered, animated = false;
  ctx._updateBar = () => {};
  ctx._renderPhase = phase => { rendered = phase; };
  ctx._animateTransition = () => { animated = true; };
  PF.panels.showBattlePhase = () => {};
  PF.battle.setPhase(1, true);
  assert.equal(rendered, phases[1]);
  assert.equal(animated, false);
  // A fully specified sequence still supports movement interpolation.
  PF.data.raw.UNIT_POSITIONS = positions.slice(0, 2);
  PF.battle.setPhase(0, true);
  assert.equal(animated, true);
});

test('unphased battle panels disclose missing sequence instead of claiming Phase 1', () => {
  const { PF, ctx } = environment();
  const battle = { battle_id: 'b1', name: 'Unphased action' };
  PF.data.raw = { UNIT_POSITIONS: [{ battle_id: 'b1', unit_id: 'u1', action: 'Recorded action' }] };
  const [phase] = PF.data.getBattlePhases('b1');
  PF.battle = { _phases: [phase] };
  ctx._enterBattlePanel = () => {};
  ctx._renderBattleRoster = () => {};
  PF.panels.showBattlePhase(battle, phase);
  assert.match(ctx.rendered.html, /Movement animation unavailable/);
  assert.match(ctx.rendered.html, /Positions — sequence not recorded/);
  assert.match(ctx.rendered.html, /Recorded action/);
  assert.doesNotMatch(ctx.rendered.html, /Phase 1|Phase null/);
});

test('same-day unit observations do not imply a one-day enlistment', () => {
  const { PF, ctx } = environment();
  PF.map.affiliationColor = () => '#888';
  PF.data.raw = { UNITS: [{ unit_id: 'u1', name: 'Unit One' }],
    IND_UNIT: [{ ind_id: 'p1', unit_id: 'u1', date_from: '1781-01-17', date_to: '1781-01-17' },
      { ind_id: 'p1', unit_id: 'u1', date_from: '1775', date_to: '1776' }] };
  const html = vm.runInContext('_buildOrgContext({ind_id:"p1"}, [])', ctx);
  assert.match(html, /Recorded 1781-01-17/);
  assert.match(html, /1775–1776/);
  assert.doesNotMatch(html, /1781-01-17–1781-01-17/);
});

test('source tray opens valid links without relabeling legacy source zones as regions', () => {
  const { PF, nodes } = environment();
  PF.data.raw = { SOURCES: [{ src_id: 's1', title: 'Source', type: 'Secondary', zone: '1', digitized: 'No', url: ' https://example.org/?q="quoted" ' }] };
  PF.panels.showSource('s1');
  let html = nodes.get('source-tray-body').innerHTML;
  assert.match(html, /href="https:\/\/example.org\/\?q=&quot;quoted&quot;"/);
  assert.match(html, /Open source link/);
  assert.doesNotMatch(html, /Zone|Region:/);
  PF.data.raw.SOURCES[0].url = 'javascript:alert(1)';
  PF.data.raw.SOURCES[0].region = 'Pee Dee';
  PF.panels.showSource('s1');
  html = nodes.get('source-tray-body').innerHTML;
  assert.doesNotMatch(html, /href=|javascript:/);
  assert.match(html, /Region: Pee Dee/);
});
