import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../'+path, import.meta.url), 'utf8');

test('selected person, date, chip, visible network endpoints and church selection', () => {
  const fixture = "\nconst checks=[];const check=(name,value)=>checks.push([name,!!value]);\nconst noop=()=>{};const classList={add:noop,remove:noop,toggle:noop};\nconst elements=new Map();const relationshipStatuses=['c','t','u','x'].map(id=>({dataset:{relationshipMapStatus:id},textContent:''}));\nconst document={getElementById(id){if(!elements.has(id)) elements.set(id,{textContent:'',classList,querySelectorAll:()=>[],querySelector:()=>null,append:noop,appendChild:noop,addEventListener:noop});return elements.get(id)},createElement:()=>({appendChild:noop,addEventListener:noop,setAttribute:noop,classList}),querySelectorAll:selector=>selector==='[data-relationship-map-status]'?relationshipStatuses:[]};\nconst group=()=>({items:new Set(),clearLayers(){this.items.clear()},addLayer(m){this.items.add(m);return this},hasLayer(m){return this.items.has(m)},removeLayer(m){this.items.delete(m)}});\nconst L={marker:(point,opts)=>({point,opts,bindTooltip(){return this},bindPopup(){return this},on(){return this},getLatLng(){return {lat:point[0],lng:point[1]}}}),divIcon:o=>o,polyline:(point,opts)=>({point,opts,bindTooltip(){return this},on(){return this}})};\nconst window={PF:{}};const PF=window.PF;\n";
  const assertions = "\nPF.map.layers={individuals:group(),network:group(),routes:group(),properties:group(),assembly:group(),churches:group()};PF.map.instance={hasLayer:m=>PF.map.layers.individuals.hasLayer(m),removeLayer:noop};\nPF.map.focusOn=noop;PF.map.highlightChurch=()=>{PF.map._churchHighlight={}};\nPF.timeline={currentDate:new Date('1781-01-01T12:00:00')};\nPF.panels._currentView='individual';\nconst F={ind_id:'f',full_name:'Frances',affiliation:'Unknown',tier:'Network',date_from:'1777',date_to:'1811',lat:'33.88',lng:'-79.40'};\nconst T={ind_id:'t',full_name:'Thomas',affiliation:'Unknown',tier:'Network',date_from:'1760',date_to:'1777',lat:'33.88',lng:'-79.40'};\nconst C={ind_id:'c',full_name:'Companion',affiliation:'Unknown',tier:'Company',date_from:'1770',date_to:'1811',lat:'33.9',lng:'-79.41'};\nconst U={...C,ind_id:'u',tier:'Network'};const X={...U,ind_id:'x',lat:'',lng:''};const V={...U,ind_id:'v'};const P={...C,ind_id:'p',affiliation:'Patriot Militia'};\nPF.data.raw={INDIVIDUALS:[F,T,C,U,X,V,P],IND_LOCATIONS:[],IND_IND:[],IND_CHURCH:[]};\nPF.data.getNetworkNeighbors=id=>id==='f'?[{individual:C,relationship:'kin'},{individual:T,relationship:'kin'},{individual:U,relationship:'kin'},{individual:X,relationship:'kin'}]:[{individual:C,relationship:'kin'}];\nconst render=()=>PF.map.renderIndividuals(PF.data.getIndividualsByDate(PF.timeline.currentDate));\nconst has=id=>PF.map._individualMarkers.has(id);\nPF.panels._selectedIndividualId='f';render();\ncheck('selected + related Network pins; no bulk clutter',has('f')&&has('u')&&!has('v')&&!has('t')&&!has('x'));\ncheck('selected marker sits above property reference',PF.map._individualMarkers.get('f').opts.zIndexOffset===300);\ncheck('two positive edges; no unlocated or out-of-year lines',PF.map.layers.network.items.size===2);\ncheck('explicit reason for absent out-of-year relationship',relationshipStatuses[1].textContent.includes('outside recorded timeline span'));\ncheck('explicit reason for unlocated relationship',relationshipStatuses[3].textContent.includes('no mappable location'));\ncheck('positive line identified as mapped',relationshipStatuses[0].textContent.includes('Mapped relationship'));\nconst profileHtml=_buildRecordedConnections([{individual:T,relationship:'kin',edge:{notes:'Historical evidence retained'}},{individual:X,relationship:'kin',edge:{notes:'Unlocated evidence retained'}}]);\ncheck('unmapped sourced relationships stay in profile',profileHtml.includes('Thomas')&&profileHtml.includes('Historical evidence retained')&&profileHtml.includes('Unlocated evidence retained')&&profileHtml.includes('data-relationship-map-status'));\nPF.map.renderProperties([{property:{prop_id:'ferry',name:'Ferry',lat:'33.88',lng:'-79.40'}}]);\nconst gold=[...PF.map.layers.routes.items][0];\ncheck('coincident ferry point retains actual coords and distinct ring',gold.opts.icon.className.includes('pf-property-preview-marker')&&gold.opts.zIndexOffset===200&&JSON.stringify(gold.point)==='[33.88,-79.4]');\ncheck('edge uses visible coordinates',JSON.stringify([...PF.map.layers.network.items][0].point)===JSON.stringify([[33.88,-79.4],[33.9,-79.41]]));\nPF.panels._activeChips=new Set(['patriot']);render();\ncheck('chips authoritative across rerender',!has('f')&&!has('c')&&has('p')&&PF.map.layers.network.items.size===0);\nPF.panels._activeChips=new Set(['unknown']);render();check('Unknown chip restores Frances and eligible neighbors',has('f')&&has('c')&&has('u')&&!has('p'));\nPF.panels._selectedIndividualId='t';PF.timeline.currentDate=new Date('1775-01-01T12:00:00');render();\ncheck('Thomas baseline 1775',has('t')&&PF.map.layers.network.items.size===1);\nPF.timeline.currentDate=new Date('1783-01-01T12:00:00');render();\ncheck('Thomas outside time has no pin or phantom edge',!has('t')&&PF.map.layers.network.items.size===0);\ncheck('out-of-range status states dates',document.getElementById('individual-map-status').textContent.includes('recorded timeline span 1760–1777'));\nPF.timeline.currentDate=new Date('1775-01-01T12:00:00');render();\ncheck('Thomas active year restores person and edge',has('t')&&PF.map.layers.network.items.size===1);\nPF.panels.showChurch({ch_id:'church',name:'Williamsburg Presbyterian Church',lat:'33.6',lng:'-79.8'});\ncheck('church selection clears previous person and fan',PF.panels._selectedIndividualId===null&&!has('t')&&PF.map.layers.network.items.size===0&&!!PF.map._churchHighlight);\nPF.timeline.currentDate=new Date('1776-01-01T12:00:00');render();\ncheck('timeline scrub cannot revive old church fan',PF.map.layers.network.items.size===0&&!has('t'));\nPF.panels._selectedIndividualId='t';render();\ncheck('reselect Thomas restores eligible fan',has('t')&&PF.map.layers.network.items.size===1);\nPF.panels.setView('church');PF.panels.setView('unit');PF.panels.setView('individual');\ncheck('rapid view changes clear selection and fan',PF.panels._selectedIndividualId===null&&!has('t')&&!has('f')&&PF.map.layers.network.items.size===0);\nPF.panels.setView('unit');check('unit tier policy unchanged',!has('t')&&!has('f'));\nreturn checks;\n";
  const source = ['js/data.js','js/map.js','js/panels.js','js/network.js'].map(read).join('\n');
  const results = new Function(fixture+source+assertions)();
  for (const [label, pass] of results) assert.ok(pass, label);
});
test('battle phase switches to modern base and restores previous choice', () => {
  const source = read('js/battle.js');
  const section = source.slice(source.indexOf('PF.battle.enter = function'),source.indexOf('/* ================================================================\n   Phase navigation'));
  const before = "\nconst checks=[];const check=(n,v)=>checks.push([n,!!v]);\nconst noop=()=>{};const classList={add:noop,remove:noop};const document={getElementById:()=>({classList})};\nconst PF={battle:{_active:false}, timeline:{pause:noop}, map:{_activeBase:'mouzon',setBaseLayer(b){this._activeBase=b},instance:{setView(point,zoom){this.point=point;this.zoom=zoom}},layers:{individuals:{clearLayers:noop},assembly:{clearLayers:noop}},renderIndividuals:noop,renderChurches:noop},data:{getBattlePhases:id=>id==='none'?[]:[{positions:[]}],getBattleCoordinates:b=>b.coords,getIndividualsByDate:()=>[],getMappableChurches:()=>[]},network:{clear:noop},panels:{showBattlePhase:noop,resetStory:noop}};\nconst L={layerGroup:()=>({addTo(){return this},clearLayers:noop})};const console={warn:noop,info:noop};const setTimeout=()=>0,clearTimeout=noop;const _renderPhase=noop,_updateBar=noop,_showWeatherPopup=noop,_dismissWeatherPopup=noop;\n";
  const after = "\nconst cow={battle_id:'cowpens',coords:{lat:35.1307,lng:-81.8096}};\nPF.battle.enter(cow);check('Mouzon switches to OSM at entry',PF.map._activeBase==='osm');\ncheck('anchor unchanged at zoom14',JSON.stringify(PF.map.instance.point)==='[35.1307,-81.8096]'&&PF.map.instance.zoom===14);\nPF.battle.exit();check('Mouzon restored',PF.map._activeBase==='mouzon');\nPF.map._activeBase='osm';PF.battle.enter(cow);PF.battle.exit();check('OSM restored if previously OSM',PF.map._activeBase==='osm');\nPF.map._activeBase='mouzon';PF.battle.enter(cow);PF.battle.enter({battle_id:'second',coords:{lat:36,lng:-80}});check('switch battle remains modern',PF.map._activeBase==='osm');PF.battle.exit();check('switch battle restores original base',PF.map._activeBase==='mouzon');\nPF.battle.enter({battle_id:'none',coords:{lat:36,lng:-80}});check('no phase does not alter base',PF.map._activeBase==='mouzon');return checks;\n";
  const results = new Function(before+section+after)();
  for (const [label, pass] of results) assert.ok(pass, label);
});

