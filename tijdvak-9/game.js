/* V80: filmische proloog; anonieme activiteit in de beginplaat; hoofdpersonen pas bij de ontmoeting. */
'use strict';
const $=id=>document.getElementById(id);
const KEY='tijdvak9-mesch-1';
const roots=['a-intro','b-intro','c-intro','d-intro'];
const opening='beelden/vogelvlucht.webp', street='beelden/dorpsstraat.webp';
const LIVING_PLATES=new Set([street,'beelden/school-eerste-contact.webp','beelden/cafe-bevrijding.webp','beelden/cafe-opruimen.webp','beelden/dorpshart.webp','beelden/dorpsrand.webp','beelden/opmars-straat.webp','beelden/overnachting.webp','beelden/cafe-ingang.webp','beelden/meester-ontmoeting.webp','beelden/cafe-bezetting.webp','beelden/cafe-gewoon.webp','beelden/cafe-verzorging.webp','beelden/cafe-bedden.webp','beelden/cafe-ruimte-herstel.webp','beelden/schoolwoning-avond.webp']);
const SOURCE='https://bel-memorial.org/documents/De_bevrijding_van_Eijsden-Margraten_in_september_1944.pdf';
let state=fresh();
let storageOK=true, reading=false, plateSeq=0, focusPlate=false, inModal=false, previousFocus=null, soundContext;
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function fresh(){return {field:[],drafts:{},team:[],version:2,step:0,path:null,sound:false,phase:'film',approach:null,start:null,scene:null,visited:[],choices:[],clues:[],people:[],finished:false,groupNote:'',reasoning:{},ownClue:null,ownNote:''}}
function validate(s){
 if(!s||!s.reasoning||typeof s.reasoning!=='object'||Array.isArray(s.reasoning)||typeof s.ownNote!=='string'||s.ownNote.length>600||!(s.ownClue===null||Number.isInteger(s.ownClue)&&s.ownClue>=0&&s.ownClue<3)||!Number.isInteger(s.step)||s.step<0||s.step>8||![null,'heg','wei'].includes(s.path))return false;
 if(s.phase==='arrival'&&((s.step<=2&&s.path!==null)||([3,4].includes(s.step)&&s.path!=='heg')||([5,6].includes(s.step)&&s.path!=='wei')||(s.step>=7&&!s.path)))return false;
 if(!s||s.version!==2||!['film','arrival','approach','scene','end'].includes(s.phase)||!Array.isArray(s.visited)||!Array.isArray(s.choices)||!Array.isArray(s.clues)||!Array.isArray(s.people))return false;
 if(['film','arrival','approach'].includes(s.phase))return s.start===null&&s.scene===null&&!s.visited.length&&!s.choices.length&&!s.clues.length&&!s.people.length&&!s.finished&&(s.phase==='approach'?Object.hasOwn(APPROACHES,s.approach):s.approach===null);
 if(s.approach!==null)return false;
 if(!Number.isInteger(s.start)||!roots[s.start]||s.visited[0]!==roots[s.start])return false;
 let id=roots[s.start],clues=[],people=[],visited=[];
 for(const choice of s.choices){
  const scene=SCENES[id]; if(!scene||choice.scene!==id||!Number.isInteger(choice.option)||!scene.options[choice.option])return false;
  visited.push(id);if(!people.includes(scene.role))people.push(scene.role);
  const item=scene.options[choice.option];if(item.clue)clues.push(item.clue);id=item.to;
 }
 if(id!=='finish'){if(!SCENES[id])return false;visited.push(id);if(!people.includes(SCENES[id].role))people.push(SCENES[id].role)}
 for(const [sid,answer] of Object.entries(s.reasoning)){if(!visited.includes(sid)||!thinkQuestion(SCENES[sid],s.choices)||!Number.isInteger(answer)||answer<0||answer>2)return false;}
 if(JSON.stringify(visited)!==JSON.stringify(s.visited)||JSON.stringify(people)!==JSON.stringify(s.people)||JSON.stringify(clues)!==JSON.stringify(s.clues))return false;
 return id==='finish'?s.finished===true&&s.phase==='end'&&s.scene===null:s.finished===false&&s.phase==='scene'&&s.scene===id;
}
function load(){
 try{localStorage.setItem(KEY+'-check','1');localStorage.removeItem(KEY+'-check');const raw=localStorage.getItem(KEY);if(raw){const saved=JSON.parse(raw);if(validate(saved)){state=saved;return}}}catch{storageOK=false}
}
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true}catch{storageOK=false}
}
const plateCache=new Map();
function preparePlate(url){
 if(plateCache.has(url))return plateCache.get(url);
 const promise=new Promise((resolve,reject)=>{
  const img=new Image();
  img.onload=()=>resolve(img);
  img.onerror=()=>reject(Error('Illustratie niet geladen'));
  img.src=url;
 });
 plateCache.set(url,promise);
 promise.catch(()=>plateCache.delete(url));
 // Avoid retaining every decoded 4K bitmap.
 if(plateCache.size>7)plateCache.delete(plateCache.keys().next().value);
 return promise;
}
const NEW_PAINTINGS=new Set(["hek.webp","gordijn.webp","lamp.webp","bocht.webp","dorpel.webp","sporen.webp","inktvinger.webp","ruiltafel.webp","post.webp","zorgpad.webp","bankje.webp","zijkant.webp",'gang.webp','stoep.webp','luisteren.webp','keuken.webp','kelderlicht.webp','sorteren.webp','toog.webp','drempel.webp','tafel.webp','borstel.webp','servies.webp','wasbekken.webp','doorgang.webp','water.webp','linnen.webp','vertrek.webp','gebaar.webp','schets.webp','uitwisseling.webp','briefpapier.webp','langs-de-huizen.webp','uit-de-menigte.webp','bij-de-muur.webp','aan-de-weg.webp',"cafe-vloer.webp","cafe-bedden.webp", "cafe-bevrijding.webp", "cafe-bezetting.webp", "cafe-gewoon.webp", "cafe-ingang.webp", "cafe-opruimen.webp", "cafe-ruimte-herstel.webp", "cafe-verzorging.webp", "dorpshart.webp", "dorpsrand.webp", "meester-ontmoeting.webp", "opmars-straat.webp", "school-eerste-contact.webp", "schoolwoning.webp","portret-james.webp","portret-james-binnen.webp"]);
const NIGHT_PLATES=new Set(['a-nacht.webp','a-avondraam.webp','schoolwoning-avond.webp','c-briefdicht.webp','c-kaars.webp','overnachting.webp','school-kelder.webp','school-trap.webp']);
function plateGrade(url){
 const name=url.split('/').pop();
 if(name.startsWith("portret-"))return "portrait";
 if(NEW_PAINTINGS.has(name)||['vogelvlucht.webp','dorpsstraat.webp'].includes(name))return 'painted';
 if(NIGHT_PLATES.has(name))return 'warm-night';

 return 'muted-day';
}
function setPlate(url,alt){
 $('plate').dataset.detail=/b-schaar|b-verband|b-kopje|inkt.webp|c-briefdicht|d-kast|d-stoelen|cafe-zorg-detail/.test(url)&&!SCENES[state.scene]?.hotspots?.length?'yes':'no';const seq=++plateSeq,plate=$('plate'),frame=$('frame');
 plate.classList.remove('living-enter','camera-drift','walk-forward');
 const finish=()=>{if(seq!==plateSeq)return false;plate.classList.remove('loading');frame.classList.remove('loading-scene');positionHotspots();return true};
 if(plate.getAttribute('src')===url&&plate.complete&&plate.naturalWidth){
  plate.dataset.grade=plateGrade(url);plate.alt=alt||'Historische reconstructie';finish();return Promise.resolve(true);
 }
 frame.classList.add('loading-scene');plate.classList.add('loading');
 const timeout=new Promise((_,reject)=>setTimeout(()=>reject(Error('Beeld laden duurt te lang')),8000));
 return Promise.race([preparePlate(url),timeout]).then(()=>{
  if(seq!==plateSeq)return false;
  plate.src=url;plate.dataset.grade=plateGrade(url);plate.alt=alt||'Historische reconstructie';
  const interactive=state.phase==='scene'&&SCENES[state.scene]?.hotspots?.length||state.phase==='arrival'&&state.step===8;
  if(!interactive&&state.phase==='arrival')plate.classList.add('walk-forward');
  else if(!interactive&&state.phase!=='film'&&state.phase!=='end'&&!url.includes('portret-'))plate.classList.add('camera-drift');
  return finish();
 }).catch(()=>{
  if(seq!==plateSeq)return false;
  plate.src=street;plate.dataset.grade='painted';plate.alt='Verbeelde dorpsstraat van Mesch';
  $('hotspots').replaceChildren();$('status').textContent='Illustratie kon niet worden geladen. De tekst blijft beschikbaar.';
  return finish();
 });
}
function positionHotspots(){
 const layer=$('hotspots'),plate=$('plate'),frame=$('frame');
 if(!plate.naturalWidth||!plate.naturalHeight)return;
 const box=plate.getBoundingClientRect(),outer=frame.getBoundingClientRect(),scale=Math.min(box.width/plate.naturalWidth,box.height/plate.naturalHeight);
 const width=plate.naturalWidth*scale,height=plate.naturalHeight*scale;
 Object.assign(layer.style,{left:(box.left-outer.left+(box.width-width)/2)+'px',top:(box.top-outer.top+(box.height-height)/2)+'px',width:width+'px',height:height+'px'});
}
function addHotspots(s){
 const layer=$('hotspots');layer.replaceChildren();
 for(const h of s.hotspots||[]){
  const b=document.createElement('button');b.className='hotspot';
  b.style.left=h.x+'%';b.style.top=h.y+'%';b.setAttribute('aria-label',h.label+': '+s.options[h.option].label);
  const icon=h.icon==='talk'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>';
  b.innerHTML='<span class="hot-icon">'+icon+'</span><span class="hot-label">'+escapeHtml(h.label)+'</span>';
  b.onclick=()=>{if(state.scene===s.id&&!$('frame').classList.contains('loading-scene'))continueScene(s,h.option)};
  layer.append(b);
 }
 positionHotspots();
}
function fit(){
 const p=$('panel'); if(p.hidden)return;p.querySelector('.turn79')?.remove();p.querySelectorAll('.away79').forEach(e=>e.classList.remove('away79'));
 p.classList.remove('compact78','tight79');p.style.fontSize='';
 const base=parseFloat(getComputedStyle(p).fontSize);
 if(p.scrollHeight>p.clientHeight+2)p.classList.add('compact78');
 if(base<14)p.style.fontSize='14px';
 if(p.scrollHeight>p.clientHeight+1)p.style.fontSize='14px';
 layout79(p);
}
const DESTINATIONS=[
 {key:'school',label:'Schoolwoning',x:14,y:28},
 {key:'cafe',label:'Café Van Hoven',x:87,y:45},
 {key:'edge',label:'Dorpsrand',x:55,y:54}
];
function approachPlace(key){
 if(!Object.hasOwn(APPROACHES,key)||state.finished)return;
 if(state.phase==='arrival'){
  if(state.step!==8)return;
  if(!DESTINATIONS.some(d=>d.key===key))return;
 }else if(state.phase==='approach'){
  const current=APPROACHES[state.approach];if(!current.choices.some(c=>c.approach===key)&&current.back!==key)return;
 }else return;
 state.phase='approach';state.approach=key;save();render(true);
}
function returnStreet(){if(state.phase!=='approach'||state.finished)return;const back=APPROACHES[state.approach].back;if(back){approachPlace(back);return}state.phase='arrival';state.approach=null;save();render(true)}
function addEntryHotspots(){
 const layer=$('hotspots');layer.replaceChildren();
 for(const d of DESTINATIONS){
  const b=document.createElement('button');b.className='hotspot';b.style.left=d.x+'%';b.style.top=d.y+'%';b.setAttribute('aria-label','Loop naar '+d.label);
  b.innerHTML='<span class="hot-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4m-6 6 6-6 6 6"/></svg></span><span class="hot-label">'+escapeHtml(d.label)+'</span>';
  const arrow=b.querySelector('svg');
  arrow.style.transform='rotate('+({school:-45,edge:0,cafe:45}[d.key])+'deg)';
  b.onclick=()=>{if(!$('frame').classList.contains('loading-scene'))approachPlace(d.key)};layer.append(b);
 }
 positionHotspots();
}
function chooseRole(n){
 if(state.phase!=='approach'||state.finished||!roots[n]||!APPROACHES[state.approach].choices.some(c=>c.role===n))return;
 state.approach=null;state.start=n;state.phase='scene';state.scene=roots[n];state.visited=[roots[n]];state.people=[n];state.choices=[];state.clues=[];save();render(true);
}
function advance(idx){
 if(state.phase!=='scene'||state.finished)return;
 const s=SCENES[state.scene],o=s.options[idx];if(!o)return;
 state.choices.push({scene:s.id,option:idx});
 if(o.clue&&!state.clues.some(c=>c.id===o.clue.id))state.clues.push(o.clue);
 if(o.to==='finish'){state.scene=null;state.finished=true;state.phase='end';}
 else{state.scene=o.to;state.visited.push(o.to);const role=SCENES[o.to].role;if(!state.people.includes(role))state.people.push(role);}
 save();render(true);
}
const trail=[
 ['De grens','Straks vraagt iemand wat er in Mesch gebeurde. Kijk goed. Wie zie je, en wie blijft uit beeld?',['Door het hek',1]],
 ['De holle weg','De bermen sluiten zich om je heen. Tussen de takken valt bleek licht op het pad.',['Volg de bocht',2]],
 ['Twee paden','Links ritselt het tussen de fruitbomen. Rechts loopt een pad langs het weiland.',['Boomgaard',3],['Weiland',5]],
 ['Onder de appelbomen','De oude appelbomen houden het licht tegen. Bij de heg beweegt iets.',['Kijk bij de heg',4]],
 ['Een hand omhoog','Een Amerikaanse soldaat gebaart dat je moet wachten. Even later laat hij zijn hand zakken.',['Verder naar de huizen',7]],
 ['Langs de wei','Langs de wei zie je verderop iemand bij het erf.',['Naar het hek',6]],
 ['Een waarschuwing','‘Wacht even. Ik hoorde schoten bij het dorp.’ Ze luistert. Dan knikt ze je toe.',['Verder naar de huizen',7]],
 ['De eerste huizen','Achter het glas wijkt een gordijn. Iemand kijkt naar buiten.',['Loop Mesch in',8]]
];
const landscape=i=>'beelden/pad'+i+'.webp';
function walkTo(i){
 if(state.phase!=='arrival'||state.step===8)return;
 const n=state.step;
 if(i===-1){
  if(!n)return;
  state.step=n===7?(state.path==='heg'?4:6):n===5?2:n-1;
 }else{
  if(!trail[n].slice(2).some(a=>a[1]===i))return;
  state.step=i;
  if(n===2)state.path=i===3?'heg':'wei';
 }
 if(state.step<=2)state.path=null;
 save();render(true);
}
function showWalk(){
 const n=state.step,[title,caption,...paths]=trail[n],box=$('walk');
 box.replaceChildren();
 const line=document.createElement('p');line.textContent=caption;box.append(line);
 const opts=document.createElement('div');box.append(opts);
 box.classList.toggle('fork',paths.length===2);
 box.dataset.step=n;
 function button(label,id){
  const b=document.createElement('button');b.className='tool';b.setAttribute('aria-label',label);
 const [arrow,...words]=label.split(' ');
 const icon=document.createElement('span');icon.className='walk-arrow';icon.setAttribute('aria-hidden','true');icon.textContent=arrow;
 const name=document.createElement('span');name.className='walk-label';name.textContent=words.join(' ');
 b.append(icon,name);
  b.onclick=()=>{if(state.phase==='arrival'&&state.step===n&&!$('frame').classList.contains('loading-scene'))walkTo(id)};
  opts.append(b);return b
 }
 paths.forEach(([label,id],j)=>button((paths.length===1?'↑ ':j?'↗ ':'↖ ')+label,id));
 if(n)button('↶ Terug',-1).classList.add('reverse');
 setPlate(landscape(n),title).then(ok=>{
  if(!ok||state.step!==n)return;
  opts.firstChild.focus({preventScroll:true});
  paths.forEach(([,id])=>preparePlate(id===8?street:landscape(id)).catch(()=>{}));
 });
}
function memoryLine(s){
 if(!state.path||!s.id.endsWith('-welcome'))return '';
 const hedge=state.path==='heg';
 return [
 hedge?'‘Jij zag soldaten achter de heg? Hier binnen hoor ik alleen geluiden. Wat kun jij vanaf het raam zien?’':'‘Die vrouw bij het hek hoorde ook schoten? Ik durf bijna niet te kijken. Kijk jij met me mee?’',
 hedge?'‘Buiten zag je soldaten bij de heg. Binnen zie je wat ze achterlaten. Welke sporen herken je hier?’':'‘Je moest wachten bij het hek? Wij wachtten tot we de zaal weer in konden. Kijk eens wat er nog ligt.’',
 'James is een samengesteld personage. '+(hedge?'‘Je zag een soldaat zijn hand opsteken. Hoe wist je wat hij bedoelde?’':'‘De vrouw bij het hek waarschuwde je. Hoe zou je mij dat vertellen als ik je taal niet spreek?’'),
 (hedge?'Bij de heg zag je een soldaat gebaren.':'Bij het hek hoorde je een waarschuwing.')+' Je kijkt nu terug naar de bezetting. De Duitse soldaat is een samengesteld personage. Welke sporen van zijn verblijf zie je?'
 ][s.role];
}
let wind,ambient,ambientNodes=[];
function quiet(){
 if(ambient){try{ambient.disconnect()}catch{}ambient=null}
 for(const node of ambientNodes)try{node.stop()}catch{}
 ambientNodes=[];
}
function soundscape(){
 if(state.phase==='arrival')return state.step===8?'street':state.path==='wei'?'field':'hedge';
 const url=state.phase==='approach'?APPROACHES[state.approach]?.image:SCENES[state.scene]?.image;
 if(!url)return 'field';
 if(/dorps|opmars|ingang|schoolwoning\.webp|portret-james\.webp/.test(url))return 'street';
 if(/kelder|trap|nacht|avond|kaars/.test(url))return 'shelter';
 if(/cafe|schaar|verband/.test(url))return 'hall';
 return 'room';
}
function ambience(intro=false){
 quiet();
 if(document.hidden||reading||inModal||(!intro&&(!state.sound||['film','end'].includes(state.phase))))return;
 try{
  wind=wind||new (window.AudioContext||window.webkitAudioContext)();wind.resume().catch(()=>{});
  const a=wind,now=a.currentTime,kind=intro?'field':soundscape();
  ambient=a.createGain();ambient.gain.setValueAtTime(.001,now);ambient.gain.linearRampToValueAtTime(.13,now+.65);ambient.connect(a.destination);
  const buffer=a.createBuffer(1,a.sampleRate*5,a.sampleRate),data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  function noise(freq,vol,start,duration,loop=false,type='lowpass'){
   const src=a.createBufferSource(),filter=a.createBiquadFilter(),g=a.createGain();
   src.buffer=buffer;src.loop=loop;filter.type=type;filter.frequency.value=freq;src.connect(filter).connect(g).connect(ambient);
   g.gain.setValueAtTime(.001,start);g.gain.linearRampToValueAtTime(vol,start+(loop?.7:.04));
   src.start(start);ambientNodes.push(src);
   if(!loop){g.gain.exponentialRampToValueAtTime(.001,start+duration);src.stop(start+duration)}
  }
  const outdoors=['field','hedge','street'].includes(kind);
  noise(({field:580,hedge:980,street:360,shelter:95,hall:180,room:120})[kind],outdoors?.24:.12,now,0,true);
  if(kind==='hedge'||kind==='field')noise(kind==='hedge'?2500:1400,.055,now,0,true,'bandpass');
  if(state.phase==='arrival'&&state.step<8)for(let j=0;j<3;j++)noise(280,.68,now+j*.48,.18);
  if(kind==='street')noise(440,.13,now+1.5,1.3);
 }catch{quiet()}
}

