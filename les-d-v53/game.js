/* V53: één doorlopende reis, zonder terugkeer naar de start. */
'use strict';
const $=id=>document.getElementById(id);
const KEY='mesch1944-v53-journey';
const roots=['a-intro','b-intro','c-intro','d-intro'];
const opening='assets/o-vogelvlucht.webp', street='assets/o-dorpsstraat.webp';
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
  visited.push(id);if(!['remember','freedom','steen','margraten','thuiskomst','winter'].includes(id)&&!people.includes(scene.role))people.push(scene.role);
  const item=scene.options[choice.option];if(item.clue)clues.push(item.clue);id=item.to;
 }
 if(id!=='finish'){if(!SCENES[id])return false;visited.push(id);if(!['remember','freedom','steen','margraten','thuiskomst','winter'].includes(id)&&!people.includes(SCENES[id].role))people.push(SCENES[id].role)}
 if(JSON.stringify(visited)!==JSON.stringify(s.visited)||JSON.stringify(people)!==JSON.stringify(s.people)||JSON.stringify(clues)!==JSON.stringify(s.clues))return false;
 return id==='finish'?s.finished===true&&s.phase==='end'&&s.scene===null:s.finished===false&&s.phase==='scene'&&s.scene===id;
}
function load(){
 try{localStorage.setItem(KEY+'-check','1');localStorage.removeItem(KEY+'-check');const raw=localStorage.getItem(KEY);if(raw){const saved=JSON.parse(raw);if(validate(saved)){state=saved;return}}}catch{storageOK=false}
}
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true}catch{storageOK=false}
}
const tones=new Map();
function lighting(filter,files){
 for(const file of files.split(' ')){
 const key='assets/'+file+'.webp';
 const url=typeof pictures==='undefined'?key:pictures[key];
 if(!url||tones.has(url))throw Error(key);
 tones.set(url,filter);
 }
}
lighting('none','gesprek-2-0 gesprek-3-1 gesprek-0-0 gesprek-3-0 a-avondraam a-deken a-nacht c-briefdicht c-kaars nacht plaat-33-2 freedom steen margraten thuiskomst dday winter');
lighting('url(#cloud)','o-dorpsstraat a-buiten c-meester c-dorp handdruk route-3 plaat-33-0 plaat-33-1 plaat-33-3 b-deuropen plaat-31-3');
lighting('url(#soft)','c-boomgaard gesprek-2-1 o-vogelvlucht a-kier a-raam a-trap b-herstel b-kopje b-ruimte b-schaar b-schrobben b-verband brief cafe d-kast d-stoelen d-zorg gesprek-0-1 gesprek-1-0 gesprek-1-1 remember');