test('battle browse red Xs survive actual timeline year/day scrubbing without moving the map', () => {
  const fixture = `
const noop=()=>{};
const document={getElementById:()=>({classList:{add:noop,remove:noop},addEventListener:noop,textContent:''}),querySelectorAll:()=>[]};
const group=()=>({items:new Set(),clearLayers(){this.items.clear()},addLayer(m){this.items.add(m);return this},addTo(){return this}});
const layer=()=>({addTo(){return this},on:noop});
const instance={createPane:()=>({style:{}}),fitBounds(){throw Error('timeline may not refit')}};
const L={tileLayer:layer,map:()=>instance,layerGroup:group,control:{zoom:layer,layers:layer},divIcon:o=>o,
  marker:(point,opts)=>({point,opts,addTo(g){g.addLayer(this);return this},bindTooltip(){return this},on(){return this}})};
const window={PF:{}};const PF=window.PF;
`;
  const assertions = `
PF.mouzon={createLayer:layer};
PF.data={loaded:true,raw:{BATTLES:[
  {battle_id:'a',name:'1775 battle',date:'1775-11-19',lat:'34.1',lng:'-82.0'},
  {battle_id:'b',name:'1776 battle',date:'1776-02-27',lat:'34.8',lng:'-78.1'},
  {battle_id:'u',name:'Unknown location',date:'1776',lat:'',lng:''}
]}, getIndividualsByDate:()=>[],getMappableChurches:()=>[],
 getBattleCoordinates:b=>b.lat && b.lng ? {lat:Number(b.lat),lng:Number(b.lng)} : null};
PF.movement={iso:d=>d.toISOString().slice(0,10)};
PF.battle={_active:false};PF.panels._currentView='battle';PF.panels.onDateChange=noop;
PF.map.init();
PF.map.renderChurches=noop;
PF.map.renderIndividuals=()=>PF.map.layers.individuals.clearLayers();
const titles=()=>[...PF.map.layers.individuals.items].map(m=>m.opts.title);
PF.panels._renderBattleMarkers();
const initial=titles();
PF.timeline.setYear(1776);
const afterYear=titles();
PF.timeline.resolution='day';PF.timeline.setDate(new Date(1776,4,1));
const afterDay=titles();
const date=PF.timeline.currentDate.toISOString().slice(0,10);
PF.battle._active=true;PF.timeline.setYear(1777);
const duringBattle=titles();
PF.battle._active=false;PF.panels._currentView='church';PF.timeline.setYear(1778);
return {initial,afterYear,afterDay,date,duringBattle,church:titles()};
`;
  const r=new Function(fixture+['js/map.js','js/panels.js','js/timeline.js'].map(read).join('\n')+assertions)();
  assert.deepEqual(r.initial,['1775 battle','1776 battle']);
  assert.deepEqual(r.afterYear,r.initial);
  assert.deepEqual(r.afterDay,r.initial);
  assert.equal(r.date,'1776-05-01');
  assert.deepEqual(r.duringBattle,[]);
  assert.deepEqual(r.church,[]);
});