function sceneBody(s){
 if(s.id==='c-welcome')return '‘'+JAMES_INTRO.dutch+'’';
 if(s.id.endsWith('-afscheid'))return ['Het meisje blijft nog even bij je staan.','De vrouw legt haar werk even neer.','James kijkt nog één keer om.'][s.role];
 const memory=memoryLine(s);if(memory)return memory;
 const reactive=reactiveLine(s,state.choices);if(reactive)return reactive;
 if(SPEAKING[s.id])return SPEAKING[s.id][0];
 if(!s.body.includes('{handoff}'))return s.body;
 const m=HANDOFF[s.id]||{};
 const key=state.clues.find(c=>m[c.id]);return s.body.replace('{handoff}',key?m[key.id]:'Je hebt eerder een aanwijzing verzameld.');
}
function addButton(label,action,primary=false){
 const b=document.createElement('button');b.className='choice'+(primary?' primary':'');b.textContent=label;b.onclick=action;return b;
}
function panelContent(k,title,body,dialogue=false){
 const p=$('panel');p.innerHTML='<span class="eyebrow">'+escapeHtml(k)+'</span><h2 tabindex="-1">'+escapeHtml(title)+'</h2><p class="'+(dialogue?'dialogue':'')+'">'+escapeHtml(body)+'</p>';return p;
}
function resetPlateView(){focusPlate=false;$('frame').classList.remove('focusPlate');$('view').textContent='Bekijk plaat';}
function render(focus=false){
 stopReading();resetPlateView();$('hotspots').replaceChildren();let plateReady=Promise.resolve(true);
 const film=state.phase==='film',arrival=state.phase==='arrival',approaching=state.phase==='approach';$('frame').classList.toggle('arriving',arrival);$('cinema').hidden=!film;$('toolbar').hidden=film;$('panel').hidden=film||arrival;$('arrival').hidden=!arrival;$('legend').hidden=film;$('counter').hidden=film||arrival||approaching;
 const walking=arrival&&state.step<8;
 $('walk').hidden=!walking;$('wind').hidden=film||state.phase==='end';$('arrival').hidden=!arrival||walking;
 $('wind').textContent=state.sound?'Geluid uit':'Geluid aan';ambience();
 if(film){setPlate(opening,'Verbeelde vogelvlucht boven Mesch');stopDocumentary();$('cover').hidden=false;$('documentary').hidden=true;$('filmTools').hidden=true;return}
 stopDocumentary();$('documentary').hidden=true;
 $('view').hidden=arrival;$('listen').hidden=arrival;
 const p=$('panel'); p.className='panel';
 $('counter').innerHTML='';$('legend').textContent='Historische reconstructie · geen archieffoto';
 if(walking){showWalk();return}
 if(arrival){
  const fallback=$('arrivalFallback');fallback.hidden=true;fallback.replaceChildren();
  plateReady=setPlate(street,'Verbeelde dorpsstraat van Mesch met anonieme dorpsbewoners op afstand: schoolwoning, café en weg verderop');
  p.innerHTML='';
  plateReady.then(ok=>{if(!ok||state.phase!=='arrival')return;
   if($('plate').naturalWidth>0){
    addEntryHotspots();
    if(focus)$('hotspots').querySelector('button')?.focus({preventScroll:true});
   }else{
    fallback.hidden=false;for(const d of DESTINATIONS)fallback.append(addButton('Loop naar '+d.label,()=>approachPlace(d.key)));
    if(focus)fallback.querySelector('button')?.focus({preventScroll:true});
   }
  });
  return;
 }else if(approaching){
  const a=APPROACHES[state.approach];p.classList.add('approach');plateReady=setPlate(a.image,a.title);
  panelContent(a.place,a.title,a.body);
  const choices=document.createElement('div');choices.className='choices';
  for(const c of a.choices)choices.append(addButton(c.label,()=>{if($('frame').classList.contains('loading-scene'))return;if(c.approach)approachPlace(c.approach);else chooseRole(c.role)},a.choices.length===1));p.append(choices);
  const back=document.createElement('button');back.className='return-street';back.textContent=a.back?'← Terug naar de cafédeur':'← Terug naar de dorpsstraat';back.onclick=returnStreet;p.append(back);
  $('counter').hidden=true;
 }else if(state.phase==='scene'){
  let s=SCENES[state.scene];const role=ROLES[s.role];
  if(Number.isInteger(state.reasoning[s.id]))return detour78(s,state.reasoning[s.id]);
  if(s.id.endsWith('-keuze-4')&&state.field[1]?.done){
   const v=vervolg64(state.start,state.path,state.field[1].choice);
   s={...s,title:v.title,image:v.image,body:'{handoff} '+split72[s.id[0]][0],hotspots:[]};
  }
  plateReady=setPlate(s.image,s.title);
  const talking=!!JAMES_STORIES[s.id]||!!s.dialogue||!!SPEAKING[s.id]||(/^[ab]-verbind-[123]$/.test(s.id));
  p.classList.toggle('talking',talking);
  const jamesIntro=s.id==='c-welcome';
  panelContent(jamesIntro?'James · Amerikaanse soldaat':[s.context,talking?role.name:(s.place||role.where)].filter(Boolean).join(' · '),jamesIntro?'Hello. I’m James.':s.title,sceneBody(s),talking);
  if(jamesIntro){
   p.classList.add('james-intro');
   const label=document.createElement('span');label.className='intro-caption';label.textContent='Verbeelde kennismaking · Nederlandse vertaling';p.querySelector('p').before(label);
   const question=document.createElement('p');question.className='remembered';question.textContent=memoryLine(s).replace('James is een samengesteld personage. ','')||'‘Kun jij me vertellen wat je hebt gezien?’';p.append(question);
   if(JAMES_INTRO.video){const b=document.createElement('button');b.className='tool';b.textContent='Bekijk James’ introductie';b.onclick=showJamesVideo;p.append(b);}
  }
  if(s.reply){
   const last=state.choices.at(-1),prior=last&&SCENES[last.scene];
   if(prior?.options.length===2){
    const quote=document.createElement('div');quote.className='student-reply';quote.innerHTML='<small>Jij</small>'+escapeHtml(choiceLabel(prior,last.option));p.querySelector('p').before(quote);
   }
  }
  if(JAMES_STORIES[s.id]&&!jamesIntro&&!talks73[s.id.replace('-onderzoek','')]){
   const voice=document.createElement('p');voice.className='james-story';voice.innerHTML='<small>James vertelt · verbeeld gesprek</small>'+escapeHtml(JAMES_STORIES[s.id]);p.querySelector('p').after(voice);
  }
  const callback=laterCallback(s,state.choices);
  if(s.id.endsWith('verbind-4')&&state.field[1]?.done){
 const link=document.createElement('p');link.className='remembered';link.textContent=stops83[state.start].echo[state.field[1].choice];p.append(link)
 }else if(callback){const note=document.createElement('p');note.className='remembered';note.textContent=role.name+": ‘"+callback+"’";p.querySelector('p').after(note);}
  
  if(s.hotspots?.length){addHotspots(s);const hint=document.createElement('p');hint.className='hot-hint';hint.textContent='Tik op een detail in de plaat of kies hieronder.';p.append(hint);}
  if(s.sound==='steps'){const b=document.createElement('button');b.className='tool';b.textContent='♪ Luister naar de nagebootste stappen';b.onclick=playSteps;p.append(b);}
  if(s.source){const sourceButton=document.createElement('button');sourceButton.className='tool source-card';sourceButton.textContent='Bronnotitie · '+s.source.title;sourceButton.onclick=()=>showSource(s.source);p.append(sourceButton)}
  const choices=document.createElement('div');choices.className='choices';s.options.forEach((o,index)=>choices.append(addButton(choiceLabel(s,index),()=>{if(state.scene===s.id&&!$('frame').classList.contains('loading-scene'))continueScene(s,index)},s.options.length===1)));p.append(choices);
  $('counter').hidden=false;
  $('counter').innerHTML='<span class="step-number" aria-label="Scène '+state.visited.length+' van 24">'+state.visited.length+' / 24</span><button class="logbook" type="button" aria-label="Open logboek, '+state.clues.length+' van 3 aanwijzingen">Logboek <span class="clue-slots" aria-hidden="true">'+[0,1,2].map(n=>'<i class="'+(n<state.clues.length?'filled':'')+'"></i>').join('')+'</span></button>';
  $('counter').querySelector('button').onclick=showLogbook;
  // Preload just the possible next pictures, not the whole game.
  for(const o of s.options){if(SCENES[o.to])preparePlate(SCENES[o.to].image).catch(()=>{});}
 }else if(state.farewell72!==2){
  p.classList.toggle('talking',state.farewell72!==1);
  plateReady=goodbye72(p);
  $('counter').hidden=true;
 }else{
  p.classList.add('endpanel');
  plateReady=setPlate(opening,'Verbeelde vogelvlucht van Mesch');
  const role=ROLES[state.start];
  p.innerHTML='<h2 tabindex="-1">Jouw drie aanwijzingen</h2><p class="endsub">'+escapeHtml(role.theme)+' · '+state.people.map(n=>escapeHtml(ROLES[n].name)).join(' en ')+'</p><div class="evidence"></div><div class="choices"></div>';
  const evidence=p.querySelector('.evidence');state.clues.forEach(c=>{const el=document.createElement('div');el.className='item';el.innerHTML='<small>'+escapeHtml(c.kind)+'</small>'+escapeHtml(c.text);evidence.append(el)});
  p.querySelector('.choices').append(addButton('Terug naar het museum',()=>group(state.groupStep||0),true),addButton('Mijn logboek',()=>showLogbook()),addButton('Toen en nu',firstAndLast));
  $('counter').innerHTML='<span>✓ Reis afgerond</span>';
 }
 if(!storageOK){const n=document.createElement('p');n.className='notice';n.textContent='Opslaan is hier uitgeschakeld. Houd dit tabblad open.';p.append(n)}
 plateReady.then(ok=>{if(ok)requestAnimationFrame(()=>{fit();if(focus){const h=p.querySelector('h1,h2');if(h)h.focus({preventScroll:true})}})});
}
function continueScene(s,index){
 const k=checkpoint(s.id);if(k>=0&&!state.field[k]?.done){fieldwork(k,index);return}
 const question=thinkQuestion(s,state.choices);
 if(question&&state.reasoning[s.id]===undefined){showThink(s,index,question);return}
 advance(index);
}
function showThink(s,index,q){
 modal('Wat denk jij?','<p class="denk-question">'+escapeHtml(q.q.split(' Vergelijk daarna')[0])+'</p><div id="denkOptions" class="denk-options"></div><div id="denkFeedback" class="denk-feedback" role="status" hidden></div>');
 const box=$('denkOptions'),note=document.createElement('textarea');note.rows=2;note.maxLength=220;note.placeholder='Als je wilt, schrijf je idee op …';note.setAttribute('aria-label','Mijn eigen uitleg');note.value=state.drafts[s.id]||'';note.oninput=()=>{note.setCustomValidity('');state.drafts[s.id]=note.value;save()};
 box.append(note,addButton('Bekijk de drie verklaringen',()=>{box.replaceChildren();compare()},true));
 function compare(){document.querySelector('.denk-question').textContent=q.q.split(' Vergelijk daarna')[0]; if(note.value.trim()){const summary=document.createElement('p');summary.textContent='Mijn uitleg — '+note.value.trim();summary.className='remembered';box.before(summary)}
 const opts=$('denkOptions'),feedback=$('denkFeedback');
 let selected=null;
 const buttons=q.a.map((label,n)=>{
  const b=addButton(label,()=>{
   selected=n;
   buttons.forEach((item,i)=>{item.classList.toggle('selected',i===n);item.setAttribute('aria-pressed',String(i===n))});
   opts.replaceChildren();feedback.hidden=false;feedback.textContent=q.a[n]+' — '+q.f[n];
   next.disabled=false;
  });
  b.setAttribute('aria-pressed','false');opts.append(b);return b;
 });
 const next=addButton('Volg dit spoor',()=>{
  if(selected===null||state.scene!==s.id)return;
  state.reasoning[s.id]=selected;save();closeModal();render(true);
 },true);next.disabled=true;$('modal').append(next);}
}
function stopReading(){
 if('speechSynthesis' in window)window.speechSynthesis.cancel();reading=false;
 const james=state.phase==='scene'&&state.scene==='c-welcome';
 $('listen').setAttribute('aria-label',james?'Luister naar James in het Engels':'Lees de huidige scène hardop');
 $('listen').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zM16 8q5 4 0 8M19 5q8 7 0 14"/></svg> '+(james?'Luister naar James':'Luister');
}
function readScene(){
 if(reading){stopReading();ambience();return}
 if(!('speechSynthesis' in window)){$('status').textContent='Voorlezen is niet beschikbaar in deze browser.';return}
 const james=state.phase==='scene'&&state.scene==='c-welcome';
 const p=$('panel');const utterance=new SpeechSynthesisUtterance(james?JAMES_INTRO.english:p.innerText);
 utterance.lang=james?'en-US':'nl-NL';utterance.rate=james?.87:.92;
 if(james){const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase()==='en-us');if(voice)utterance.voice=voice;utterance.pitch=.88;}
 utterance.onend=utterance.onerror=()=>{reading=false;stopReading();ambience()};reading=true;quiet();$('listen').textContent='Stop voorlezen';$('listen').setAttribute('aria-label','Stop voorlezen');speechSynthesis.speak(utterance);
}
function showJamesVideo(){
 if(state.scene!=='c-welcome'||!JAMES_INTRO.video)return;
 modal('James stelt zich voor','<video id="jamesClip" class="james-video" controls playsinline preload="metadata" poster="beelden/portret-james.webp"></video><p class="dialogue">'+escapeHtml(JAMES_INTRO.dutch)+'</p>');
 $('jamesClip').src=JAMES_INTRO.video;
 $('modal').append(addButton('Verder met James',closeModal,true));
}