function setPlate(url,alt){
 const seq=++plateSeq,plate=$('plate');plate.alt=alt||'Historische reconstructie';
 if(plate.getAttribute('src')===url){plate.classList.remove('loading');return}
 plate.classList.add('loading');
 const img=new Image();
 img.onload=()=>{if(seq!==plateSeq)return;plate.style.filter=tones.get(url)||'none';plate.src=url;plate.classList.remove('loading');};
 img.onerror=()=>{if(seq!==plateSeq)return;plate.style.filter=tones.get(street)||'none';plate.src=street;plate.classList.remove('loading');$('status').textContent='Illustratie kon niet worden geladen. De tekst blijft beschikbaar.'};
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
 else{state.scene=o.to;state.visited.push(o.to);const role=SCENES[o.to].role;if(!['remember','freedom','steen','margraten','thuiskomst','winter'].includes(o.to)&&!state.people.includes(role))state.people.push(role);}
 save();render(true);
}
function sceneBody(s){
 if(state.reply?.id===s.id)return state.reply.response;
 const callback={"a-return":["‘Jij hoorde het ook boven.","‘Jij bleef bij me."],"b-return":["‘Weet je nog, die buurman?","‘Bedankt voor je hulp."],"c-return":["‘Ik moest lachen om je tip.","‘Ik heb even gewacht."],"d-return":["Je vroeg naar de gasten.","Je vroeg naar de bewoners."]}[s.id]
 if(callback){
 const id=s.id[0]+'-talk',first=state.exchanges?.[id]?.label===answers[id][0][0]
 return callback[first?0:1]+' '+({'a-return':'Ik wilde kijken, maar ook bij mama blijven. Wat zou jij doen?’','b-return':'De tafel staat weer goed. Wat zou jij nu doen?’','c-return':'Zou dat meisje ons al gezien hebben?’','d-return':'De soldaat loopt weg. Wat vraag je straks aan de familie?'})[s.id]
 }
 if(s.id==='db-path')return state.exchanges?.['d-return']?.label==='Wat vond u in de zaal?'?'Je stelt je vraag. ‘Wat ik vond? Kom maar even mee. Ik weet nog precies waar ik stond toen ik het zag.’':'‘Wanneer het weer als ons café voelde?’ Ze kijkt de zaal in. ‘Dat duurde langer dan ik dacht. Zal ik je vertellen waarom?’';
 if(s.id==='winter')return (state.start%2===0?'In Mesch was het gezin al bevrijd. ':'In Mesch kon de cafédeur weer open. ')+s.body;
 if(s.id==='remember')return (state.visited.includes('steen')?'Een naam bij een huis.':'Een naam op een muur.')+' '+s.body;
 if(s.id==='thuiskomst')return (state.start%2===0?'In Mesch sliep een gezin in de kelder. ':'In Mesch kon de familie haar café weer in. ')+s.body;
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
 if(state.phase==='choose'){
 $('arrival').hidden=true;p.hidden=false;setPlate('assets/dday.webp','Landing in Normandië')
 panelContent('6 juni 1944 · Frankrijk','D-Day','Britse, Amerikaanse en Canadese soldaten landen met andere geallieerden in Normandië. De opmars kost maanden. Wanneer bereiken ze Zuid-Limburg?')
 p.append(addButton('Naar Mesch · 12 september',()=>{state.phase='arrival';save();render(true)},true));requestAnimationFrame(fit);return
 }
 if(arrival){
  state.phase='arrival';entryRole();save();
  setPlate(street,'Verbeelde dorpsstraat van Mesch');
  p.innerHTML='';
  if(focus)$('walkIn').focus({preventScroll:true});
  return;
 }else if(state.phase==='scene'){
  const s=SCENES[state.scene],role=ROLES[s.role];
  setPlate(s.image,s.title);
  panelContent(s.caption|| (s.id==='remember'?'4 mei · Vandaag':s.id==='freedom'?'5 mei · Vandaag':(s.dialogue?'Verbeeld gesprek · ':'')+role.name),s.title,sceneBody(s),s.dialogue);
  if(['winter','db-next','b-cup'].includes(s.id)){const b=document.createElement('button'),cup=s.id!=='winter';b.className='tool';b.textContent=cup?'♪ Kopje op tafel':'♪ Winterwind';b.onclick=()=>{b.disabled=true;playDetail(cup);setTimeout(()=>b.disabled=false,cup?500:4000)};p.append(b)}
  if(s.sound==='steps'){const b=document.createElement('button');b.className='tool';b.textContent='♪ Luister naar de nagebootste stappen';b.onclick=playSteps;p.append(b);}
  const choices=document.createElement('div');choices.className='choices';if(answers[s.id]&&state.reply?.id!==s.id)replyButtons(s,choices);else s.options.forEach((o,index)=>choices.append(addButton(o.label,()=>advance(index),s.options.length===1)));p.append(choices);
  $('counter').innerHTML='<span>'+state.people.length+' '+(state.people.length===1?'perspectief':'perspectieven')+'</span><span>'+state.clues.length+' aanwijzing'+(state.clues.length===1?'':'en')+'</span>';
  // Preload just the possible next pictures, not the whole game.
  for(const o of s.options){if(SCENES[o.to]){const image=new Image();image.src=SCENES[o.to].image;}}
 }else{
  p.classList.add('endpanel');
  setPlate(opening,'Verbeelde vogelvlucht van Mesch');
  const role=ROLES[state.start];
  p.innerHTML='<span class="eyebrow">Mijn logboek · Reis afgerond</span><h2 tabindex="-1">Jij hebt een deel van het verhaal</h2><p class="endsub">Je ontmoette '+state.people.map(j=>escapeHtml(ROLES[j].name)).join(' en ')+'. Neem deze drie aanwijzingen mee naar je groep.</p><div class="evidence"></div><p class="question">'+escapeHtml(role.question)+'</p><p class="endsub">Jouw code · '+own()+' · Zoek een andere plek.</p><div class="choices"></div>';
  const evidence=p.querySelector('.evidence');state.clues.forEach(c=>{const el=document.createElement('div');el.className='item';el.innerHTML='<small>'+escapeHtml(c.kind)+(c.source?' · blz. 83–85':'')+'</small>'+escapeHtml(c.text);evidence.append(el)});
  p.querySelector('.choices').append(addButton('Samen verder · Les D',group,true));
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
function playDetail(cup){
 try{
  soundContext ||= new (window.AudioContext||window.webkitAudioContext)()
  const ctx=soundContext,t=ctx.currentTime
  ctx.resume()
  if(cup){
   for(const [hz,vol,decay] of [[190,.055,.09],[1120,.023,.24],[2245,.011,.32],[3350,.005,.14]]){
    const o=ctx.createOscillator(),g=ctx.createGain()
    o.frequency.value=hz
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.003);g.gain.exponentialRampToValueAtTime(.00001,t+decay)
    o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+decay+.01)
   }
  }else{
   const b=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),data=b.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain()
   src.buffer=b;f.type='lowpass';f.Q.value=1.2
   for(const [at,hz,vol] of [[0,250,0],[1.3,630,.19],[2,350,.09],[2.65,490,.15],[3.95,240,0]]){
    f.frequency.linearRampToValueAtTime(hz,t+at);g.gain.linearRampToValueAtTime(vol,t+at)
   }
   src.connect(f);f.connect(g);g.connect(ctx.destination);src.start(t)
  }
 }catch{$('status').textContent='Geluid is niet beschikbaar.'}
}
function playSteps(){
 try{
  soundContext ||= new (window.AudioContext||window.webkitAudioContext)();soundContext.resume();const now=soundContext.currentTime;
  [0,.48,1.05].forEach((delay,i)=>{const osc=soundContext.createOscillator(),gain=soundContext.createGain();osc.type='triangle';osc.frequency.setValueAtTime(82+i*9,now+delay);osc.frequency.exponentialRampToValueAtTime(35,now+delay+.12);gain.gain.setValueAtTime(.0001,now+delay);gain.gain.exponentialRampToValueAtTime(.22,now+delay+.018);gain.gain.exponentialRampToValueAtTime(.0001,now+delay+.17);osc.connect(gain);gain.connect(soundContext.destination);osc.start(now+delay);osc.stop(now+delay+.19)})
 }catch{$('status').textContent='Geluid is niet beschikbaar.'}
}
function finishFilm(){if(state.phase!=='film')return;$('film').pause();state.phase='choose';entryRole();save();render(true)}
function startFilm(){
 if(state.phase!=='film')return; const film=$('film');$('cover').hidden=true;film.hidden=false;$('filmTools').hidden=false;film.muted=false;film.play().catch(filmError);
}
function filmError(){if(state.phase!=='film')return;$('cover').hidden=false;$('film').hidden=true;$('filmTools').hidden=true;$('filmStatus').textContent='De film is nu niet beschikbaar. Je kunt direct naar het dorp.'}
function modal(title,html){
 previousFocus=document.activeElement;inModal=true;stopReading();$('overlay').hidden=false;$('modal').innerHTML='<button class="tool" id="modalClose">Sluiten ×</button><h2 id="modalTitle">'+escapeHtml(title)+'</h2>'+html;$('modalClose').onclick=closeModal;$('modalClose').focus();
}
function closeModal(){inModal=false;$('overlay').hidden=true;if(previousFocus?.isConnected)previousFocus.focus()}
const lesson='https://sites.google.com/view/wereldoorlogen/homepage/les-d-8-bevrijding-herinneringen-en-stolpersteine';
const pages=[
 ['Samen reconstrueren','Wissel een aanwijzing uit met iemand die op de andere plek begon. Benoem ook één detail dat de schilder bedacht.','Wat veranderde er bij de school en in het café?'],
 ['Niet overal tegelijk','In Mesch kwam de bevrijding in september 1944. Elders in Nederland moesten mensen nog maanden wachten. Tijdens de Hongerwinter was er in het westen grote voedselnood.','Waarom kon de ene familie feestvieren terwijl een andere nog in gevaar was?'],
 ['Wie kwam er terug?','Sommige mensen kwamen uit een kamp of van een onderduikadres terug en misten familie of hadden geen huis meer.','Wat kon de bevrijding voor iemand betekenen die zo thuiskwam?'],
 ['Een naam in de stoep','Een Stolperstein is een steen met een messing plaatje. De naam herinnert aan iemand die door de nazi’s werd vervolgd. De steen ligt vaak bij een vroegere woning.','Wat vertelt die plek je over een leven? Wat wil je nog weten over die persoon?'],
 ['Jullie onderzoek','Gebruik de drie vragen van jullie onderzoekskaart in de klas. Bedenk daarnaast een eigen vraag. Kies een onderwerp van de lespagina.','Welke historische vraag willen jullie zelf onderzoeken?'],
 ['Zoek bewijs','Gebruik de leestekst en een betrouwbare bron. Een bedacht gesprek is geen ooggetuigenverslag.','Wat is jullie antwoord? Schrijf het in eigen woorden.'],
 ['Bron vermelden','Noteer wie de informatie gaf, de titel en een bladzijde of link. Kies de bron die jullie antwoord echt ondersteunt.','Waar hebben jullie dit gevonden?'],
 ['Vertel het de klas','Bereid een praatje van één à twee minuten voor. Noem jullie onderwerp, eigen vraag en antwoord.','Welke twee of drie ontdekkingen wil je dat de klas onthoudt?'],
 ['Voor het WOII-museum','Maak op papier een schets bij jullie onderzoeksvraag. Kies een voorwerp, afbeelding of naam. Vermeld het als iets is nagespeeld of geschilderd.','Museumkaartje · Wat ziet de bezoeker, wat gebeurde er en waarom is dit belangrijk?'],
 ['Mijn terugblik','Wat betekende bevrijding voor mensen? Waarom geven we hun verhalen nog door? Denk aan 4 en 5 mei.','Leg in je eigen woorden het verschil uit tussen bevrijding, vrijheid en herdenken.']
];
function memorial(){
 return state.visited.includes('steen')?
 {id:'steen',name:'Stolpersteine in Maastricht',url:'https://www.struikelsteentjes-maastricht.nl/wp-content/uploads/2024/01/Jaarverslag-Struikelsteentjes-2023.pdf',source:'Struikelsteentjes Maastricht · Jaarverslag 2023',question:'Wat leer je over Heinrich en Esta als je ziet waar hun stenen liggen?',detail:'Zoek in het jaarverslag op Gläser. De steen van Heinrichs vader ligt op een ander adres. Wat zou je daarover willen uitzoeken?'}:
 {id:'margraten',name:'De vermisten van Margraten',url:'https://www.abmc.gov/cemeteries-memorials/about-netherlands-american-cemetery/',source:'American Battle Monuments Commission · Margraten',question:'Waarom is een plek met namen belangrijk voor families zonder graf om te bezoeken?',detail:'Op de begraafplaats zijn ook muren met namen. Zoek in de Engelse bron naar “Walls of the Missing”.'}
}
const answers={"a-talk":[["Ik hoor iets boven.","‘Ja, dat bedoel ik.’ Ze laat de deur los. ‘Zachtjes, dan horen we het beter.’"],["Ik hoor niets. Ik blijf bij je.","‘Fijn.’ Ze schuift een stukje op. ‘Hier, dan kun je naast me staan.’"]],"b-talk":[["Wie zat daar altijd?","‘Een buurman. Nog voor de deur openging, wist hij al wie er kwam.’"],["Zal ik meehelpen?","‘Graag. Begin maar bij die tafel. Kijk eerst even wat er ligt.’"]],"c-talk":[["Glimlach naar hem.","‘Zo?’ Hij grijnst. ‘Nu maar hopen dat hij teruglacht.’"],["Wacht tot hij iets zegt.","James knikt. ‘Misschien begrijp ik aan zijn stem al wat hij bedoelt.’"]],"d-talk":[["Waar moeten de gasten heen?","Hij zet de stoel neer. ‘Voor gasten is hier straks geen plaats meer.’"],["Weten de bewoners dit?","‘Dat weet ik niet.’ Even kijkt hij naar de deur. ‘Ik heb ze zelf niet gesproken.’"]],"a-return":[["Ik zou bij het raam blijven.","‘Ja, ik wilde ook kijken. Tot mama me riep. Toen wilde ik ineens alleen nog bij haar zijn.’"],["Ik zou bij mijn moeder blijven.","‘Mama hield mijn hand vast. Toen merkte ik pas dat haar hand óók trilde.’"]],"b-return":[["Ik zou de deur openzetten.","‘En dan wachten tot de eerste buur binnenstapt. Ik weet nog hoe vreemd het voelde om de sleutel weer om te draaien.’"],["Ik zou even gaan zitten.","‘Precies wat ik deed. Op mijn eigen stoel. Ik was vergeten hoe moe ik was.’"]],"c-return":[["Misschien keek ze uit het raam.","‘Dan hoop ik dat ze me zag lachen. Ik wist niet eens hoe ik haar moest groeten.’"],["Vanuit de kelder zie je weinig.","‘Dan hoorde ze misschien alleen onze laarzen.’ Zijn glimlach verdwijnt even. ‘Hoe kon ze weten wie we waren?’"]],"d-return":[["Wat vond u in de zaal?","Je houdt de vraag vast. De soldaat kan je vertellen wat hij verplaatste. Alleen de bewoners kunnen vertellen wat ze terugvonden."],["Wanneer voelde het weer als uw café?","Je kijkt nog één keer om. De soldaat is al bijna uit zicht. Voor jouw vraag moet je bij de familie zijn."]],
 'ac-end':[['Ze sliepen weer beneden.','‘Zelfs die nacht nog? Ik dacht dat iedereen weer naar boven zou gaan.’'],['Ik weet niet waarom ze beneden bleven.','‘Dan moeten we het hun vragen. Ik kan alleen vertellen wat ik buiten zag.’']],
 'ca-end':[['De meester heette ze welkom.','‘Dus hij ging naar buiten! Ik wilde zo graag mee. Ik wist niet wie er voor het huis stond.’'],['Ik weet dat ze met de meester spraken.','‘Hoe begrepen ze elkaar? Ik zou willen dat ik erbij was geweest.’']],
 'bd-end':[['Aan het verband en de scharen.','‘Ja, dat zijn spullen die je hier niet verwacht.’ Het verslag noemt beide vondsten.'],['Aan de ruimte die de bedden innamen.','‘We moesten plaats maken.’ De bedden op de plaat zijn een reconstructie.']],
 'db-end':[['Ik zou de mensen weer willen horen.','‘Ja. Zelfs die buurman die altijd harder praat dan de rest.’ Ze glimlacht.'],['Ik zou mijn eigen plek terug willen.','‘Dat begrijp ik. Pas toen ik zelf de deur weer kon openen, voelde het als mijn café.’']]
}
function replyButtons(s,box){
 for(const [label,response] of answers[s.id])box.append(addButton(label,()=>{
  stopReading();state.exchanges??={};state.exchanges[s.id]={label,response};state.reply={id:s.id,label,response};save();render(true)
 }))
}
const facts={
 S12:['School','De familie Warnier bracht de nacht na de bevrijding opnieuw in de kelder door.'],
 S24:['School','Jef Warnier, het hoofd van de school, verwelkomde Amerikanen in Mesch.'],
 C36:['Café','De bewoners kwamen uit de kelder en begonnen het café schoon te maken.'],
 C48:['Café','Duitse militairen moesten in het café een tijdelijk ziekenhuis en nachtverblijf inrichten.']
}
function own(){return ['S12','C36','S24','C48'][state.start]}
function partner(){return facts[state.partner]&&facts[state.partner][0]!==facts[own()][0]?facts[state.partner]:null}
const topics=[
 ['D-Day','dday','Anne Frank Stichting · D-Day (Engels)','https://www.annefrank.org/en/timeline/130/d-day-the-allied-forces-land-in-france/','Waar landden de geallieerden? Waarom was die plek belangrijk? Hoeveel tijd lag er tussen de landing en Mesch?'],
 ['De Hongerwinter','winter','Verzetsmuseum · Hongerwinter','https://www.verzetsmuseum.org/media/onderwijs/pdfs/kaartspel_zwartwit.pdf#page=6','Waar heerste voedselnood? Hoe zochten mensen eten? Wat verschilde van de situatie in Mesch?'],
 ['De bevrijding van Limburg','c-master','Eijsdens Verleden · blz. 83–85',SOURCE+'#page=83','Wie kwamen Mesch binnen? Wat veranderde bij de school en het café? Waarom was Limburg niet meteen helemaal vrij?'],
 ['Leven na de oorlog','thuiskomst','Les D · Leven na de oorlog',lesson,'Wie keerden terug? Wat konden ze zijn kwijtgeraakt? Welke hulp was er nodig?'],
 ['Stolpersteine','steen','Struikelsteentjes Maastricht · Jaarverslag 2023','https://www.struikelsteentjes-maastricht.nl/wp-content/uploads/2024/01/Jaarverslag-Struikelsteentjes-2023.pdf','Wie worden herdacht? Waarom liggen de stenen bij huizen? Wat vertelt een adres over een gezin?'],
 ['Herdenken en herinneren','margraten','ABMC · Margraten (Engels)','https://www.abmc.gov/cemeteries-memorials/about-netherlands-american-cemetery/','Wie worden in Margraten herdacht? Waarom zijn er muren met namen? Wat is het verschil tussen 4 en 5 mei?']
]
function prompts(j){return topics[j][4].match(/[^?]+[?]/g).map(x=>x.trim())}
function gap(w){
 const used=new Set()
 for(let n=1;n<=3;n++){
 const a=(w['q'+n]||'').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]
 if(!a.length)return 'Vul antwoord '+n+' op de onderzoekskaart in.'
 if(used.has(a.join(' ')))return 'Antwoord '+n+' staat er al. Wat heb je bij deze vraag nog meer ontdekt?'
 used.add(a.join(' '))
 }
 return ''
}
function topic(){let [name,id,source,url,hint]=topics[state.topic]||topics[2];return {name,id,source,url,hint}}
function notesFor(i){return i>=4&&i<=8?state.work[state.topic]:state.notes}
function lessonPages(){
 const m=memorial(),t=topic(),out=pages.map(x=>x.slice())
 out[0]=['Wissel bewijs uit',own()+' · '+facts[own()][1]+' Geef je code aan iemand van de andere plek. Vraag diens code en uitleg.','Wat veranderde bij de school én in het café? Gebruik beide feiten.']
 out[1]=['Eén land, verschillende ervaringen','6 juni 1944 · D-Day in Frankrijk. 12 september · Mesch bevrijd. Winter 1944–1945 · honger in het westen. 5 mei 1945 · Nederland viert de bevrijding.','Hoe kon iemand in Mesch al vrij zijn terwijl iemand in het westen nog honger leed?']
 out[2]=['De lege stoel','De schilder bedacht de vrouw met de koffer. Vergelijk met de ervaring van iemand die terugkeerde na de oorlog.','Wat zie je, wat vermoed je en welke bron heb je nodig om het te controleren?']
 out[3]=[m.name,m.detail+' Vraag iemand van de andere herdenkingsroute naar het verschil.',m.question]
 out[4]=['Onderzoeksgroep','Kies het onderwerp van je groep. Gebruik de leskaart en de leestekst. Je eigen vraag komt naast de drie vragen van de kaart.','Bedenk daarna een eigen historische onderzoeksvraag.']
 out[5]=[t.name,'Jullie vraag · '+(notesFor(4)[4]||'Vul bij stap 5 de onderzoeksvraag in.'),'Wat is jullie antwoord? Gebruik eigen woorden en leg uit welk bewijs je hebt.']
 out[8]=['Ons WOII-museum',t.name+' · Maak een schets op papier. De plaat is een reconstructie. Houd je uitleg kort.','Wat ziet de bezoeker? Wat gebeurde er en waarom is dat belangrijk?']
 out[9]=['Mijn ontdekking','Bevrijding is het einde van de bezetting. Vrijheid gaat over wat mensen daarna kunnen en mogen. Met herdenken houden we herinneringen levend.','Leg met een voorbeeld uit Mesch het verschil uit. Waarom vertellen we dit verhaal nog?']
 return out
}
async function card(){
 const m=topic(),photo=m.id==='dday'?'assets/dday.webp':SCENES[m.id].image,notes=notesFor(4);
 const bytes=new Uint8Array(await (await fetch(photo)).arrayBuffer());
 let raw='';for(let i=0;i<bytes.length;i+=16384)raw+=String.fromCharCode(...bytes.subarray(i,i+16384))
 const body='<!doctype html><html lang="nl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ons WOII-museum</title><style>body{margin:5% auto;padding:0 5%;max-width:740px;font:18px/1.5 Georgia;color:#19352f}h1{line-height:1.15}p{white-space:pre-wrap;overflow-wrap:anywhere}img{width:100%;filter:'+(tones.get(photo)||'none')+'}small{font:14px system-ui}a{color:inherit}@media print{button{display:none}body{font-size:12pt}img{max-height:34vh;object-fit:contain}}</style><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="cloud" color-interpolation-filters="sRGB"><feColorMatrix values=".53 .24 .06 0 .027 .08 .74 .07 0 .035 .09 .23 .71 0 .049 0 0 0 1 0"/></filter><filter id="soft" color-interpolation-filters="sRGB"><feColorMatrix values=".71 .15 .03 0 .017 .05 .85 .04 0 .02 .055 .15 .84 0 .032 0 0 0 1 0"/></filter></defs></svg><small>ONS WOII-MUSEUM · MESCH EN HERINNEREN</small><h1>'+escapeHtml(notes[4]||m.name)+'</h1><p>'+escapeHtml(notes[8]||'')+'</p><img alt="Verbeelde scène" src="data:image/webp;base64,'+btoa(raw)+'"><small>Geschilderde impressie · '+m.name+'</small><p>'+escapeHtml(notes[5])+'</p><p><strong>School en café</strong><br>'+escapeHtml(state.notes[0])+'</p><p><strong>Onze bron</strong><br>'+escapeHtml(notes[6]||'Nog invullen')+'</p><a href="'+m.url+'">'+m.source+'</a><p><button onclick="window.print()">Afdrukken</button></p></html>'
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([body],{type:'text/html;charset=utf-8'}));link.download='Mesch-museum-'+own()+'-groep-'+(state.topic+1)+'.html';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}