test('day May 1 1776 → Cowpens phase → BACK restores red Xs, ordinary browse state, and prior base', () => {
  const fixture = `
const noop=()=>{};
const elements=new Map();
const document={getElementById(id){
  if(!elements.has(id)) elements.set(id,{events:{},hidden:false,classList:{add(c){if(c==='hidden')elements.get(id).hidden=true},remove(c){if(c==='hidden')elements.get(id).hidden=false}},addEventListener(e,f){this.events[e]=f}});
  return elements.get(id);
}};
const group=()=>({items:[],clearLayers(){this.items=[]},addLayer(m){this.items.push(m);return this},addTo(){return this}});
const L={layerGroup:group,divIcon:o=>o,marker:(point,opts)=>({point,opts,addTo(g){g.addLayer(this);return this},bindTooltip(){return this},on(){return this}})};
const date=new Date(1776,4,1), cow={battle_id:'cowpens',name:'Battle of Cowpens',date:'1781-01-17',lat:'35.13',lng:'-81.81'};
const battles=[cow,{battle_id:'other',name:'Another battle',lat:'34.1',lng:'-82.0'},{battle_id:'unlocated',name:'Unlocated',lat:'',lng:''}];
let ordinaryRestores=0,fits=0,storyResets=0,phaseStories=0,postAnimation;
const window={PF:{}};const PF=window.PF;
const setTimeout=()=>0, clearTimeout=noop;
`;
  const assertions = `
PF.timeline={currentDate:date,resolution:'day',pause:noop};
PF.map={_activeBase:'mouzon',setBaseLayer(b){this._activeBase=b},instance:{setView:noop,fitBounds(){fits++;}},
 layers:{individuals:group(),assembly:group()},
 renderIndividuals(){ordinaryRestores++;this.layers.individuals.addLayer({opts:{title:'colored community pin'}});},
 renderChurches:noop,focusOn:noop};
PF.data={raw:{BATTLES:battles},getBattlePhases:()=>[{positions:[{unit_id:'phase unit'}]},{positions:[{unit_id:'phase unit moved'}]}],
 getBattleCoordinates:b=>b.lat&&b.lng?{lat:Number(b.lat),lng:Number(b.lng)}:null,
 _parseCoord:v=>v===''?null:Number(v), getIndividualsByDate:()=>[],getMappableChurches:()=>[],getBattleSequenceStatus:()=>({canAnimate:true})};
PF.network={clear:noop};PF.panels._currentView='battle';PF.panels.resetStory=()=>{storyResets++};PF.panels.showBattlePhase=()=>{phaseStories++};
_renderPhase=phase=>{PF.battle._layer.clearLayers();phase.positions.forEach(p=>PF.battle._layer.addLayer({opts:{title:p.unit_id}}))};
_updateBar=noop;_showWeatherPopup=noop;_dismissWeatherPopup=noop;
_animateTransition=(from,to,done)=>{postAnimation=done};
PF.battle.init();PF.panels._renderBattleMarkers();
const titles=()=>PF.map.layers.individuals.items.map(m=>m.opts.title);
const before=titles();
PF.battle.enter(cow);
const during={redXs:titles(),phasePins:PF.battle._layer.items.length,base:PF.map._activeBase,hidden:elements.get('timeline-bar').hidden};
PF.battle.setPhase(1,true);
document.getElementById('bb-back-btn').events.click();
const after={redXs:titles(),phasePins:PF.battle._layer.items.length,base:PF.map._activeBase,date:PF.timeline.currentDate.toISOString().slice(0,10),resolution:PF.timeline.resolution,hidden:elements.get('timeline-bar').hidden,ordinaryRestores,fits,storyResets,phaseStories};
postAnimation();
const storiesAfterCallback=phaseStories;
PF.panels._currentView='individual';PF.battle.enter(cow);document.getElementById('bb-back-btn').events.click();
return {before,during,after,storiesAfterCallback,ordinaryRestores,normalTitles:titles()};
`;
  const r=new Function(fixture + read('js/panels.js')+'\n'+read('js/battle.js')+assertions)();
  assert.deepEqual(r.before,['Battle of Cowpens','Another battle']);
  assert.deepEqual(r.during,{redXs:[],phasePins:1,base:'osm',hidden:true});
  assert.deepEqual(r.after,{redXs:r.before,phasePins:0,base:'mouzon',date:'1776-05-01',resolution:'day',hidden:false,ordinaryRestores:0,fits:1,storyResets:1,phaseStories:1});
  assert.equal(r.storiesAfterCallback,1);
  assert.equal(r.ordinaryRestores,1);
  assert.deepEqual(r.normalTitles,['colored community pin']);
});