function playSteps(){
 try{
  soundContext ||= new (window.AudioContext||window.webkitAudioContext)();soundContext.resume();const now=soundContext.currentTime;
  [0,.48,1.05].forEach((delay,i)=>{const osc=soundContext.createOscillator(),gain=soundContext.createGain();osc.type='triangle';osc.frequency.setValueAtTime(82+i*9,now+delay);osc.frequency.exponentialRampToValueAtTime(35,now+delay+.12);gain.gain.setValueAtTime(.0001,now+delay);gain.gain.exponentialRampToValueAtTime(.22,now+delay+.018);gain.gain.exponentialRampToValueAtTime(.0001,now+delay+.17);osc.connect(gain);gain.connect(soundContext.destination);osc.start(now+delay);osc.stop(now+delay+.19)})
 }catch{$('status').textContent='Geluid is niet beschikbaar.'}
}
let DOC_DURATION=25000, movie78=null;
const DOC_SHOTS=[
 {at:0,image:'night',title:'',text:''},
 {at:2500,image:'aerial',title:'Zuid-Limburg',text:'Twaalf september negentien vierenveertig. In de heuvels van Zuid-Limburg ligt Mesch.'},
 {at:7500,image:'aerial',title:'Vanuit België',text:'Amerikaanse soldaten trekken tussen grenspaal vijfendertig en zesendertig Nederland binnen.'},
 {at:13600,image:'james',title:'James',text:'‘Ik ben James. Mijn voeten doen pijn van het lopen. Zie je die huizen? Ik vraag me af wie daar achter het raam staat.’'},
 {at:21700,image:'street',title:'Welcome to Mesch 1944',text:'Wat zie jij onderweg?'}
];
let docElapsed=0,docStamp=0,docShot=-1,docRunning=false,docPaused=false,docMuted=false,docRaf=0;
function speakDocumentary(text){
 if(docMuted||!('speechSynthesis' in window)||!docRunning)return;
 try{
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='nl-NL';u.rate=.98;u.pitch=.95;
  const voices=speechSynthesis.getVoices();const dutch=voices.find(v=>v.lang.toLowerCase()==='nl-nl')||voices.find(v=>v.lang.toLowerCase().startsWith('nl'));
  if(dutch)u.voice=dutch;
  speechSynthesis.speak(u)
 }catch{}
}
function docShow(index){
 const c=DOC_SHOTS[index];$('soldier').classList.toggle('active',c.image==='james');$('documentary').classList.toggle('meet',c.image==='james');docShot=index;
 $('docAerial').classList.toggle('active',c.image==='aerial');
 $('docStreet').classList.toggle('active',c.image==='street');
 $('documentary').classList.toggle('welcome-title',c.title==='Welcome to Mesch 1944');$('docTitle').textContent=c.title;$('docSubtitle').textContent=c.text;
 $('documentary').classList.toggle('dark',index===0);if(movie78){
  if(index===3){
   if('speechSynthesis' in window)speechSynthesis.cancel();
   movie78.currentTime=0;movie78.muted=docMuted;movie78.classList.add('active');
   movie78.play().catch(()=>{movie78?.classList.remove('active');if(docShot===3)speakDocumentary(c.text)});
   return
  }
  movie78.pause();movie78.classList.remove('active')
 }
 if(c.text)speakDocumentary(c.text);
}
function tickDocumentary(now){
 if(!docRunning||docPaused)return;
 if(docStamp)docElapsed+=Math.min(now-docStamp,1000);docStamp=now;
 if(docElapsed>=DOC_DURATION){finishFilm();return}
 const idx=DOC_SHOTS.findLastIndex(c=>c.at<=docElapsed);
 if(idx!==docShot)docShow(idx);
 $('docProgress').value=docElapsed/1000;
 $('docClock').textContent='0:'+String(Math.floor(docElapsed/1000)).padStart(2,'0')+' / 0:25';
 docRaf=requestAnimationFrame(tickDocumentary);
}
function stopDocumentary(){
 movie78?.pause();movie78?.classList.remove('active');
 if(docRaf)cancelAnimationFrame(docRaf);
 docRaf=0;docRunning=false;docPaused=false;docStamp=0;docShot=-1;
 $('documentary').classList.remove('paused');
 $('docAerial').classList.remove('active');$('docStreet').classList.remove('active');
 if('speechSynthesis' in window)speechSynthesis.cancel();
}
function finishFilm(){
 if(state.phase!=='film')return;
 state.sound=docRunning&&!docMuted;stopDocumentary();state.phase='arrival';state.approach=null;save();render(true)
}
function startFilm(){
 if(state.phase!=='film'||docRunning)return;
 $('cover').hidden=true;$('documentary').hidden=false;$('filmTools').hidden=false;
 docElapsed=0;docStamp=0;docShot=-1;docRunning=true;docPaused=false;docMuted=false;
 $('pause').textContent='Pauze';$('mute').textContent='Geluid uit';$('docProgress').value=0;
 ambience(true);docShow(0);docRaf=requestAnimationFrame(tickDocumentary);
 // Preload the full street bitmap for the seamless interactive arrival.
 preparePlate(landscape(0)).catch(()=>{});
}
function pauseDocumentary(){
 if(!docRunning)return;
 docPaused=!docPaused;$('documentary').classList.toggle('paused',docPaused);
 if(movie78&&docShot===3){if(docPaused)movie78.pause();else movie78.play().catch(()=>{})}
 if(docPaused){quiet();if(docRaf)cancelAnimationFrame(docRaf);docStamp=0;if('speechSynthesis' in window)speechSynthesis.pause();}
 else{docStamp=0;if(!docMuted)ambience(true);if('speechSynthesis' in window)speechSynthesis.resume();docRaf=requestAnimationFrame(tickDocumentary);}
 $('pause').textContent=docPaused?'Verder':'Pauze';
}
function muteDocumentary(){
 docMuted=!docMuted;if(docMuted)quiet();else if(!docPaused)ambience(true);$('mute').textContent=docMuted?'Geluid aan':'Geluid uit';
 if(movie78&&docShot===3){movie78.muted=docMuted;return}
 if('speechSynthesis' in window){speechSynthesis.cancel();if(!docMuted&&!docPaused&&docShot>=0)speakDocumentary(DOC_SHOTS[docShot].text)}
}
function modal(title,html){
 if(!inModal)previousFocus=document.activeElement;for(const e of $('frame').children)if(e.id!=='overlay'&&e.id!=='status')e.inert=true;inModal=true;quiet();stopReading();$('overlay').hidden=false;$('modal').innerHTML='<button class="tool" id="modalClose">Sluiten ×</button><h2 id="modalTitle">'+escapeHtml(title)+'</h2>'+html;$('modalClose').onclick=closeModal;$('modalClose').focus();
}
function closeModal(){for(const e of $('frame').children)e.inert=false;$('jamesClip')?.pause();inModal=false;ambience();$('overlay').hidden=true;if(previousFocus?.isConnected)previousFocus.focus()}
function showSource(src){
 modal(src.title,'<p class="eyebrow">Bronnotitie · geen scan</p><p>'+escapeHtml(src.text)+'</p><p class="warning">'+escapeHtml(src.ref)+'</p>'+(src.link?'<p><a href="'+SOURCE+'" target="_blank" rel="noopener">Open de oorspronkelijke publicatie ↗</a></p>':''));
}
function chooseFinding(n){state.explanations??={};if(state.ownClue!==null)state.explanations[state.ownClue]=state.ownNote;changePair68(n,state.otherCode);state.ownNote=state.explanations[n]||'';save()}
function clueScene(clue){
 const pick=state.choices.find(c=>SCENES[c.scene].options[c.option].clue?.id===clue.id);
 return pick&&SCENES[pick.scene]
}
function illustration(c){
 const scene=clueScene(c);
 const img=document.createElement('img');img.src=scene.image;img.alt=scene.title;img.className='found-image';return img
}
function showFinding(n,back){
 const clue=state.clues[n],scene=clueScene(clue);
 modal(scene.title,'<div id="finding"></div><div id="actions"></div>');
 const box=$('finding'),desc=document.createElement('div');
 desc.innerHTML='<small>Geschilderde reconstructie</small><p>'+escapeHtml(clue.text)+'</p><p>Welk detail zie je op de plaat? Wat weet je alleen uit het verhaal?</p>';
 box.append(illustration(clue),desc);
 $('actions').append(addButton('Terug',back));
 if(state.finished)$('actions').append(addButton('Deel deze aanwijzing',()=>{chooseFinding(n);group(0)},true))
}
function firstAndLast(){
 const html=[0,2].map((k,i)=>{
 const f=state.field[k],pic=SPOT[spotKey(k)][0];
 return '<section><small>'+(i?'Bij het afscheid':'Op weg naar Mesch')+'</small><img alt="'+escapeHtml(f.detail)+'" src="beelden/'+pic+'.webp"><strong>'+escapeHtml(f.label)+'</strong><p>'+escapeHtml(f.note||f.detail)+'</p></section>'
 }).join('');
 modal('Wat zie je nu anders?','<div id="pair">'+html+'</div><div id="actions"></div>');
 $('actions').append(addButton('Mijn logboek',()=>showLogbook()),addButton('Terug naar het museum',()=>group(state.groupStep||0),true))
}
function addThumbnails(container){
 [...container.children].forEach((item,n)=>{
 const c=state.clues[n];if(!c)return;
 const b=document.createElement('button');b.className='pic-link';b.setAttribute('aria-label','Bekijk plaat bij '+c.text);b.append(illustration(c));b.onclick=()=>showFinding(n,()=>showLogbook(0));item.prepend(b)
 })
}
function showLogbook(page=0){
 if(!['scene','end'].includes(state.phase))return;
 const notes=Object.entries(state.reasoning);
 const pages=['Aanwijzingen',...notes.map((_,n)=>'Vraag '+(n+1))];
 const observations=state.field.filter(f=>f?.done);if(observations.length)pages.push('Onderweg');if(state.finished)pages.push('Mijn bijdrage');
 const tab=Number.isInteger(page)?page:0;
 let body='';
 if(!tab)body=state.clues.length?state.clues.map(c=>'<div class="item"><small>'+escapeHtml(c.kind)+'</small>'+escapeHtml(c.text)+'</div>').join(''):'<p>Hier verschijnen straks je aanwijzingen.</p>';
 else if(tab<=notes.length){
  const [sid,n]=notes[tab-1],q=thinkQuestion(SCENES[sid],state.choices);
  body='<p><strong>'+escapeHtml(q.q.split(' Vergelijk daarna')[0])+'</strong></p><small>Mijn uitleg</small><p>'+escapeHtml(state.drafts[sid]?.trim()||'Geen tekst genoteerd')+'</p><small>Mijn keuze</small><p>'+escapeHtml(q.a[n])+'</p><p>'+escapeHtml(q.f[n])+'</p>';
  const reply=state.talk78?.[sid];
  if(Number.isInteger(reply)){
   const {row,pic}=branch78(SCENES[sid],n);
   body+='<p>'+escapeHtml(view78[pic])+'</p><p>Jij vroeg — '+escapeHtml(row[1+reply])+'</p><p>'+escapeHtml(row[3+reply])+'</p>'
  }
 }else if(pages[tab]==='Onderweg')body=observations.map(f=>'<p><strong>'+escapeHtml(f.detail)+'</strong><br>'+escapeHtml(f.label)+' '+escapeHtml(f.note||'')+(f.reply83?'<br><small>Verbeeld gesprek · '+escapeHtml(ROLES[state.start].name)+'</small>‘'+escapeHtml(f.reply83)+'’':'')+(f.proof?'<br><small>'+escapeHtml(state.clues[f.proof].text)+'</small>':'')+'</p>').join('');
 else body='<p>'+escapeHtml(state.clues[state.ownClue]?.text||'Kies een aanwijzing bij Terug naar het museum.')+'</p><p>'+escapeHtml(state.ownNote||'')+'</p>'+(state.peer?'<p>Klasgenoot — '+escapeHtml(state.peer)+'</p><p>Samen — '+escapeHtml(state.team[2]||'')+'</p>':'');
 if(pages[tab]==='Onderweg'){
  const picked=state.choices.find(c=>talks73[c.scene.replace('-onderzoek','')]&&c.scene.endsWith('-onderzoek'));
  if(picked){
   const ask=SCENES[picked.scene],answer=SCENES[ask.options[picked.option].to];
   if(state.finished&&meeting74())body='<p><small>Bij het afscheid · verbeeld</small><br>'+escapeHtml(meeting74().line)+'</p>'+body;
   body='<small>Verbeeld gesprek · '+escapeHtml(ROLES[ask.role].name)+'</small><p>'+escapeHtml(ask.body)+'</p><p><strong>Jij</strong> — '+escapeHtml(choiceLabel(ask,picked.option))+'</p><p>'+escapeHtml(answer.body)+'</p>'+body;
  }
 }
 modal('Mijn logboek','<nav id="tabs" aria-label="Logboek"></nav><div class="evidence">'+body+'</div>');
 if(pages[tab]==='Mijn bijdrage'&&state.otherCode){const shared=read66(state.otherCode,state.clues);if(!shared.error){const v=document.createElement('p');v.textContent=shared.code+' · '+shared.clue.text;$('modal').querySelector('.evidence').append(v)}}
 if(pages[tab]==='Mijn bijdrage'&&first70()){
  const b=addButton('Vergelijk onze uitleg',()=>compare70(()=>showLogbook(tab)));b.className='tool';
  $('modal').querySelector('.evidence').prepend(b,reportButton71(()=>showLogbook(tab)))
 }
 if(!tab&&state.clues.length)addThumbnails($('modal').querySelector('.evidence'));
 pages.forEach((v,i)=>{const t=addButton(v,()=>showLogbook(i));t.className='tool';t.setAttribute('aria-pressed',String(i===tab));$('tabs').append(t)});
 const footer=document.createElement('div');footer.id='bookActions';
 const pager=document.createElement('div');pager.id='bookPages';pager.hidden=true;
 $('modal').append(pager,footer);
 if(state.finished)footer.append(addButton('Eerste indruk vergelijken',firstAndLast),addButton(state.groupStep?'Verder met de groep':'Terug naar het museum',()=>group(state.groupStep||0),true));
 footer.append(addButton(state.finished?'Sluiten':'Verder met mijn onderzoek',closeModal));
 bookPages75();
}
function bookPages75(){
 const modal=$('modal'),box=modal.querySelector('.evidence'),nav=$('bookPages');
 if(!nav||!box||!box.isConnected)return;
 const items=[...box.children];
 let current=0,pages=[];
 const back=addButton('Vorige',()=>draw(current-1)),forward=addButton('Volgende',()=>draw(current+1)),count=document.createElement('span');
 back.className=forward.className='tool';
 count.setAttribute('aria-live','polite');nav.append(back,count,forward);
 function draw(index){
  current=Math.max(0,Math.min(index,pages.length-1));
  box.replaceChildren(...pages[current]);count.textContent=(current+1)+' / '+pages.length;
  back.disabled=!current;forward.disabled=current===pages.length-1;modal.scrollTop=0
 }
 function layout(){
  if(!box.isConnected||$('overlay').hidden)return;
  nav.hidden=true;box.replaceChildren(...items);modal.scrollTop=0;
  if(modal.scrollHeight<=modal.clientHeight+1){current=0;return}
  nav.hidden=false;count.textContent='1 / 9';pages=[[]];box.replaceChildren();
  const todo=items.slice();
  while(todo.length){
   const el=todo.shift(),page=pages.at(-1);
   box.append(el);
   if(modal.scrollHeight>modal.clientHeight+1){
    if(page.length){el.remove();todo.unshift(el);pages.push([]);box.replaceChildren();continue}
    if(el.tagName==='P'&&el.textContent.length>90){
     const text=el.innerText,mid=Math.floor(text.length/2),split=text.lastIndexOf(' ',mid);
     const cut=split>mid/2?split:mid;
     const pair=[text.slice(0,cut),text.slice(cut)].map(part=>{const p=document.createElement('p');p.textContent=part;return p});
     el.remove();todo.unshift(...pair);continue
    }
   }
   page.push(el)
  }
  draw(current)
 }
 nav.reflow=layout;layout()
}