function backup52(){
 state.notes??={};state.work??={};state.topic??=2;state.work[state.topic]??={}
 exportWork()
}
function exportWork(){
 const lines=['Mesch 1944 · Les D',state.groupChosen?topic().name:'Nog geen onderwerp gekozen','Mijn aanwijzingen',...state.clues.map(c=>c.kind+' — '+c.text),SOURCE+'#page=83','Mijn code '+own(),partner()?state.partner+' · '+partner()[1]:'Nog uitwisselen',memorial().source,memorial().url,...(state.groupChosen?[topic().source,topic().url]:[])]
 for(const [id,x] of Object.entries(state.exchanges||{}))lines.push('',SCENES[id].title,'Mijn keuze — '+x.label,'In het verhaal — '+x.response)
 lessonPages().forEach(([title,,question],i)=>{if(!state.groupChosen&&i>=4)return;if(i===4)prompts(state.topic).forEach((q,n)=>lines.push('', 'Leskaart · '+(n+1),'Hulpvraag · '+q,notesFor(4)['q'+(n+1)]||'…'));lines.push('',title,question,notesFor(i)[i]||'…');if(extra51[i])lines.push(extra51[i][1],notesFor(i)[extra51[i][0]]||'…')})
 for(const [idx,record] of Object.entries(state.work)){
 if(Number(idx)===state.topic||!topics[idx]||!Object.values(record).some(v=>v.trim()))continue
 lines.push('','Ander onderwerp · '+topics[idx][0])
 for(const [key,name] of Object.entries({q1:'Leskaart 1',q2:'Leskaart 2',q3:'Leskaart 3',4:'Onderzoeksvraag',5:'Antwoord',6:'Bron',7:'Presentatie',8:'Museumtekst',geluisterd:'Van een andere groep',schets:'Schets'}))if(record[key]?.trim())lines.push(name,record[key])
 }
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));link.download='Mesch-logboek-'+own()+'-groep-'+(state.topic+1)+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
const guide51="<!doctype html><html lang=\"nl\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Mesch 1944 · Handleiding les D</title>\n<style>body{background:#e2e8e4;color:#163932;margin:0;font:17px/1.43 system-ui}article{max-width:760px;background:#fffdf6;margin:22px auto;padding:5%;box-shadow:0 6px 26px #16282014}h1,h2{font: bold 2em Georgia;margin:.4em 0}h2{font-size:1.35em;margin-top:1em}small{color:#8e4823;font-weight:bold;letter-spacing:.1em}aside{background:#edf1e8;padding:12px;border-left:4px solid #aa6039}a{color:#15574d}td,th{text-align:left;vertical-align:top;padding:7px;border-bottom:1px solid #becdc3}table{border-collapse:collapse;width:100%;font-size:.94em}th{width:24%}button{float:right;padding:8px}p{margin:.65em 0}@media print{@page{size:A4;margin:15mm}body{font-size:10.5pt;background:white}article{margin:0;padding:0;box-shadow:none;break-after:page}article:last-child{break-after:auto}button{display:none}}</style>\n<article><button onclick=\"print()\">Afdrukken</button><small>MESCH 1944 · LES D · GROEP 7–8 · 01</small>\n<h1>Vier verhalen, één dorp</h1>\n<aside>Wat veranderde er voor mensen toen hun woonplaats werd bevrijd? Waarom vertellen we hun verhalen nog door?</aside>\n<h2>Voor de les</h2>\n<p>Plan bij voorkeur twee lessen van 50 minuten. Dit is een voorstel. Leg de praatplaat, leestekst en zes onderzoekskaarten van <a href=\"https://sites.google.com/view/wereldoorlogen/homepage/les-d-8-bevrijding-herinneringen-en-stolpersteine\">les D</a> klaar, samen met schetspapier en potloden. Verdeel de zes onderwerpen vooraf. De spelroute bepaalt het onderzoeksonderwerp niet.</p>\n<p>Open <a href=\"https://sandromeertens.github.io/Mesch-1944/les-d-v53/\">het openbare spel</a> of het gedownloade bestand. Laat leerlingen één route spelen. Het logboek heeft vier onderdelen. De tien stapnummers hieronder blijven zichtbaar. Kies de onderzoeksgroep bij stap 5. Gebruik per speler een eigen apparaat of browserprofiel. Controleer vooraf of opslaan en downloaden werken. Voor de film en externe bronnen is internet nodig. Begin zonder film als die niet laadt.</p>\n<h2>Les 1 · Van kijken naar bewijs</h2>\n<table><tr><th>5 min · Kijken</th><td>Toon de praatplaat. Laat ieder kind twee zichtbare details en een vraag noteren. Vraag hoe je kunt weten of iemand zich opgelucht voelde.</td></tr>\n<tr><th>15 min · Spelen</th><td>Speel één keer. Laat leerlingen één brongegeven en één bedacht detail aanwijzen. Leg uit dat de gesprekken en schilderijen reconstructies zijn.</td></tr>\n<tr><th>10 min · Ruilen</th><td>Koppel school en café. Laat eerst vertellen en dan pas codes delen. Bij een ontbrekende route staat in het leerkrachtmenu een reservebron. Bespreek stap 1 en 2.</td></tr>\n<tr><th>10 min · Vergelijken</th><td>Gebruik stap 3 en 4. Vergelijk thuiskomst, een naam bij een huis en een naam in Margraten. Laat kinderen ook in stilte schrijven. Vraag niet naar persoonlijke ervaringen met oorlog of verlies.</td></tr>\n<tr><th>10 min · Onderzoek</th><td>Start stap 5. Kies het toegewezen onderwerp, lees de leskaart en bespreek welke bronnen nodig zijn. Bewaar het logboek en gebruik de volgende keer hetzelfde apparaat en profiel.</td></tr></table>\n<h2>Als een route ontbreekt</h2>\n<p>School S12 gaat over de nacht in de kelder, S24 over de ontvangst door meester Warnier. Café C36 gaat over schoonmaken, C48 over het noodhospitaal. Geef alleen de ontbrekende aanwijzing. Controleer de uitleg aan de hand van <a href=\"https://bel-memorial.org/documents/De_bevrijding_van_Eijsden-Margraten_in_september_1944.pdf#page=83\">het verslag, blz. 83–85</a>.</p></article>\n<article><small>MESCH 1944 · LES D · BEOORDELING · 02</small><h1>Van onderzoek naar museum</h1>\n<h2>Les 2 · Onderzoeken en delen</h2>\n<p><b>20 min · Stap 5–7.</b> Verdeel de rollen van lezer, schrijver en bronzoeker. Beantwoord de drie vragen van de originele kaart. De hulpvragen in het spel zijn aanvullend. Formuleer een eigen vraag en noteer het antwoord met titel, maker en vindplaats.</p>\n<p><b>15 min · Stap 8.</b> Geef elk van de zes groepen één tot twee minuten. Laat ze hun onderwerp, twee of drie ontdekkingen en hun eigen vraag met antwoord delen. Iedereen noteert één inzicht uit een andere groep.</p>\n<p><b>10 min · Stap 9.</b> Maak een papieren schets en schrijf een informatiekaartje. Laat een ander groepje aanwijzen welk detail de onderzoeksvraag beantwoordt. Het bouwen van het museumstuk is optioneel.</p>\n<p><b>5 min · Stap 10.</b> Laat ieder kind de slotvraag en de evaluatie zelfstandig invullen. Download het logboek met alle ingevulde onderwerpen en het museumkaartje. Bewaar ook de schets. De download is een leesbestand. Reset pas nadat het werk is bewaard.</p>\n<h2>Waar let je op?</h2>\n<p>Noteer per rij <b>zelfstandig</b>, <b>met hulp</b> of <b>nog oefenen</b>. De software controleert enkele lege en dubbele antwoorden. Lees de inhoud zelf.</p>\n<table><tr><th>Tijd en plaats</th><td>Het kind legt uit dat Mesch in september 1944 al vrij was terwijl in het westen de bezetting voortduurde tijdens de Hongerwinter.</td></tr>\n<tr><th>Bewijs</th><td>Het kind verbindt school en café en scheidt bron en verbeelding. Bijvoorbeeld dat de familie in de kelder sliep is beschreven. Wat het meisje precies zei is bedacht.</td></tr>\n<tr><th>Onderzoek</th><td>Drie kaartantwoorden, een eigen historische vraag en een controleerbaar antwoord. Vraag waar in de bron de informatie staat.</td></tr>\n<tr><th>Overdracht</th><td>De schets en het kaartje laten zien wat er gebeurde en waarom dat ertoe doet. De leerling kan een ontdekking van een andere groep navertellen.</td></tr>\n<tr><th>Betekenis</th><td>Het kind onderscheidt het einde van de bezetting, vrijheid in het dagelijks leven en het herinneren van slachtoffers. Vraag naar het verschil tussen 4 en 5 mei.</td></tr></table>\n<h2>Hulp of verdieping</h2>\n<p>Laat leerlingen met leesproblemen eerst vertellen en daarna schrijven met een beginzin uit het spel. Lees Engelstalige bronnen samen of gebruik de Nederlandse leestekst. Snelle onderzoekers vergelijken twee bronnen en benoemen wat onzeker blijft.</p></article></html>\n\n<article><small>MESCH 1944 · PRAKTIJKTEST · 03</small><h1>Is de les klaar voor de klas?</h1>\n<p>Print één blad per proefgroep. Noteer geen namen. Schrijf op wanneer leerlingen zonder hulp verdergaan en waar ze vastlopen.</p>\n<aside>Datum ___________ &nbsp; Groep ____ &nbsp; Apparaat ____________<br>Browser ___________ &nbsp; Speeltijd ____ min &nbsp; Verwerking ____ min</aside>\n<h2>Controle vóór de start</h2>\n<p>□ Open het gedownloade spelbestand op een leerlingapparaat. Test de film of kies ‘Begin zonder film’. Controleer of voorlezen werkt met een koptelefoon.</p>\n<p>□ Open één tab per browserprofiel. Herlaad tijdens een proefronde. Kom je terug op dezelfde plek? Ga bij een opslagwaarschuwing door in dezelfde tab en download het werk vóór afsluiten.</p>\n<p>□ Probeer een download. Bewaar het werk op de afgesproken plek. Gebruik na afloop de reset in het leerkrachtmenu. Typ WISSEN en bevestig. Dit voorkomt vergissingen, maar is geen wachtwoord. Begeleid het wisselen van leerlingen en controleer ook de downloadmap.</p>\n<h2>Observeer tijdens de les</h2>\n<table><tr><th>Taak</th><th>Zelf</th><th>Met hulp</th><th>Knelpunt</th></tr>\n<tr><td>Leest tekst en vindt de knoppen</td><td>□</td><td>□</td><td>___________</td></tr><tr><td>Legt een keuze uit</td><td>□</td><td>□</td><td>___________</td></tr><tr><td>Onderscheidt bron en schilderij</td><td>□</td><td>□</td><td>___________</td></tr><tr><td>Wisselt informatie uit</td><td>□</td><td>□</td><td>___________</td></tr><tr><td>Verbindt twee plaatsen of tijden</td><td>□</td><td>□</td><td>___________</td></tr><tr><td>Bewaart kaart en logboek</td><td>□</td><td>□</td><td>___________</td></tr></table>\n<h2>Vraag na afloop</h2>\n<p>Wat weet je nu dankzij een klasgenoot? Welke keuze vond je moeilijk? Op welk moment wist je niet hoe je verder moest?</p>\n<p>Wat werkte goed? ______________________________________________</p><p>Wat moet vóór de volgende les anders? ____________________________</p>\n<p>Besluit &nbsp; □ Inzetten &nbsp; □ Aanpassen en opnieuw testen &nbsp; □ Eerst blokkade oplossen</p></article>"
const help51=[["Bij de school … In het café … Dat weet ik door …","Welk detail op de plaat komt niet uit het verslag?"],["In september was Mesch … In de winter was het westen …","Waarom kan één datum niet alle bevrijdingsverhalen samenvatten?"],["Ik zie … Ik vermoed … Ik kan dit nagaan met …","Welke andere verklaring past bij die lege stoel?"],["Deze naam staat hier omdat … Ik wil nog weten …","Wat leer je bij een huis dat je op een begraafplaats niet meteen ziet?"],["Begin met hoe of waarom. Kies een plek en een periode.","Kunnen twee ooggetuigen deze vraag anders beantwoorden?"],["Ons antwoord is … In de bron staat …","Welk deel van jullie antwoord blijft onzeker?"],["Schrijf de maker, de titel en de pagina of link op.","Wie maakte deze bron en waarvoor?"],["Ons onderwerp is … Wij ontdekten … Onze vraag was …","Hoe verandert de ontdekking van een andere groep jullie uitleg?"],["Je ziet … Toen gebeurde … Dat is belangrijk omdat …","Welk detail in de schets helpt de bezoeker om jullie antwoord te begrijpen?"],["Bevrijding gebeurde toen … Vrijheid merk ik aan … We herdenken …","Wat zouden twee inwoners op dezelfde dag heel anders hebben ervaren?"]]
const extra51={7:['geluisterd','Wat heb je van een andere groep geleerd?'],8:['schets','Maak de schets op papier. Welk detail past bij jullie onderzoeksvraag?'],9:['terugblik','Korte evaluatie · Wat kun je nu uitleggen? Wat vond je lastig? Welke vraag blijft over?']}
function support51(i,sub){
 const [help,deep]=sub?['Bespreek eerst de vraag op papier. Begin met “Wij denken … omdat in de tekst staat …”','Welk detail uit een tweede bron zou jullie antwoord kunnen veranderen?']:help51[i]
 return '<details><summary>Help me op weg</summary><p>'+help+'</p></details><details><summary>Extra uitdaging</summary><p>'+deep+'</p></details>'
}
function downloadGuide51(){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([guide51],{type:'text/html;charset=utf-8'}));a.download='Mesch-Leerkracht-v53.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
const parts=['Mijn ontdekkingen','Samen onderzoeken','Ons onderzoek','Ons museum']
function group(){
 if(!state.finished)return
 state.notes??={};state.work??={};state.topic??=2
 const opener=document.activeElement
 function page(i,sub=false){
 if(i>=4&&!state.groupChosen){
 modal('Kies jullie onderzoeksgroep','<p>Kies het onderwerp van jullie leskaart.</p>')
 topics.forEach(([name],j)=>$('modal').append(addButton((j+1)+' · '+name,()=>{state.topic=j;state.groupChosen=true;page(i,sub)})))
 $('modal').append(addButton('Terug',()=>page(3)));return
 }
 const part=i===0?0:i<4?1:i<7?2:3
 state.work[state.topic]??={};state.workPage=i;state.part=sub;save()
 const [title,detail,question]=lessonPages()[i],m=i===3?memorial():topic(),key=sub?'q'+sub:i,notes=notesFor(i)
 const sources=i===3||i>=4&&i<=6?'<a target="_blank" rel="noopener" href="'+m.url+'">'+m.source+' ↗</a> · <a target="_blank" rel="noopener" href="'+lesson+'">Les D ↗</a>':i===0?'<a target="_blank" rel="noopener" href="'+SOURCE+'#page=83">Bron · blz. 83–85 ↗</a>':''
 const extra=i===0?'<label>Code andere plek <input id="partner" size="5" maxlength="5" value="'+escapeHtml(state.partner||'')+'"></label><small id="feedback"></small>':i===4&&!sub?'<select aria-label="Onderzoeksgroep" id="topic">'+topics.map(([n],j)=>'<option value="'+j+'" '+(state.topic===j?'selected':'')+'>'+(j+1)+' · '+n+'</option>').join('')+'</select>':''
 modal(sub?'Leskaart · '+sub+' van 3':title,'<nav id="parts" aria-label="Logboek"></nav><small>'+parts[part]+' · Stap '+(i+1)+' / 10</small><p>'+escapeHtml(sub?m.name+' · Gebruik vraag '+sub+' van jullie leskaart. Extra hulpvraag — '+prompts(state.topic)[sub-1]:detail)+'</p>'+extra+sources+'<label for="other">'+escapeHtml(sub?'Schrijf jullie antwoord op de lesvraag in eigen woorden.':question)+'</label><textarea rows="3" maxlength="850" id="other">'+escapeHtml(notes[key]||'')+'</textarea>'+support51(i,sub)+(extra51[i]?'<label for="aanvulling">'+extra51[i][1]+'</label><textarea rows="2" maxlength="450" id="aanvulling">'+escapeHtml(notes[extra51[i][0]]||'')+'</textarea>':'')+'<small role="status" id="saved"></small><div id="workNav"></div>')
 parts.forEach((name,n)=>$('parts').append(addButton((n+1)+' · '+name,()=>page([0,1,4,7][n]),n===part)))
 previousFocus=opener
 if(i===0){const input=$('partner');input.oninput=()=>{state.partner=input.value.trim().toUpperCase();$('feedback').textContent=partner()?partner()[1]:state.partner?'Vraag de code van de andere plek.':'Geen partner? Vraag je leerkracht om de andere bron.';save()};input.oninput()}
 if(i===4&&!sub)$('topic').onchange=e=>{state.topic=Number(e.target.value);page(4)}
 const ta=$('other'),nav=$('workNav')
 ta.oninput=()=>{notes[key]=ta.value;save();$('saved').textContent=storageOK?'Bewaard op dit apparaat':'Download je logboek voor je afsluit.'}
 if(extra51[i]){const field=$('aanvulling');field.oninput=()=>{notes[extra51[i][0]]=field.value;save();$('saved').textContent=storageOK?'Bewaard op dit apparaat':'Download je logboek voor je afsluit.'}}
 if(i===9){
 const work=notesFor(4),missing=[]
 for(let n=0;n<10;n++){if(!notesFor(n)[n]?.trim()||n===0&&!partner()||n===4&&gap(work)||extra51[n]&&!notesFor(n)[extra51[n][0]]?.trim())missing.push(n)}
 const b=addButton('Controleer mijn werk',()=>{const left=missing.filter(n=>n!==9||!ta.value.trim()||!$('aanvulling').value.trim());if((!ta.value.trim()||!$('aanvulling').value.trim())&&!left.includes(9))left.push(9);$('saved').textContent=left.length?'Kijk nog naar stap '+left.map(n=>n+1).join(', ')+'. Controleer ook de partnercode en de drie kaartvragen.':'Alle velden zijn ingevuld. Heb je ook gepresenteerd en de schets gemaakt? Bespreek de inhoud met je leerkracht.'})
 nav.append(b)
 }
 if(i)nav.append(addButton('Vorige',()=>sub?page(4,sub-1):page(i-1,i===5?3:0)))
 nav.append(addButton(i===9?'Sluiten':i===4&&!sub?'Onderzoekskaart':'Verder',i===9?closeModal:()=>i===4&&sub<3?page(4,Number(sub)+1):page(i+1),true))
 nav.append(addButton('Logboek',exportWork))
 if(i>=8)nav.append(addButton('Naar leskaart',()=>page(4,1)))
 if(i>=8)nav.append(addButton('Museumkaartje',()=>{
 const work=notesFor(4),missing=[!partner()||!state.notes[0]?.trim()?1:0,!work[4]?.trim()||gap(work)?5:0,!work[5]?.trim()?6:0,!work[6]?.trim()?7:0,!work[8]?.trim()?9:0].filter(Boolean)
 if(gap(work)&&!missing.includes(1)){ $('saved').textContent=gap(work);return }
 if(missing.length){$('saved').textContent='Vul eerst stap '+missing.join(', ')+' in. Stap 1 vraagt beide plekken en de partnercode.';return}
 card().catch(()=>{$('saved').textContent='Bewaar je tekst via Logboek.'})
 }))
 $('modal').scrollTop=0
 }
 page(state.workPage||0,state.part||0)
}
function teacher(){
 modal('Voor de leerkracht','<p>Gebruik Mesch bij onderzoeksgroep 3 over Limburg of als start van de zes onderzoeken. Gebruik de praatplaat, leestekst en onderzoekskaarten van <a href="'+lesson+'" target="_blank" rel="noopener">les D ↗</a>. Koppel een schoolroute aan een caféroute. Ontbreekt een route? Lees samen blz. 83–85. Laat elk duo een bronfeit en een verbeeld detail noemen en 4 en 5 mei vergelijken. De gesprekken zijn bedacht. Laat leerlingen hun logboek downloaden en de museumschets op papier maken. De wandeling langs Stolpersteine en Margraten zijn optioneel.</p><p><strong>Bron:</strong> Stichting Eijsdens Verleden, <em>De bevrijding van Eijsden-Margraten in september 1944</em>, blz. 83–85. <a href="'+SOURCE+'" target="_blank" rel="noopener">Open de publicatie ↗</a></p><p>De schoolgevel is gebaseerd op foto EV 7097; de cafégevel op een latere foto. Alle spelplaten en dialogen zijn reconstructies. James en het Duitse personage zijn bedacht of samengesteld. Exacte inrichting, looproutes, gevoelens en individuele identiteit zijn niet bewezen.</p><p class="warning">Alleen voor een volgende lessessie: reset wist de huidige reis en het leslogboek op dit apparaat.</p>');
 $('modal').append(addButton('Download de leerkrachthandleiding',downloadGuide51,true));
 $('modal').append(addButton('Bronnen voor ontbrekende routes',()=>modal('Bronnen uit Mesch','<p>Geef alleen bij een ontbrekende route een code van de andere plek. Laat de leerling de informatie in eigen woorden navertellen.</p>'+Object.entries(facts).map(([code,[place,text]])=>'<p><strong>'+place+' · '+code+'</strong> '+text+'</p>').join('')+'<a href="'+SOURCE+'#page=83" target="_blank" rel="noopener">Lees blz. 83–85 ↗</a>')))
 $('modal').append(addButton('Nieuwe lessessie starten (reset)',confirmReset));
}
function confirmReset(){
 $('modal').innerHTML='<h2 id="modalTitle">Nieuwe lessessie?</h2><p>De huidige ontdekkingen en het leslogboek worden gewist. Bewaar eerst het werk. Typ WISSEN om te bevestigen.</p><input id="confirmWord" aria-label="Typ WISSEN" autocomplete="off"><label><input id="resetCheck" type="checkbox"> Ik ben de leerkracht en wil deze lessessie wissen.</label>';
 if(state.finished)$('modal').append(addButton('Download eerst het logboek',backup52))
 const reset=addButton('Wis voortgang en start opnieuw',()=>{if(!$('resetCheck').checked||$('confirmWord').value!=='WISSEN')return;try{localStorage.removeItem(KEY)}catch{if(storageOK){$('modalTitle').textContent='Wissen mislukt. Bewaar het werk en controleer de browseropslag.';return}}state=fresh(((state.start??state.entryRole??Math.floor(Math.random()*roots.length))+1)%roots.length);save();closeModal();render(true)},true);reset.disabled=true;$('modal').append(reset,addButton('Annuleren',teacher));$('confirmWord').oninput=$('resetCheck').onchange=()=>{reset.disabled=!$('resetCheck').checked||$('confirmWord').value!=='WISSEN'};$('confirmWord').focus();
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
 if(e.key==='Tab'&&inModal){const list=[...$('modal').querySelectorAll('button:not(:disabled),a,input,textarea,select,summary')];if(!list.length)return;if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0].focus()}}
});
window.addEventListener('resize',fit);
window.addEventListener('pageshow',e=>{if(e.persisted&&inModal)closeModal();load();render()});
window.addEventListener('storage',e=>{
 if(e.key!==KEY&&e.key!==null)return
 try{
 const raw=localStorage.getItem(KEY),next=raw?JSON.parse(raw):fresh()
 if(!validate(next)||JSON.stringify(next)===JSON.stringify(state))return
 if(inModal)closeModal()
 $('modal').innerHTML='';$('film').pause();state=next;render(true)
 $('status').textContent='De les is in een ander tabblad gewijzigd. Werk verder in één tabblad.'
 }catch{storageOK=false}
})
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopReading();$('film').pause()}});
load();render();

