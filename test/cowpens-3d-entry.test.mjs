import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url);const read=p=>fs.readFileSync(new URL(p,root),'utf8');
test('3D entry is exact Cowpens ID only; legacy campaign and battle state stay intact',()=>{
 const PF={data:{getSourcesForEntity:()=>[]}};const ctx=vm.createContext({window:{PF},PF,console});
 vm.runInContext(read('js/panels.js'),ctx);
 assert.match(ctx._buildBattleRecord({battle_id:'bat_002',name:'Battle of Cowpens'}),/href="\/battle\/cowpens\//);
 assert.doesNotMatch(ctx._buildBattleRecord({battle_id:'bat_999',name:'Battle of Cowpens'}),/\/battle\/cowpens\//);
 assert.doesNotMatch(ctx._buildBattleRecord({battle_id:'bat_002'},false),/\/battle\/cowpens\//);
 assert.match(read('js/panels.js'),/PF.battle.enter\(battle\)/);
});
test('3D route uses fingerprinted bundle and campaign return; no private staging payload',()=>{
 const html=read('battle/cowpens/index.html');const name=html.match(/scene-v29-[0-9a-f]+\.js/)[0];const js=read('battle/cowpens/'+name);
 assert.equal(name,'scene-v29-'+createHash('sha256').update(js).digest('hex').slice(0,12)+'.js');
 assert.match(html,/href="\/" class="campaign-return"/);assert.match(js,/const endpoint='\/\.netlify\/functions\/sheets-public\?sheet='/);
 assert.match(js,/Check this person’s public registry record/);assert.match(js,/exact public registry ID and matching full name/);
 assert.doesNotMatch(js,/https:\/\/drive\.google\.com|PF-A\d{3}|\/workspace\/scratch|PRIVATE STUDY|schema-migration-proposal\.md/);
 const listing=fs.readdirSync(new URL('battle/cowpens/',root),{recursive:true});
 assert.ok(!listing.some(n=>/manifest\.json$/.test(n)&&!['control-manifest.json'].includes(n)));
 assert.ok(!listing.some(n=>/\.mjs$|\.pdf$|\.zip$|fixture|schema-migration/.test(n)));
});
