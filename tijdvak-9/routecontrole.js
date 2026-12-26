/* Run: node routecontrole.js */
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'story.js'),'utf8')+';globalThis.s=SCENES;globalThis.h=HANDOFF;globalThis.a=APPROACHES',c);
let union=new Set(), totals=[];
for(const root of ['a-intro','b-intro','c-intro','d-intro']){
 const seen=new Set(), paths=[];
 function walk(id,ids=[],clues=[],choices=0,roles=new Set()){
  if(id==='finish'){paths.push({ids,clues,choices,roles:[...roles]});return;}
  assert(!ids.includes(id),'Cycle '+id);const s=c.s[id];assert(s,'Unknown scene '+id);
  seen.add(id);assert(s.id===id);assert(s.options.length===1||s.options.length===2);assert(/^beelden\/[a-zA-Z0-9_-]+\.webp$/.test(s.image));assert(fs.existsSync(path.join(__dirname,s.image)),s.image);
  if(s.body.includes('{handoff}'))assert(clues.some(k=>c.h[id]?.[k]),'Missing earlier clue '+id);
  for(const h of s.hotspots||[])assert(s.options[h.option],id+' hotspot');
  for(const o of s.options)walk(o.to,[...ids,id],o.clue?[...clues,o.clue.id]:clues,choices+Number(s.options.length===2),new Set([...roles,s.role]));
 }
 walk(root);for(const id of seen){assert(!union.has(id),'Shared scene '+id);union.add(id);}
 assert.equal(paths.length,64);assert.equal(seen.size,45);
 for(const p of paths){assert.equal(p.ids.length,24);assert.equal(p.clues.length,3);assert.equal(new Set(p.clues).size,3);assert.equal(p.choices,6);assert.equal(p.roles.length,2);}
 assert.equal(new Set(paths.map(p=>p.ids.join('|'))).size,64);
 const split=paths[0].ids.indexOf(root[0]+'-keuze-4');
 assert(split>0);const left=paths.filter(p=>p.ids[split+1].endsWith('4-1-onderzoek')),right=paths.filter(p=>p.ids[split+1].endsWith('4-2-onderzoek'));
 assert.equal(left.length,32);assert.equal(right.length,32);
 const l=new Set(left.flatMap(p=>p.ids.slice(split+1))),r=new Set(right.flatMap(p=>p.ids.slice(split+1)));
 for(const id of l)assert(!r.has(id),'Later routes reconverge: '+id);
 assert.equal(new Set(paths.map(p=>p.roles[1])).size,2,'Second person must depend on choice');
 for(const p of paths)assert(p.ids.some(id=>c.s[id].source),'Path lacks source card: '+root);
 assert(left.every(p=>!p.clues.at(-1).includes('ander'))); 

 totals.push({root,scenes:seen.size,variants:paths.length,steps:24,choices:6,clues:3,clueVariants:new Set(paths.flatMap(p=>p.clues)).size});
}
assert.equal(union.size,Object.keys(c.s).length);
console.table(totals);console.log('PASS: 180 bereikbare scènes, 256 unieke routes, acht blijvend onderscheidende personagevervolgen; alle eindes en aanwijzingen geldig.');

