/* Run: node routecontrole.js */
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'story.js'),'utf8')+';globalThis.s=SCENES;globalThis.h=HANDOFF;globalThis.a=APPROACHES',c);
let union=new Set(), totals=[];
for(const root of ['a-intro','b-intro','c-intro','d-intro']){
 const seen=new Set(), paths=[];
 function walk(id,ids=[],clues=[],choices=0,roles=new Set()){
  if(id==='finish'){paths.push({ids,clues,choices,roles:[...roles]});return;}
  assert(!ids.includes(id),'Cycle '+id);const s=c.s[id];assert(s,'Unknown scene '+id);
  seen.add(id);assert(s.id===id);assert(s.options.length===1||s.options.length===2);assert(s.image.startsWith('../test-v'));assert(!s.image.includes('/../test-'));
  if(s.body.includes('{handoff}'))assert(clues.some(k=>c.h[id]?.[k]),'Missing earlier clue '+id);
  for(const h of s.hotspots||[])assert(s.options[h.option],id+' hotspot');
  for(const o of s.options)walk(o.to,[...ids,id],o.clue?[...clues,o.clue.id]:clues,choices+Number(s.options.length===2),new Set([...roles,s.role]));
 }
 walk(root);for(const id of seen){assert(!union.has(id),'Shared scene '+id);union.add(id);}
 assert.equal(paths.length,32);assert.equal(seen.size,43);
 for(const p of paths){assert.equal(p.ids.length,24);assert.equal(p.clues.length,3);assert.equal(new Set(p.clues).size,3);assert.equal(p.choices,5);assert.equal(p.roles.length,2);}
 assert.equal(new Set(paths.map(p=>p.ids.join('|'))).size,32);
 const split=paths[0].ids.indexOf(root[0]+'-keuze-4');
 assert(split>0);const left=paths.filter(p=>p.ids[split+1].endsWith('4-1-onderzoek')),right=paths.filter(p=>p.ids[split+1].endsWith('4-2-onderzoek'));
 assert.equal(left.length,16);assert.equal(right.length,16);
 const l=new Set(left.flatMap(p=>p.ids.slice(split+1))),r=new Set(right.flatMap(p=>p.ids.slice(split+1)));
 for(const id of l)assert(!r.has(id),'Later routes reconverge: '+id);
 assert.equal(new Set(paths.map(p=>p.roles[1])).size,2,'Second person must depend on choice');
 for(const p of paths)assert(p.ids.some(id=>c.s[id].source),'Path lacks source card: '+root);
 assert(left.every(p=>!p.clues.at(-1).includes('ander'))); 

 totals.push({root,scenes:seen.size,variants:paths.length,steps:24,choices:5,clues:3,clueVariants:new Set(paths.flatMap(p=>p.clues)).size});
}
assert.equal(union.size,Object.keys(c.s).length);
console.table(totals);console.log('PASS: 172 bereikbare scènes, 128 unieke routes, acht blijvend onderscheidende personagevervolgen; alle eindes en aanwijzingen geldig.');

const starts=new Set();for(const [id,a] of Object.entries(c.a)){assert(a.image.startsWith('../test-v'));for(const o of a.choices){if(o.approach)assert(c.a[o.approach]);else starts.add(o.role);}}assert.deepEqual([...starts].sort(),[0,1,2,3]);console.log('PASS: alle vier perspectieven bereikbaar vanuit drie bestemmingen en een terugblik.');
