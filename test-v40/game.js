/* V40: één doorlopende reis, zonder terugkeer naar de start. */
'use strict';
const $=id=>document.getElementById(id);
const KEY='mesch1944-v40-journey';
const roots=['a-intro','b-intro','c-intro','d-intro'];
const opening='../test-v37/o-vogelvlucht.webp', street='../test-v37/o-dorpsstraat.webp';
const SOURCE='https://bel-memorial.org/documents/De_bevrijding_van_Eijsden-Margraten_in_september_1944.pdf';
let state=fresh();
let storageOK=true, reading=false, plateSeq=0, focusPlate=false, inModal=false, previousFocus=null, soundContext;
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function fresh(entryRole=null){return {version:1,phase:'film',entryRole,start:null,scene:null,visited:[],choices:[],clues:[],people:[],finished:false,groupNote:''}}
function entryRole(){if(!Number.isInteger(state.entryRole)||state.entryRole<0||state.entryRole>=roots.length)state.entryRole=Math.floor(Math.random()*roots.length);return state.entryRole;}
function validate(s){
 if(!s||s.version!==1||!['film','choose','arrival','scene','end'].includes(s.phase)||!Array.isArray(s.visited)||!Array.isArray(s.choices)||!Array.isArray(s.clues)||!Array.isArray(s.people))return false;
 if(s.phase==='film'||s.phase==='choose'||s.phase==='arrival')return s.start===null&&!s.visited.length&&!s.finished;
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
function setPlate(url,alt){
 const seq=++plateSeq,plate=$('plate');plate.alt=alt||'Historische reconstructie';
 if(plate.getAttribute('src')===url){plate.classList.remove('loading');return}
 plate.classList.add('loading');
 const img=new Image();
 img.onload=()=>{if(seq!==plateSeq)return;plate.src=url;requestAnimationFrame(()=>plate.classList.remove('loading'));};
 img.onerror=()=>{if(seq!==plateSeq)return;plate.src=street;plate.classList.remove('loading');$('status').textContent='Illustratie kon niet worden geladen. De tekst blijft beschikbaar.'};
 img.src=url;
}
function fit(){
 const p=$('panel'); if(p.hidden)return;p.style.fontSize='';
 const base=parseFloat(getComputedStyle(p).fontSize);
 for(let i=0;i<15&&p.scrollHeight>p.clientHeight+1;i++)p.style.fontSize=(base*(1-(i+1)*.025))+'px';
}
function chooseRole(n){
 if(!['arrival','choose'].includes(state.phase)||state.finished||!roots[n])return;
 state.start=n;state.phase='scene';state.scene=roots[n];state.visited=[roots[n]];state.people=[n];state.choices=[];state.clues=[];save();render(true);
}
function enterVillage(){if(!['arrival','choose'].includes(state.phase)||state.finished)return;chooseRole(entryRole())}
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
 stopReading();resetPlateView();
 const film=state.phase==='film',arrival=['arrival','choose'].includes(state.phase);$('cinema').hidden=!film;$('toolbar').hidden=film;$('panel').hidden=film||arrival;$('arrival').hidden=!arrival;$('legend').hidden=film;$('counter').hidden=film||arrival;
 if(film){setPlate(opening,'Verbeelde vogelvlucht boven Mesch');$('cover').hidden=false;$('film').hidden=true;$('filmTools').hidden=true;return}
 $('film').pause();$('film').hidden=true;
 $('view').hidden=arrival;$('listen').hidden=arrival;
 const p=$('panel'); p.className='panel';
 $('counter').innerHTML='';$('legend').textContent='Historische reconstructie · geen archieffoto';
 if(arrival){
  state.phase='arrival';entryRole();save();
  setPlate(street,'Verbeelde dorpsstraat van Mesch');
  p.innerHTML='';
  if(focus)$('walkIn').focus({preventScroll:true});
  return;
 }else if(state.phase==='scene'){
  const s=SCENES[state.scene],role=ROLES[s.role];
  setPlate(s.image,s.title);
  panelContent((s.context?s.context+' · ':'')+role.name,s.title,sceneBody(s),s.dialogue);
  if(s.sound==='steps'){const b=document.createElement('button');b.className='tool';b.textContent='♪ Luister naar de nagebootste stappen';b.onclick=playSteps;p.append(b);}
  const choices=document.createElement('div');choices.className='choices';s.options.forEach((o,index)=>choices.append(addButton(o.label,()=>respond(s,index),s.options.length===1)));p.append(choices);
  $('counter').innerHTML='<span>'+state.people.length+' '+(state.people.length===1?'perspectief':'perspectieven')+'</span><span>'+state.clues.length+' aanwijzing'+(state.clues.length===1?'':'en')+'</span>';
  // Preload just the possible next pictures, not the whole game.
  for(const o of s.options){if(SCENES[o.to]){const image=new Image();image.src=SCENES[o.to].image;}}
 }else{
  p.classList.add('endpanel');
  setPlate(opening,'Verbeelde vogelvlucht van Mesch');
  const role=ROLES[state.start];
  p.innerHTML='<span class="eyebrow">Mijn logboek · Reis afgerond</span><h2 tabindex="-1">Jij hebt een deel van het verhaal</h2><p class="endsub">Je ontmoette '+state.people.map(j=>escapeHtml(ROLES[j].name)).join(' en ')+'. Neem deze drie aanwijzingen mee naar je groep.</p><div class="evidence"></div><p class="question">'+escapeHtml(role.question)+'</p><p class="endsub">Vraag ook welke andere aanwijzing jouw klasgenoot verzamelde. Leg de verhalen naast elkaar.</p><div class="choices"></div>';
  const evidence=p.querySelector('.evidence');state.clues.forEach(c=>{const el=document.createElement('div');el.className='item';el.innerHTML='<small>'+escapeHtml(c.kind)+'</small>'+escapeHtml(c.text);evidence.append(el)});
  p.querySelector('.choices').append(addButton('Samen reconstrueren',group,true));
  $('counter').innerHTML='<span>✓ Reis afgerond</span>';
 }
 if(!storageOK){const n=document.createElement('p');n.className='notice';n.textContent='Opslaan is hier uitgeschakeld. Houd dit tabblad open.';p.append(n)}
 requestAnimationFrame(()=>{fit();if(focus){const h=p.querySelector('h1,h2');if(h)h.focus({preventScroll:true})}});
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
function finishFilm(){if(state.phase!=='film')return;$('film').pause();state.phase='arrival';entryRole();save();render(true)}
function startFilm(){
 if(state.phase!=='film')return; const film=$('film');$('cover').hidden=true;film.hidden=false;$('filmTools').hidden=false;film.muted=false;film.play().catch(filmError);
}
function filmError(){if(state.phase!=='film')return;$('cover').hidden=false;$('film').hidden=true;$('filmTools').hidden=true;$('filmStatus').textContent='De film is nu niet beschikbaar. Je kunt direct naar het dorp.'}
function modal(title,html){
 previousFocus=document.activeElement;inModal=true;stopReading();$('overlay').hidden=false;$('modal').innerHTML='<button class="tool" id="modalClose">Sluiten ×</button><h2 id="modalTitle">'+escapeHtml(title)+'</h2>'+html;$('modalClose').onclick=closeModal;$('modalClose').focus();
}
function closeModal(){inModal=false;$('overlay').hidden=true;if(previousFocus?.isConnected)previousFocus.focus()}
function group(){
 if(!state.finished)return;
 modal('Samen reconstrueren','<p>Lees je eigen aanwijzingen voor. Vraag een klasgenoot wat die heeft gevonden. Je hoeft geen andere route te spelen.</p><p><strong>'+escapeHtml(ROLES[state.start].question)+'</strong></p><label for="other">Wat ontdekte je klasgenoot? Schrijf samen een korte conclusie.</label><textarea id="other" rows="3" maxlength="400" placeholder="Mijn klasgenoot vertelde…">'+escapeHtml(state.groupNote||'')+'</textarea><p class="warning">Vergelijk: wat stond in een bron en wat was alleen zichtbaar in een reconstructie?</p>');
 const ta=$('other');ta.oninput=()=>{state.groupNote=ta.value;save()};
 $('modal').append(addButton('Bewaar en terug naar mijn logboek',closeModal,true));
}
function teacher(){
 modal('Voor de leerkracht','<p>Laat ieder kind één reis maken. Wissel daarna in groepjes de drie eigen aanwijzingen uit; samen ontstaat een vollediger verhaal.</p><p><strong>Bron:</strong> Stichting Eijsdens Verleden, <em>De bevrijding van Eijsden-Margraten in september 1944</em>, blz. 83–85. <a href="'+SOURCE+'" target="_blank" rel="noopener">Open de publicatie ↗</a></p><p>De schoolgevel is gebaseerd op foto EV 7097; de cafégevel op een latere foto. Alle spelplaten en dialogen zijn reconstructies. James en het Duitse personage zijn bedacht of samengesteld. Exacte inrichting, looproutes, gevoelens en individuele identiteit zijn niet bewezen.</p><p class="warning">Alleen voor een volgende lessessie: reset wist de huidige reis en de gezamenlijke notitie op dit apparaat.</p>');
 $('modal').append(addButton('Nieuwe lessessie starten (reset)',confirmReset));
}
function confirmReset(){
 $('modal').innerHTML='<h2 id="modalTitle">Nieuwe lessessie?</h2><p>De huidige ontdekkingen en de groepsnotitie worden gewist. Gebruik dit alleen voor een nieuwe leerling of groep.</p><label><input id="resetCheck" type="checkbox"> Ik ben de leerkracht en wil deze lessessie wissen.</label>';
 const reset=addButton('Wis voortgang en start opnieuw',()=>{if(!$('resetCheck').checked)return;try{localStorage.removeItem(KEY)}catch{}state=fresh(((state.start??state.entryRole??Math.floor(Math.random()*roots.length))+1)%roots.length);save();closeModal();render(true)},true);reset.disabled=true;$('modal').append(reset,addButton('Annuleren',teacher));$('resetCheck').onchange=()=>{reset.disabled=!$('resetCheck').checked};$('resetCheck').focus();
}
$('walkIn').onclick=enterVillage;
$('listen').onclick=readScene;
$('view').onclick=()=>{focusPlate=!focusPlate;$('frame').classList.toggle('focusPlate',focusPlate);$('view').textContent=focusPlate?'Terug naar het verhaal':'Bekijk plaat'};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('status').textContent='Volledig scherm is niet beschikbaar.'}};
document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Verkleinen':'Volledig scherm';fit()});
$('fullscreen').hidden=!document.fullscreenEnabled;$('teacher').onclick=teacher;
$('play').onclick=startFilm;$('skip').onclick=finishFilm;$('skipPlaying').onclick=finishFilm;$('film').onended=finishFilm;$('film').onerror=filmError;
$('pause').onclick=()=>{if($('film').paused)$('film').play().catch(filmError);else $('film').pause()};
$('film').onplay=()=>{$('pause').textContent='Pauze'};$('film').onpause=()=>{$('pause').textContent='Verder'};
$('mute').onclick=()=>{$('film').muted=!$('film').muted;$('mute').textContent=$('film').muted?'Geluid aan':'Geluid uit'};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(inModal)closeModal();else if(focusPlate)resetPlateView();else if(state.phase==='film')finishFilm()}
 if(e.key==='Tab'&&inModal){const list=[...$('modal').querySelectorAll('button:not(:disabled),a,input,textarea')];if(!list.length)return;if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0].focus()}}
});
window.addEventListener('resize',fit);
window.addEventListener('pageshow',()=>{load();render()});
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{const next=JSON.parse(e.newValue);if(validate(next)){state=next;render()}}catch{}}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopReading();$('film').pause()}});
load();render();

function respond(s,index){
 const reply=REPLIES[s.id]?.[index];
 if(!reply){advance(index);return;}
 stopReading();
 const p=$('panel');
 p.querySelector('.choices').remove();
 const line=document.createElement('p');line.className='dialogue reply';line.textContent='‘'+reply+'’';p.append(line);
 const next=document.createElement('div');next.className='choices';next.append(addButton('Ga verder',()=>advance(index),true));p.append(next);fit();next.querySelector('button').focus();
}