function group(i=0){if(state.finished){location.href="index.html#les-d";return}
 if(!state.finished)return;
 state.groupStep=i;save();const own=state.clues[state.ownClue]?.text||'';
 const prompts=[END_TASKS[state.start], 'Wat gebeurde er eerst en wat volgde daarna?', 'Wie beleefde die dag anders? Beschrijf het verschil.', 'Wat weet je nu dankzij je klasgenoot dat je zelf nog niet wist?', 'Wat begrijp je nu beter? Gebruik een detail uit elke vondst.', 'Wat blijft onzeker? Welke vraag zou je aan een ooggetuige stellen?'];
 const key=[-1,0,1,-2,2,3][i];
 modal(i?'Terug naar het museum · '+i+' van 5':'Mijn ontdekking','<p id="task"></p><div id="cards"></div><textarea maxlength="500" rows="2" id="entry" aria-labelledby="task"></textarea><div id="actions"></div>');
 $('task').textContent=prompts[i];
 const t=$('entry'),cards=$('cards'),actions=$('actions');
 t.value=(key===-1?state.ownNote:key===-2?state.peer:state.team[key])||'';
 t.placeholder=['Ik koos deze aanwijzing omdat …','Eerst … Daarna …','Voor de een … Voor de ander …','Mijn klasgenoot ontdekte …','Eerst dacht ik … Door de tweede vondst …','We zouden nog willen weten …'][i];
 t.oninput=()=>{t.setCustomValidity('');if(key===-1)state.ownNote=t.value;else if(key===-2)state.peer=t.value;else state.team[key]=t.value;save()};
 function line(label,value){let p=document.createElement('p');p.textContent=label+' — '+value;cards.append(p)}
 if(!i)state.clues.forEach((c,n)=>{const b=addButton(code66(c)+' · '+c.text,()=>{chooseFinding(n);group(0);$('entry').focus()},state.ownClue===n);b.setAttribute('aria-pressed',String(n===state.ownClue));const row=document.createElement('div');row.className='clue-row';const pic=document.createElement('button');pic.className='pic-link';pic.setAttribute('aria-label','Vergroot '+clueScene(c).title);pic.append(illustration(c));pic.onclick=()=>showFinding(n,()=>group(0));row.append(pic,b);cards.append(row)});
 if(i===1)line('Wat ik nog mis',peerQuestion(state.clues));
 if(i===2){
 if(state.field[1]?.reply83)line(ROLES[state.start].name+' · verbeeld gesprek',state.field[1].reply83);
 const sid=Object.keys(state.reasoning||{}).find(k=>k.endsWith('-verbind-4'));
 if(sid&&Number.isInteger(state.talk78?.[sid])){
  const {row}=branch78(SCENES[sid],state.reasoning[sid]);
  line('Uit jouw gesprek met '+ROLES[SCENES[sid].role].name,row[3+state.talk78[sid]]);
 }
 line('Bij het afscheid',state.field[2].note||state.field[2].label);
}
 if(i===3||i===4){
 const item=read66(state.otherCode,state.clues);
 line('Jouw code '+code66(state.clues[state.ownClue]),own);
 if(i===3){
 line('Zoek iemand met een ander verhaal',peerQuestion(state.clues));
 const b=addButton(item.error?'Codes uitwisselen':'Andere code',exchange66);b.className='tool';cards.append(b);
 if(!item.error)line('Van je klasgenoot',item.clue.text);
 t.placeholder='Leg in je eigen woorden uit wat de ander ontdekte.'
 }else if(!item.error){const b=addButton('Bekijk beide platen',()=>compare66(item));b.className='tool';cards.append(b)}
 }
 if(i===4)line('Klasgenoot',state.peer);if(i===5){line('Jullie conclusie',state.team[2]);line('Nog open','Wie hebben jullie allebei niet gesproken? Bedenk één vraag die alleen die persoon kan beantwoorden.')}
 if(i)actions.append(addButton('Terug',()=>group(i-1)));
 actions.append(addButton(i===5?'Bekijk ons verhaal':i===4?'Toets onze uitleg':'Verder',()=>{
  if(!i&&!own){$('task').textContent='Kies eerst één van de drie aanwijzingen.';return}
  const partner=read66(state.otherCode,state.clues).clue;
  const earlier=[state.ownNote,state.team[0],state.team[1],state.peer,state.team[2]].slice(0,i);
  const warning=feedback67(i,t.value,[...state.clues.map(c=>c.text),partner?.text],earlier);
  if(warning){t.setCustomValidity(warning);t.focus();t.reportValidity();return}
  if(i===4){remember70();return checkStory69()}
  if(i<5)return group(i+1);
  review(0)
 },true));
 function review(n){
  const pages=[['Onze aanwijzingen',own,state.peer],['Onze reconstructie',state.team[0],state.team[1]],['Onze conclusie',state.team[2],state.team[3]]];
  const labels=[['Jij','Klasgenoot'],['Volgorde','Verschil'],['Onze uitleg','Nog open']][n];
  modal(pages[n][0],'<div id="review"></div><div id="actions"></div>');
  labels.forEach((l,j)=>{let p=document.createElement('p');p.textContent=l+' — '+(pages[n][j+1]||'Mondeling besproken');$('review').append(p)});
  if(n===2&&first70()){
   const b=addButton('Vergelijk onze uitleg',()=>compare70(()=>review(2)));b.className='tool';$("review").prepend(b,reportButton71(()=>review(2)))
  }
  $('actions').append(addButton('Aanpassen',()=>group([3,1,4][n])));
  if(n)$('actions').append(addButton('Terug',()=>review(n-1)));
  $('actions').append(addButton(n===2?'Mijn logboek':'Verder',()=>n===2?showLogbook():review(n+1),true));
 }
}
function teacher(){
 modal('Voor de leerkracht','<p>De grensoversteek tussen grenspaal 35 en 36 is beschreven door Stichting Eijsdens Verleden. De wandelpaden, de gebaren en de bewoonster zijn verbeeld. Bij station Maastricht werden op 12 september 1944 10,6 zonuren en 0 mm neerslag gemeten, met 5,6 °C als minimum en 18,6 °C als maximum. <a href="https://weerstatistieken.nl/maastricht/1944/september/12" target="_blank" rel="noopener">Bekijk de historische weermetingen (KNMI-gegevens).</a> De precieze lichtval in Mesch is gereconstrueerd. De platen bij de locaties zijn opnieuw geschilderd. Bij portretten en aanwijzingen is de kleurstelling aangepast tijdens het afspelen, met behoud van de oorspronkelijke afbeelding. De schilderingen gebruiken koel zonlicht, gedempte kleuren en droge wegen. Bespreek welke details leerlingen zagen en wat een bron bevestigt. De splitsing en het dilemma bepalen samen welke van vier plekken je later ziet. Laat ieder kind één reis maken. Vorm groepjes met alle vier de thema’s. Laat leerlingen in de dorpsstraat een verschillende bestemming kiezen. Bij het café is ook een terugblik naar de bezetting beschikbaar. Iedere reis telt 24 scènes, vijf onderzoekskeuzes, één gesprekskeuze en drie beeldkeuzes. Laat de leerling eerst een verwachting kiezen en die aan het eind opnieuw beoordelen. Schrijven tijdens de reis is vrijwillig. Na het afscheid start de nabespreking met de knop onder het dorpsbeeld. Drie keer kiest de leerling de best onderbouwde uitleg en krijgt inhoudelijke feedback (geen cijfer). Laat leerlingen bij stap 3 hun codes uitwisselen. De vaste code toont één spelplaat met de bijbehorende aanwijzing. Eigen teksten blijven op het apparaat. De code is optioneel. Laat leerlingen via Toen en nu hun eerste indruk vergelijken met hun slotantwoord. Tik op een plaatje in het logboek voor een grotere weergave. Laat leerlingen bij de groepsopdracht een eigen aanwijzing kiezen, hun uitleg mondeling of schriftelijk onderbouwen en minstens twee verschillende routes verbinden; de vierde keuze bepaalt de tweede ontmoeting en het verdere onderzoek. Leg de drie aanwijzingen per leerling bij elkaar en beantwoord de gezamenlijke hoofdvraag.</p><p><strong>Hoofdvraag:</strong> '+escapeHtml(MAIN_QUESTION)+'</p><p><strong>Bron:</strong> Stichting Eijsdens Verleden, <em>De bevrijding van Eijsden-Margraten in september 1944</em>, blz. 83–85. <a href="'+SOURCE+'" target="_blank" rel="noopener">Open de publicatie ↗</a></p><p>De schoolgevel is gebaseerd op foto EV 7097; de cafégevel op een latere foto. Alle spelplaten en dialogen zijn reconstructies. De datering van de schoolfoto is niet vastgesteld; de caféfoto is van later. De precieze gevels uit 1944 zijn dus nog niet bewezen. James en het Duitse personage zijn bedacht of samengesteld. Exacte inrichting, looproutes, gevoelens en individuele identiteit zijn niet bewezen. De gesprekken zijn verbeeld; klikbare details dienen als onderzoeksvragen, niet als authentieke bewijsstukken.</p><p class="warning">Alleen voor een volgende lessessie: reset wist de huidige reis en de gezamenlijke notitie op dit apparaat.</p>');
 const gallery=document.createElement('a');gallery.href='beeldatelier.html';gallery.target='_blank';gallery.rel='noopener';gallery.textContent='Bekijk de vernieuwde illustraties';const gp=document.createElement('p');gp.append(gallery);$('modal').append(gp,addButton('Nieuwe lessessie starten (reset)',confirmReset));
}
function confirmReset(){
 $('modal').innerHTML='<h2 id="modalTitle">Nieuwe lessessie?</h2><p>De huidige ontdekkingen en de groepsnotitie worden gewist. Gebruik dit alleen voor een nieuwe leerling of groep.</p><label><input id="resetCheck" type="checkbox"> Ik ben de leerkracht en wil deze lessessie wissen.</label>';
 const reset=addButton('Wis voortgang en start opnieuw',()=>{if(!$('resetCheck').checked)return;try{localStorage.removeItem(KEY)}catch{}state=fresh();save();closeModal();render(true)},true);reset.disabled=true;$('modal').append(reset,addButton('Annuleren',teacher));$('resetCheck').onchange=()=>{reset.disabled=!$('resetCheck').checked};$('resetCheck').focus();
}
$('wind').onclick=()=>{state.sound=!state.sound;save();$('wind').textContent=state.sound?'Geluid uit':'Geluid aan';ambience()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet();else if(!docRunning)ambience()});
$('listen').onclick=readScene;
$('view').onclick=()=>{focusPlate=!focusPlate;$('frame').classList.toggle('focusPlate',focusPlate);$('view').textContent=focusPlate?'Terug naar het verhaal':'Bekijk plaat'};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('status').textContent='Volledig scherm is niet beschikbaar.'}};
document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Verkleinen':'Volledig scherm';fit()});
$('fullscreen').hidden=!document.fullscreenEnabled;$('teacher').onclick=teacher;
$('play').onclick=startFilm;$('skip').onclick=finishFilm;$('skipPlaying').onclick=finishFilm;
$('pause').onclick=pauseDocumentary;$('mute').onclick=muteDocumentary;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(inModal)closeModal();else if(focusPlate)resetPlateView();else if(state.phase==='film')finishFilm();else if(state.phase==='approach')returnStreet()}
 if(e.key==='Tab'&&inModal){const list=[...$('modal').querySelectorAll('button:not(:disabled),a,input,textarea,select,[tabindex="0"]')].filter(e=>e.getClientRects().length);if(!list.length)return;if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0].focus()}}
});
window.addEventListener('resize',()=>{fit();positionHotspots();$('bookPages')?.reflow?.()});$('plate').addEventListener('load',positionHotspots);
window.addEventListener('pageshow',()=>{load();render()});
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{const next=JSON.parse(e.newValue);if(validate(next)){state=next;render()}}catch{}}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(docRunning&&!docPaused)pauseDocumentary();else if(!docRunning)stopReading()}});
$('clip78').onclick=()=>$('file78').click();
$('file78').onchange=()=>{
 const file=$('file78').files[0];if(!file)return;
 const clip=document.createElement('video');clip.className='doc-image';clip.playsInline=true;
 const url=URL.createObjectURL(file);
 clip.onloadedmetadata=()=>{
  if(docRunning||state.phase!=='film'||!Number.isFinite(clip.duration)||!clip.videoWidth){URL.revokeObjectURL(url);$('filmStatus').textContent='Kies vóór de start een speelbare video.';return}
  if(movie78){URL.revokeObjectURL(movie78.src);movie78.remove()}
  movie78=clip;$('soldier').after(clip);
  DOC_SHOTS[3].text='James · Amerikaanse soldaat';DOC_SHOTS[4].at=13600+clip.duration*1000;
  DOC_DURATION=DOC_SHOTS[4].at+3300;$('docProgress').max=DOC_DURATION/1000;
  $('clip78').textContent='James · video gekozen';$('filmStatus').textContent='Deze video speelt alleen in dit tabblad.';
 };
 clip.onerror=()=>{URL.revokeObjectURL(url);$('filmStatus').textContent='Deze video kan niet afspelen. Kies een andere MP4 of WebM.'};
 clip.src=url;
};
watch79();load();render();



