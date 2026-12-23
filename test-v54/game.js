/* V54: filmische proloog; anonieme activiteit in de beginplaat; hoofdpersonen pas bij de ontmoeting. */
'use strict';
const $=id=>document.getElementById(id);
const KEY='mesch1944-v54-journey';
const roots=['a-intro','b-intro','c-intro','d-intro'];
const opening='../test-v37/o-vogelvlucht.webp', street='beelden/dorpsstraat.webp';
const LIVING_PLATES=new Set([street,'../test-v50/beelden/school-eerste-contact.webp','../test-v50/beelden/cafe-bevrijding.webp','../test-v50/beelden/cafe-opruimen.webp','../test-v50/beelden/dorpshart.webp','../test-v50/beelden/dorpsrand.webp','../test-v50/beelden/opmars-straat.webp','../test-v50/beelden/overnachting.webp','../test-v50/beelden/cafe-ingang.webp','../test-v50/beelden/meester-ontmoeting.webp','../test-v44/cafe-bezetting.webp','../test-v50/beelden/cafe-gewoon.webp','../test-v50/beelden/cafe-verzorging.webp','../test-v50/beelden/cafe-bedden.webp','../test-v50/beelden/cafe-ruimte-herstel.webp','../test-v44/schoolwoning-avond.webp']);
const SOURCE='https://bel-memorial.org/documents/De_bevrijding_van_Eijsden-Margraten_in_september_1944.pdf';
let state=fresh();
let storageOK=true, reading=false, plateSeq=0, focusPlate=false, inModal=false, previousFocus=null, soundContext;
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function fresh(){return {version:2,phase:'film',approach:null,start:null,scene:null,visited:[],choices:[],clues:[],people:[],finished:false,groupNote:''}}
function validate(s){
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
function setPlate(url,alt){
 const seq=++plateSeq,plate=$('plate'),frame=$('frame');
 plate.classList.remove('living-enter');
 const finish=()=>{if(seq!==plateSeq)return false;plate.classList.remove('loading');frame.classList.remove('loading-scene');positionHotspots();return true};
 if(plate.getAttribute('src')===url&&plate.complete&&plate.naturalWidth){
  plate.alt=alt||'Historische reconstructie';finish();return Promise.resolve(true);
 }
 frame.classList.add('loading-scene');plate.classList.add('loading');
 const timeout=new Promise((_,reject)=>setTimeout(()=>reject(Error('Beeld laden duurt te lang')),8000));
 return Promise.race([preparePlate(url),timeout]).then(()=>{
  if(seq!==plateSeq)return false;
  plate.src=url;plate.alt=alt||'Historische reconstructie';
  if(LIVING_PLATES.has(url))plate.classList.add('living-enter');
  return finish();
 }).catch(()=>{
  if(seq!==plateSeq)return false;
  plate.src=street;plate.alt='Verbeelde dorpsstraat van Mesch';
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
  b.onclick=()=>{if(state.scene===s.id&&!$('frame').classList.contains('loading-scene'))advance(h.option)};
  layer.append(b);
 }
 positionHotspots();
}
function fit(){
 const p=$('panel'); if(p.hidden)return;p.style.fontSize='';
 const base=parseFloat(getComputedStyle(p).fontSize);
 for(let i=0;i<18&&p.scrollHeight>p.clientHeight+1;i++)p.style.fontSize=Math.max(11,base*(1-(i+1)*.027))+'px';
}
const DESTINATIONS=[
 {key:'school',label:'Schoolwoning',x:14,y:28},
 {key:'cafe',label:'Café Van Hoven',x:87,y:45},
 {key:'edge',label:'Dorpsrand',x:55,y:54}
];
function approachPlace(key){
 if(!Object.hasOwn(APPROACHES,key)||state.finished)return;
 if(state.phase==='arrival'){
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
function sceneBody(s){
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
 if(film){setPlate(opening,'Verbeelde vogelvlucht boven Mesch');stopDocumentary();$('cover').hidden=false;$('documentary').hidden=true;$('filmTools').hidden=true;return}
 stopDocumentary();$('documentary').hidden=true;
 $('view').hidden=arrival;$('listen').hidden=arrival;
 const p=$('panel'); p.className='panel';
 $('counter').innerHTML='';$('legend').textContent='Historische reconstructie · geen archieffoto';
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
  const s=SCENES[state.scene],role=ROLES[s.role];
  plateReady=setPlate(s.image,s.title);
  p.classList.toggle('talking',!!s.dialogue);
  panelContent([s.context,s.dialogue?role.name:(s.place||role.where)].filter(Boolean).join(' · '),s.title,sceneBody(s),s.dialogue);
  if(s.reply){
   const last=state.choices.at(-1),prior=last&&SCENES[last.scene];
   if(prior?.options.length===2){
    const quote=document.createElement('div');quote.className='student-reply';quote.innerHTML='<small>Jij</small>'+escapeHtml(prior.options[last.option].label);p.querySelector('p').before(quote);
   }
  }
  if(s.hotspots?.length){addHotspots(s);const hint=document.createElement('p');hint.className='hot-hint';hint.textContent='Tik op een detail in de plaat of kies hieronder.';p.append(hint);}
  if(s.sound==='steps'){const b=document.createElement('button');b.className='tool';b.textContent='♪ Luister naar de nagebootste stappen';b.onclick=playSteps;p.append(b);}
  if(s.source){const sourceButton=document.createElement('button');sourceButton.className='tool source-card';sourceButton.textContent='Bronnotitie · '+s.source.title;sourceButton.onclick=()=>showSource(s.source);p.append(sourceButton)}
  const choices=document.createElement('div');choices.className='choices';s.options.forEach((o,index)=>choices.append(addButton(o.label,()=>{if(state.scene===s.id&&!$('frame').classList.contains('loading-scene'))advance(index)},s.options.length===1)));p.append(choices);
  $('counter').hidden=false;
  $('counter').innerHTML='<span>'+state.visited.length+' / 24 · '+state.clues.length+' / 3 aanwijzingen</span>';
  // Preload just the possible next pictures, not the whole game.
  for(const o of s.options){if(SCENES[o.to])preparePlate(SCENES[o.to].image).catch(()=>{});}
 }else{
  p.classList.add('endpanel');
  plateReady=setPlate(opening,'Verbeelde vogelvlucht van Mesch');
  const role=ROLES[state.start];
  p.innerHTML='<span class="eyebrow">Mijn logboek · Reis afgerond</span><h2 tabindex="-1">Jij hebt een deel van het verhaal</h2><p class="endsub">Jouw onderzoek: '+escapeHtml(role.theme)+'. Neem deze drie aanwijzingen mee naar je groep.</p><p class="encounters">Ontmoetingen: '+state.people.map(n=>escapeHtml(ROLES[n].name)).join(' · ')+'</p><div class="evidence"></div><p class="question">'+escapeHtml(role.question)+'</p><p class="endsub">Vraag klasgenoten naar hun andere onderzoek. Leg de verhalen naast elkaar.</p><div class="choices"></div>';
  const evidence=p.querySelector('.evidence');state.clues.forEach(c=>{const el=document.createElement('div');el.className='item';el.innerHTML='<small>'+escapeHtml(c.kind)+'</small>'+escapeHtml(c.text);evidence.append(el)});
  p.querySelector('.choices').append(addButton('Samen reconstrueren',group,true));
  $('counter').innerHTML='<span>✓ Reis afgerond</span>';
 }
 if(!storageOK){const n=document.createElement('p');n.className='notice';n.textContent='Opslaan is hier uitgeschakeld. Houd dit tabblad open.';p.append(n)}
 plateReady.then(ok=>{if(ok)requestAnimationFrame(()=>{fit();if(focus){const h=p.querySelector('h1,h2');if(h)h.focus({preventScroll:true})}})});
}
function stopReading(){if('speechSynthesis' in window)window.speechSynthesis.cancel();reading=false;$('listen').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zM16 8q5 4 0 8M19 5q8 7 0 14"/></svg> Luister'}
function readScene(){
 if(reading){stopReading();return}
 if(!('speechSynthesis' in window)){$('status').textContent='Voorlezen is niet beschikbaar in deze browser.';return}
 const p=$('panel');const utterance=new SpeechSynthesisUtterance(p.innerText);utterance.lang='nl-NL';utterance.rate=.92;
 utterance.onend=utterance.onerror=()=>{reading=false;stopReading()};reading=true;$('listen').textContent='Stop voorlezen';speechSynthesis.speak(utterance);
}
function playSteps(){
 try{
  soundContext ||= new (window.AudioContext||window.webkitAudioContext)();soundContext.resume();const now=soundContext.currentTime;
  [0,.48,1.05].forEach((delay,i)=>{const osc=soundContext.createOscillator(),gain=soundContext.createGain();osc.type='triangle';osc.frequency.setValueAtTime(82+i*9,now+delay);osc.frequency.exponentialRampToValueAtTime(35,now+delay+.12);gain.gain.setValueAtTime(.0001,now+delay);gain.gain.exponentialRampToValueAtTime(.22,now+delay+.018);gain.gain.exponentialRampToValueAtTime(.0001,now+delay+.17);osc.connect(gain);gain.connect(soundContext.destination);osc.start(now+delay);osc.stop(now+delay+.19)})
 }catch{$('status').textContent='Geluid is niet beschikbaar.'}
}
const DOC_DURATION=25000;
const DOC_SHOTS=[
 {at:0, image:'aerial', title:'12 september 1944', text:'Twaalf september negentien vierenveertig. Mesch, een dorp in Zuid-Limburg. Deze dag verandert het gewone leven.'},
 {at:10000, image:'street', title:'Een dorp, verschillende verhalen', text:'De bevrijding verandert het dagelijks leven. Wat er gebeurde, beleefde niet iedereen op dezelfde manier.'},
 {at:18000, image:'street', title:'Ontdek hun verhalen', text:'Iedereen heeft zijn eigen verhaal. Loop het dorp in en ontdek wat mensen hier meemaakten.'}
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
 const c=DOC_SHOTS[index];docShot=index;
 $('docAerial').classList.toggle('active',c.image==='aerial');
 $('docStreet').classList.toggle('active',c.image==='street');
 $('docTitle').textContent=c.title;$('docSubtitle').textContent=c.text;
 speakDocumentary(c.text);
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
 if(docRaf)cancelAnimationFrame(docRaf);
 docRaf=0;docRunning=false;docPaused=false;docStamp=0;docShot=-1;
 $('documentary').classList.remove('paused');
 $('docAerial').classList.remove('active');$('docStreet').classList.remove('active');
 if('speechSynthesis' in window)speechSynthesis.cancel();
}
function finishFilm(){
 if(state.phase!=='film')return;
 stopDocumentary();state.phase='arrival';state.approach=null;save();render(true)
}
function startFilm(){
 if(state.phase!=='film'||docRunning)return;
 $('cover').hidden=true;$('documentary').hidden=false;$('filmTools').hidden=false;
 docElapsed=0;docStamp=0;docShot=-1;docRunning=true;docPaused=false;docMuted=false;
 $('pause').textContent='Pauze';$('mute').textContent='Vertelstem uit';$('docProgress').value=0;
 docShow(0);docRaf=requestAnimationFrame(tickDocumentary);
 // Preload the full street bitmap for the seamless interactive arrival.
 preparePlate(street).catch(()=>{});
}
function pauseDocumentary(){
 if(!docRunning)return;
 docPaused=!docPaused;$('documentary').classList.toggle('paused',docPaused);
 if(docPaused){if(docRaf)cancelAnimationFrame(docRaf);docStamp=0;if('speechSynthesis' in window)speechSynthesis.pause();}
 else{docStamp=0;if('speechSynthesis' in window)speechSynthesis.resume();docRaf=requestAnimationFrame(tickDocumentary);}
 $('pause').textContent=docPaused?'Verder':'Pauze';
}
function muteDocumentary(){
 docMuted=!docMuted;$('mute').textContent=docMuted?'Vertelstem aan':'Vertelstem uit';
 if('speechSynthesis' in window){speechSynthesis.cancel();if(!docMuted&&!docPaused&&docShot>=0)speakDocumentary(DOC_SHOTS[docShot].text)}
}
function modal(title,html){
 previousFocus=document.activeElement;inModal=true;stopReading();$('overlay').hidden=false;$('modal').innerHTML='<button class="tool" id="modalClose">Sluiten ×</button><h2 id="modalTitle">'+escapeHtml(title)+'</h2>'+html;$('modalClose').onclick=closeModal;$('modalClose').focus();
}
function closeModal(){inModal=false;$('overlay').hidden=true;if(previousFocus?.isConnected)previousFocus.focus()}
function showSource(src){
 modal(src.title,'<p class="eyebrow">Bronnotitie · geen scan</p><p>'+escapeHtml(src.text)+'</p><p class="warning">'+escapeHtml(src.ref)+'</p>'+(src.link?'<p><a href="'+SOURCE+'" target="_blank" rel="noopener">Open de oorspronkelijke publicatie ↗</a></p>':''));
}
function group(){
 if(!state.finished)return;
 modal('Samen reconstrueren','<p>Leg de vier onderzoeken bij elkaar: schuilen, herstel, ontmoeting en bezetting. Lees om de beurt je drie aanwijzingen voor.</p><p><strong>'+escapeHtml(MAIN_QUESTION)+'</strong></p><p>Jouw deel: '+escapeHtml(ROLES[state.start].question)+'</p><label for="other">Gebruik aanwijzingen uit verschillende routes. Wat gebeurde er en wat weten we over de verschillende belevingen?</label><textarea id="other" rows="3" maxlength="1200" placeholder="Onze gezamenlijke conclusie…">'+escapeHtml(state.groupNote||'')+'</textarea><p class="warning">Vergelijk: wat stond in een bron en wat was alleen zichtbaar in een reconstructie?</p>');
 const ta=$('other');ta.oninput=()=>{state.groupNote=ta.value;save()};
 $('modal').append(addButton('Bewaar en terug naar mijn logboek',closeModal,true));
}
function teacher(){
 modal('Voor de leerkracht','<p>Laat ieder kind één reis maken. Vorm groepjes met alle vier de thema’s. Laat leerlingen in de dorpsstraat een verschillende bestemming kiezen. Bij het café is ook een terugblik naar de bezetting beschikbaar. Iedere reis telt 24 scènes en vijf onderzoekkeuzes; de vierde keuze bepaalt de tweede ontmoeting en het verdere onderzoek. Leg de drie aanwijzingen per leerling bij elkaar en beantwoord de gezamenlijke hoofdvraag.</p><p><strong>Hoofdvraag:</strong> '+escapeHtml(MAIN_QUESTION)+'</p><p><strong>Bron:</strong> Stichting Eijsdens Verleden, <em>De bevrijding van Eijsden-Margraten in september 1944</em>, blz. 83–85. <a href="'+SOURCE+'" target="_blank" rel="noopener">Open de publicatie ↗</a></p><p>De schoolgevel is gebaseerd op foto EV 7097; de cafégevel op een latere foto. Alle spelplaten en dialogen zijn reconstructies. De datering van de schoolfoto is niet vastgesteld; de caféfoto is van later. De precieze gevels uit 1944 zijn dus nog niet bewezen. James en het Duitse personage zijn bedacht of samengesteld. Exacte inrichting, looproutes, gevoelens en individuele identiteit zijn niet bewezen. De gesprekken zijn verbeeld; klikbare details dienen als onderzoeksvragen, niet als authentieke bewijsstukken.</p><p class="warning">Alleen voor een volgende lessessie: reset wist de huidige reis en de gezamenlijke notitie op dit apparaat.</p>');
 const gallery=document.createElement('a');gallery.href='../test-v50/beeldatelier.html';gallery.target='_blank';gallery.rel='noopener';gallery.textContent='Bekijk de vernieuwde illustraties';const gp=document.createElement('p');gp.append(gallery);$('modal').append(gp,addButton('Nieuwe lessessie starten (reset)',confirmReset));
}
function confirmReset(){
 $('modal').innerHTML='<h2 id="modalTitle">Nieuwe lessessie?</h2><p>De huidige ontdekkingen en de groepsnotitie worden gewist. Gebruik dit alleen voor een nieuwe leerling of groep.</p><label><input id="resetCheck" type="checkbox"> Ik ben de leerkracht en wil deze lessessie wissen.</label>';
 const reset=addButton('Wis voortgang en start opnieuw',()=>{if(!$('resetCheck').checked)return;try{localStorage.removeItem(KEY)}catch{}state=fresh();save();closeModal();render(true)},true);reset.disabled=true;$('modal').append(reset,addButton('Annuleren',teacher));$('resetCheck').onchange=()=>{reset.disabled=!$('resetCheck').checked};$('resetCheck').focus();
}
$('listen').onclick=readScene;
$('view').onclick=()=>{focusPlate=!focusPlate;$('frame').classList.toggle('focusPlate',focusPlate);$('view').textContent=focusPlate?'Terug naar het verhaal':'Bekijk plaat'};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('status').textContent='Volledig scherm is niet beschikbaar.'}};
document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Verkleinen':'Volledig scherm';fit()});
$('fullscreen').hidden=!document.fullscreenEnabled;$('teacher').onclick=teacher;
$('play').onclick=startFilm;$('skip').onclick=finishFilm;$('skipPlaying').onclick=finishFilm;
$('pause').onclick=pauseDocumentary;$('mute').onclick=muteDocumentary;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(inModal)closeModal();else if(focusPlate)resetPlateView();else if(state.phase==='film')finishFilm();else if(state.phase==='approach')returnStreet()}
 if(e.key==='Tab'&&inModal){const list=[...$('modal').querySelectorAll('button:not(:disabled),a,input,textarea')];if(!list.length)return;if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0].focus()}}
});
window.addEventListener('resize',()=>{fit();positionHotspots()});$('plate').addEventListener('load',positionHotspots);
window.addEventListener('pageshow',()=>{load();render()});
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{const next=JSON.parse(e.newValue);if(validate(next)){state=next;render()}}catch{}}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(docRunning&&!docPaused)pauseDocumentary();else if(!docRunning)stopReading()}});
load();render();