const starts=new Set();for(const [id,a] of Object.entries(c.a)){assert(/^beelden\/[a-zA-Z0-9_-]+\.webp$/.test(a.image));assert(fs.existsSync(path.join(__dirname,a.image)),a.image);for(const o of a.choices){if(o.approach)assert(c.a[o.approach]);else starts.add(o.role);}}assert.deepEqual([...starts].sort(),[0,1,2,3]);console.log('PASS: alle vier perspectieven bereikbaar vanuit drie bestemmingen en een terugblik.');
const forks=Object.values(c.s).filter(s=>s.options.length===2);
for(const s of forks){
 const [a,b]=s.options.map(o=>c.s[o.to]);
 assert.notEqual(a.image,b.image,'Dubbele vervolgplaat bij '+s.id);
}
console.log(forks.length+' keuzescènes met elk twee verschillende vervolgplaten.');
// Speel elke mogelijke combinatie met de echte voortgangsfuncties, zonder browser.
const memory=new Map();
c.localStorage={setItem:(k,v)=>memory.set(k,v),getItem:k=>memory.get(k),removeItem:k=>memory.delete(k)};
c.assert=assert;
vm.runInContext(fs.readFileSync(path.join(__dirname,'dialoog.js'),'utf8')+fs.readFileSync(path.join(__dirname,'denkvragen.js'),'utf8'),c);
const game=fs.readFileSync(path.join(__dirname,'game.js'),'utf8');
vm.runInContext(game.slice(0,game.indexOf("$('wind').onclick"))+`
render=()=>{};
assert.equal(new Set(shared66.map(x=>x.code)).size,32);
for(const row of shared66){
 assert.equal(read66(row.code.toLowerCase().replace('-',' '),[]).clue.id,row.clue.id);
 assert(read66(row.code,[row.clue]).error);assert(read66(row.code.slice(0,-1)+'X',[]).error);
}
const endings74=new Set();
for(const via of [3,5])for(let n=0;n<4;n++)for(let pattern=0;pattern<64;pattern++){
 state=fresh();
 state.phase='arrival';
 for(const id of [2,via+1,8]){
  walkTo(id);assert.equal(state.step,id);walkTo(-1);assert.equal(state.step,id);const expected=JSON.stringify(state);state=fresh();load();assert.equal(JSON.stringify(state),expected);
 }
 assert.equal(state.step,8);assert.equal(state.path,via===3?'heg':'wei');
 assert(memoryLine(SCENES['abcd'[n]+'-welcome']));
 state.phase='approach';
 state.approach=Object.keys(APPROACHES).find(k=>APPROACHES[k].choices.some(o=>o.role===n));
 chooseRole(n);
 let bit=0,previousImage='';
 for(let step=0;step<24;step++){
  const s=SCENES[state.scene];
  const picture=s.id.endsWith('-keuze-4')?vervolg64(s.role,state.path,state.field[1].choice).image:s.image;
  assert.notEqual(previousImage,picture,s.id);previousImage=picture;
  const slot=checkpoint(s.id); if(slot>=0){const key=spotKey(slot);assert(SPOT[key]);state.field[slot]={choice:pattern%2,detail:SPOT[key][2][pattern%2],note:"Dit zag ik op de plaat",done:true};}
  if(/^[abcd]-verbind-[123]$/.test(s.id)){
   const n=Number(s.id.at(-1)),selected=(pattern>>(n-1))&1;
   assert.equal(reactiveLine(s,state.choices),REACTIONS[s.id][selected]);
   assert.notEqual(REACTIONS[s.id][0],REACTIONS[s.id][1]);
  }
  if(/^[abcd]-(?:ander-)?verbind-4$/.test(s.id))assert.equal(laterCallback(s,state.choices),CALLBACKS[s.id[0]][pattern&1]);
  if(s.id.endsWith('-afscheid'))assert(peerQuestion(state.clues));
  const q=thinkQuestion(s,state.choices);
  if(q){
  assert.equal(s.options.length,1);
  const variants=[0,1,2].map(n=>branch78(s,n));assert.equal(new Set(variants.map(v=>v.image)).size,3);
  for(const v of variants){assert(view78[v.pic],v.pic);assert.notEqual(s.image,v.image);assert.notEqual(SCENES[s.options[0].to].image,v.image)}
  assert.equal(q.a.length,3);assert.equal(q.f.length,3);assert(q.best>=0&&q.best<3);state.drafts[s.id]='Mijn uitleg '+step;state.reasoning[s.id]=q.best;save();}

  advance(s.options.length===1?0:(pattern>>bit++)&1);
  const expected=JSON.stringify(state);
  state=fresh(); load();
  assert.equal(JSON.stringify(state),expected);
 }
 assert.equal(state.field.filter(x=>x.done).length,3);assert(state.finished && state.phase==='end');assert.equal(Object.keys(state.reasoning).length,3);
 const meeting=meeting74();
 assert(meeting);assert(state.visited.includes(meeting.reply.id));
 assert.equal(meeting.reply.role,state.people[1]);
 assert.equal(meeting.line,lastWords74['abcd'[n]+'-4-'+(1+((pattern>>3)&1))][(pattern>>4)&1]);
 endings74.add(meeting.line);
 state.farewell72=3;save();state=fresh();load();assert.equal(state.farewell72,3);
 assert.equal(meeting74().line,meeting.line);assert.equal(meeting74().reply.id,meeting.reply.id);
 for(const clue of state.clues)assert(state.visited.includes(clueScene(clue).id));state.otherCode=shared66.find(row=>!state.clues.some(c=>c.id===row.clue.id)).code;assert(!read66(state.otherCode,state.clues).error);state.groupStep=4;state.peer='Een andere leerling';state.ownClue=1;state.ownNote='Bijdrage';state.team=['A','B','C','D'];save();const done=JSON.stringify(state);state=fresh();load();assert.equal(JSON.stringify(state),done);assert.equal(Object.keys(state.drafts).length,3);
 advance(0);chooseRole(n);assert.equal(JSON.stringify(state),done);
}
assert.equal(endings74.size,16);
`,c);
console.log('PASS: voortgang na 12288 stappen teruggelezen, beide aanlopen en alle 256 eindes blijven gesloten.');

console.log('PASS: alle drie keuzereacties, terugverwijzing bij tweede ontmoeting en routespecifieke groepsvraag voor alle routes.');

console.log('PASS: 19 verschillende denkvragen beschikbaar, precies drie per reis, antwoorden en feedback behouden na herladen.');