function detour78(s,n){
 const {image,row,pic}=branch78(s,n),q=thinkQuestion(s,state.choices);
 const p=$('panel'),reply=state.talk78?.[s.id],answered=reply===0||reply===1;
 const who=ROLES[s.role].name;
 const text=answered?'‘'+row[3+reply]+'’':'‘'+view78[pic]+'’';
 p.classList.add('talking');
 panelContent(who+' · Verbeeld gesprek',answered?'Mijn verhaal':'Kijk nog eens',text,true);
 const quote=document.createElement('div');quote.className='student-reply';
 quote.textContent=answered?'Jij vroeg terug — '+row[1+reply]:'Jij koos — '+q.a[n];
 p.querySelector('p').before(quote);
 const box=document.createElement('div');box.className='choices';
 if(answered)box.append(addButton('Verder op mijn route',()=>{if(state.scene===s.id)advance(0)},true));
 else{
 const hint=document.createElement('p');hint.className='remembered';hint.textContent='Geef hardop antwoord. Kies dan je tegenvraag.';p.append(hint);
 for(let i=0;i<2;i++)box.append(addButton(row[1+i],()=>{(state.talk78??={})[s.id]=i;save();render(true)}))
 }
 p.append(box);$('counter').hidden=true;
 setPlate(image,view78[pic]).then(()=>{fit();p.querySelector('h2')?.focus({preventScroll:true})})
}
