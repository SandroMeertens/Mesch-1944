/* V58 – vaste, geschreven reacties op eerder daadwerkelijk gekozen sporen.
   Geen nieuwe historische feiten; geen gegenereerde gesprekken of vrije tekst. */
const REACTIONS={
 'a-verbind-1':['‘Je hoorde iets bij de trap? Ik hoor ook wel eens wat, maar ik weet dan niet wie het is. Kom, we gaan naar beneden.’','‘Dus je zag maar een stukje van de straat? Hier beneden kunnen we nog minder zien. Kom maar mee.’'],
 'a-verbind-2':['‘Je hebt gezien waar we bij elkaar kunnen zitten. Zullen we kijken wat er over die nacht is opgeschreven?’','‘Je hebt de trap bekeken. Aan een foto van buiten kun je niet zien hoe het hier binnen was. Zullen we het verslag erbij pakken?’'],
 'a-verbind-3':['‘Jij volgde ons naar de nacht. Misschien weet iemand buiten het huis meer over de dag.’','‘Je wilde weten waarom we beneden bleven. Misschien kan iemand anders vertellen wat er buiten gebeurde.’'],
 'b-verbind-1':['‘Je begon bij de schaar. Kijk, er ligt ook verband. Samen vertellen die spullen meer dan elk apart.’','‘Je begon bij het verband. De scharen horen bij hetzelfde spoor. Zullen we eens zien hoe de zaal weer gebruikt kan worden?’'],
 'b-verbind-2':['‘Goed, je hebt gekeken waar de tafels weer kunnen komen. Dan kunnen er ook weer mensen aan zitten.’','‘Je hebt bekeken wat nog bruikbaar is. Maar een café is meer dan spullen. Denk ook aan de mensen die er komen.’'],
 'b-verbind-3':['‘Je keek vooral naar de bezoekers. Vraag buiten eens wat anderen van het dorp weten.’','‘Je vroeg je af wat we over de spullen weten. Misschien helpt een gesprek buiten de zaal ons verder.’'],
 'c-verbind-1':['‘School. Teacher.’ James herhaalt de woorden. Je kunt verder onderzoeken wat er bij de school gebeurde.','James kijkt naar je tekening en wijst naar de school. Je kunt verder onderzoeken wat er daar gebeurde.'],
 'c-verbind-2':['‘Ink!’ James wijst naar het inktpotje. Je begon bij wat de meester gaf. Wat wil je over de ruil noteren?','‘Cigarettes,’ zegt James. Je begon bij wat de Amerikaan gaf. Wat wil je over de ruil noteren?'],
 'c-verbind-3':['Je hebt de voorwerpen uit de ruil genoteerd. Verderop kun je ontdekken hoe mensen ook op andere manieren contact hadden.','Je hebt onderzocht of de Amerikaan een naam had. Verderop kun je meer over contact ontdekken zonder aan te nemen wie iemand was.'],
 'd-verbind-1':['Je volgde de plekken waar bezoekers zaten. Vergelijk nu hoe de zaal voor een andere functie wordt afgebeeld.','Je bekeek de bar en het servies. Vergelijk die gewone gebruiksvoorwerpen nu met de zorgzaal.'],
 'd-verbind-2':['Je bekeek de ruimte als geheel. Leg die indruk nu naast wat over de functie in het verslag staat.','Je bekeek eerst kleine verzorgingsvoorwerpen. Het verslag helpt je hun mogelijke functie te begrijpen.'],
 'd-verbind-3':['Je hebt de ziekenhuisfunctie genoteerd. Laat de terugblik achter je en vergelijk wat die verandering voor bewoners betekende.','Je hield functie en inrichting uit elkaar. Laat de terugblik achter je en bekijk de gevolgen voor bewoners.']
};
const SPEAKING={
 'a-keuze-1':['‘Waar zullen we beginnen? Bij de trap kan ik geluid horen. Bij het raam kunnen we naar buiten kijken.’',['Ik wil bij de trap luisteren.','Ik kijk liever door het raam.']],
 'a-keuze-2':['‘Kom je mee naar beneden? Kijk je mee waar we zitten, of wil je eerst de trap onderzoeken?’',['Laat me zien waar jullie zitten.','Ik wil de trap onderzoeken.']],
 'b-keuze-1':['‘Kijk eens naar wat er op tafel ligt. Wat valt jou het eerst op?’',['Die schaar daar.','Dat verband.']],
 'b-keuze-2':['‘Hoe zou jij beginnen, als hier weer gasten moeten kunnen komen?’',['Ik maak ruimte voor de tafels.','Ik kijk wat we nog kunnen gebruiken.']],
 'b-keuze-3':['‘Als de zaal weer open is, wat wil je dan weten?’',['Wat verandert er voor de bezoekers?','Wat weten we niet over de inrichting?']],
 'c-keuze-1':['‘Hello! School?’ James wijst naar de school. Hoe maak je duidelijk wat je bedoelt?',['Ik probeer het met woorden.','Ik teken wat ik bedoel.']],
 'c-keuze-2':['‘Look!’ James wijst naar de tafel. Aan welke kant wil je beginnen?',['Wat geeft de meester?','Wat heeft de soldaat bij zich?']],
 'a-keuze-5':['‘Je hebt al veel gezien. Wat wil je straks aan de anderen vertellen?’',['Dat bevrijding niet meteen alle onzekerheid wegneemt.','Dat een bron en een schildering iets anders vertellen.']],
 'b-keuze-5':['‘What did you find?’ Wat wil jij over het café vertellen?',['Dat spullen iets kunnen vertellen over vroeger.','Dat gewone spullen laten zien wat er veranderde.']],
 'c-keuze-5':['‘Wat wil je over de gast aan je groep vertellen?’',['Dat een Amerikaan bij de familie overnachtte.','Dat het gesprek bij kaarslicht beschreven is.']],
 'd-keuze-5':['‘Als je straks over onze zaal vertelt, wat wil je dan vooral duidelijk maken?’',['Dat de andere functie gevolgen had voor bewoners.','Dat het ziekenhuis en het opruimen twee verschillende momenten zijn.']]
};
// The second meeting refers back to a real earlier choice, even after the player changes location.
const CALLBACKS={
 a:['Je luisterde bij de trap. Geluid geeft je niet overal hetzelfde verhaal.','Je koos het raam. Wat je van daaruit zag, was maar een deel van het dorp.'],
 b:['Je onderzocht de schaar. Eenzelfde voorwerp kan in verschillende situaties iets anders betekenen.','Je onderzocht het verband. Kun je het nu verbinden met het gebruik van de zaal?'],
 c:['Je probeerde woorden. Een ander gesprek kan weer nieuwe informatie geven.','Je gebruikte een tekening. Met een ander beeld kun je soms iets anders duidelijk maken.'],
 d:['Je vergeleek de zitplaatsen met de zorgzaal. In een ander huis hebben de ruimtes weer een andere betekenis.','Je onderzocht bar en servies. Vergelijk ook eens wat andere bewoners van hun gebouw nodig hadden.']
};
const PEER_QUESTIONS={
 'a-beleving':'Wie onderzocht wat er buiten het huis veranderde, terwijl het gezin nog onzeker was?',
 'a-bron':'Wie vond een bron die vertelt wat er ergens anders gebeurde?',
 'a-bron-schoolfoto':'Wie onderzocht wat er in een ander gebouw gebeurde, voorbij de buitenkant?',
 'a-bron-cafefoto':'Wie kan vertellen wat de cafézaal van binnen voor bewoners betekende?',
 'b-sporen':'Wie onderzocht waarom er verband en scharen in het café achterbleven?',
 'b-herstel':'Wie ontdekte hoe de bezetting het gewone gebruik van de zaal veranderde?',
 'b-contextspoor':'Wie kan de sporen in de zaal verbinden met het eerdere gebruik?',
 'b-gevelspoor':'Wie onderzocht een andere bron over het gebruik van het café?',
 'c-gast':'Wie weet hoe het gezin de dag en de nacht beleefde?',
 'c-kaars':'Wie ontdekte nog een andere manier waarop bewoners en Amerikanen contact hadden?',
 'c-briefgrens':'Wie kan een ander concreet voorbeeld van contact tussen inwoners en Amerikanen geven?',
 'c-ander-kaars':'Wie kan een andere ontmoeting uit het verslag aanvullen?',
 'd-gevolg':'Wie vertelt wat de cafébewoners na het vertrek moesten herstellen?',
 'd-tijd':'Wie onderzocht wat in de vrijgekomen zaal aangetroffen werd?',
 'd-schoolvergelijking':'Wie onderzocht wat de familie binnen de schoolwoning meemaakte?',
 'd-bronfunctie':'Wie vond de sporen van het eerdere ziekenhuisgebruik?'
};
function rememberedChoice(id,choices){return choices.find(c=>c.scene===id)?.option}
function reactiveLine(s,choices){
 const match=s.id.match(/^([abcd])-verbind-([123])$/);
 if(!match)return '';
 const n=rememberedChoice(match[1]+'-keuze-'+match[2],choices);
 return REACTIONS[s.id]?.[n]||'';
}
function laterCallback(s,choices){
 if(!/^[abcd]-(?:ander-)?verbind-4$/.test(s.id))return '';
 const root=s.id[0],n=rememberedChoice(root+'-keuze-1',choices);
 return CALLBACKS[root]?.[n]||'';
}
function peerQuestion(clues){return PEER_QUESTIONS[clues.at(-1)?.id]||''}
function choiceLabel(s,n){if(s.id.endsWith('-keuze-4'))return split72[s.id[0]][n+1];if(s.id.endsWith('-afscheid'))return 'Kijk nog één keer om';return SPEAKING[s.id]?.[1][n]||s.options[n].label}
REACTIONS['a-verbind-1']=['‘Was het op de trap? Ik durfde niet te kijken. Wie denk jij dat het was?’','‘Vanaf hier zie ik alleen dat kleine stukje straat. Zag jij meer?’'];
REACTIONS['b-verbind-1']=['‘Die schaar? Zo een had ik zelf ook. Maar kijk eens wat ernaast ligt.’','‘Dat verband lag er nog. Heb je ook gezien wat ernaast lag?’'];
REACTIONS['c-verbind-1']=['‘School? Teacher? Wacht even. Zoek je het gebouw of iemand die er werkt?’','‘Ah, een school! En dat daar, bij de deur… wie heb je daar getekend?’'];
REACTIONS['d-verbind-1']=['‘Jij zoekt de stoelen. Waar zouden we ze nog kwijt kunnen met al die bedden?’','‘De kopjes staan er nog. Denk je dat hier vandaag gasten komen?’'];

const afscheid62={
 'a-afscheid':'‘Ik zag mensen op straat. Nu jij over die kelder vertelt, denk ik aan de mensen die ik nergens zag.’',
 'a-ander-afscheid':'‘Vanuit mijn deuropening leek het rustig bij de school. Binnen was het dus een ander verhaal.’',
 'b-afscheid':'‘Ik was er zo voorbijgelopen. Goed dat jij even bij die tafel bent blijven staan.’',
 'b-ander-afscheid':'‘Ik ken dat café. Toch had ik nooit geraden dat je er zulke spullen zou vinden.’',
 'c-afscheid':'‘Wat ik me afvraag… als jij James iets vertelt en hij knikt, weet je dan zeker dat hij je begrijpt?’',
 'c-ander-afscheid':'‘Zo’n klein potje inkt. Wie had gedacht dat je daarmee een gesprek kon beginnen?’',
 'd-afscheid':'‘Ik ken iedere hoek van die zaal. Toch moest ik die dag eerst eens goed kijken waar ik zou beginnen.’',
 'd-ander-afscheid':'‘Ik dacht dat je in een café gewoon iets kon drinken. Waar moesten de mensen dan naartoe?’'
};
for(const [id,line] of Object.entries(afscheid62)) SCENES[id].body=line;
REACTIONS['a-verbind-2']=['‘Als we hier bij elkaar zitten, kan ik iedereen zien. Buiten kan ik alleen maar raden. Blijf je nog even?’','‘Vanaf die trap lijkt de straat zo dichtbij. Toch zie ik hier beneden haast niets.’'];
REACTIONS['b-verbind-2']=['‘Daar stond vroeger onze grote tafel. Wie zou er straks weer op zijn vaste plek gaan zitten?’','‘Dat kopje wil ik houden. Ik zie de mensen er al bijna weer zitten.’'];
REACTIONS['c-verbind-2']=['‘Ink! Zie je dat potje bij de meester? Nu snap ik wat hij bedoelt.’','‘Cigarettes. Dat woord ken ik. Maar wat zou hij ervoor terugkrijgen?’'];

const SPOT={
 heg:['pad4','Een soldaat houdt zijn hand op.',['Zijn blik','Het pad achter hem']],
 wei:['pad6','Een bewoonster waarschuwt je bij het hek.',['Haar hand','De weg langs de muur']],
 a:['school-eerste-contact','Het meisje wil weten wat er buiten gebeurt.',['De mensen bij de ingang','De soldaten op straat']],
 b:['cafe-opruimen','De zaal moet weer open.',['De spullen bij de bar','Het werk bij de emmer']],
 c:['meester-ontmoeting','James zoekt contact met de mensen bij de school.',['De mensen bij de muur','De Amerikaan bij de weg']],
 d:['cafe-bedden','De zaal heeft een andere bestemming gekregen.',['De cafétafel','De bedden']],
 feest:['cafe-bevrijding','Buiten begroeten inwoners de Amerikanen.',['De mensen bij de deur','De omhelzing op straat']],
 stil:['school-kelder','Een gezin bracht de nacht nog in de kelder door.',['Het meisje','De vrouw naast haar']]
};
function checkpoint(id){return id.endsWith('-welcome')?0:id.endsWith('-verbind-2')?1:id.endsWith('-afscheid')?2:-1}
function spotKey(k){return k===0?state.path:k===1?'abcd'[state.start]:state.field[1].choice?'stil':'feest'}
function fieldwork(k,index){
 const key=spotKey(k),[pic,line,details]=SPOT[key],old=state.field[k]||{},first=state.field[0];
 const stop=stops83[state.start];
 const titles=['Je eerste indruk',stop.title,'Wat veranderde er?'];
 const prompt=k===0?'Wat verwacht je in het dorp? Leg uit welk detail je dat idee geeft.':k===1?stop.prompt:'Welke ontdekking bevestigt of verandert je eerste indruk? Gebruik een aanwijzing uit je reis.';
 modal(titles[k],'<p>'+escapeHtml(line)+'</p><div id="look"><img alt="'+escapeHtml(line)+'" src="beelden/'+pic+'.webp"></div><p id="found" aria-live="polite">Tik op iets dat je opvalt.</p><div id="decision"></div>');
 const box=$('decision'),found=$('found'),look=$('look');
 const choices=[['Ik verwacht dat mensen naar buiten komen.','Ik verwacht dat mensen binnen blijven.'],stop.labels,['Ik blijf bij mijn eerste indruk.','Ik zie het nu anders.']][k];
 const record=state.field[k]=old;
 function select(side){
  record.both=record.both||record.side===1-side;record.side=side;record.detail=details[side];record.question=onderweg64[key][side];save();found.textContent=record.both?pair72[key]:record.question+' Bekijk ook het andere detail.';
  [...look.querySelectorAll('button')].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===side)));
  box.replaceChildren();let p=document.createElement('p');p.textContent=prompt;box.append(p);
  for(const [i,label] of choices.entries())box.append(addButton(label,()=>{
   if(k===1){if(record.choice!==i)record.steps83=[];record.busy83=true}
   record.choice=i;record.label=label;save();explain()
  },false));
 }
 function finish83(){if(record.done)return;delete record.busy83;delete record.steps83;record.done=true;save();closeModal();advance(index)}
 function explain(){
  if(k===1)return opdracht83(record,()=>{delete record.busy83;delete record.steps83;save();fieldwork(k,index)},finish83);
  modal(titles[k],'<p>'+escapeHtml(record.label)+'</p><p>'+escapeHtml(record.detail)+'</p><div id="explain"></div>');
  const m=$('explain');
  if(k===2){
   const select=document.createElement('select');select.id='proof';select.setAttribute('aria-label','Kies een aanwijzing');select.add(new Option('Welke aanwijzing gebruik je?',''));
   state.clues.forEach((c,n)=>select.add(new Option(c.text,String(n))));
   select.value=record.proof??'';select.onchange=()=>{record.proof=select.value;select.setCustomValidity('');save()};m.append(select)
  }
  {
   const hint=document.createElement('p');hint.textContent=k===2?'Eerder dacht je “'+first.label+'”'+(first.note?' Je schreef “'+first.note+'”':''):line;m.append(hint);
   const question=document.createElement('label');question.htmlFor='why';question.textContent=prompt;m.append(question);
   const t=document.createElement('textarea');t.id='why';t.placeholder='Je mag dit ook hardop uitleggen.';t.rows=2;t.maxLength=220;t.value=record.note||'';t.oninput=()=>{record.note=t.value;save()};m.append(t);
  }
  m.append(addButton('Andere keuze',()=>fieldwork(k,index)),addButton('Bewaar in mijn logboek',()=>{
   if(k===2&&!record.proof){$('proof').setCustomValidity('Kies een aanwijzing voor je uitleg.');$('proof').reportValidity();return}
   record.note??='';finish83();
  },true));
 }
 details.forEach((v,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',v);const [x,y]=details64[key][i];b.style.left=x+'%';b.style.top=y+'%';b.onclick=()=>select(i);look.append(b)});
 const help=addButton('Geef een hint',()=>{look.classList.add('hint');found.textContent='Zoek naar '+details.join(' of ').toLowerCase()+'.';help.hidden=true});help.className='tool';found.after(help);
 look.querySelector('img').onclick=()=>{found.textContent='Kijk nog eens naar de mensen of voorwerpen. Je kunt ook een hint vragen.'};
 if(k===1&&old.busy83)return explain();
 if(details.includes(old.detail))select(details.indexOf(old.detail))
}
function enough(v){return new Set((v||'').toLowerCase().match(/[a-zà-ÿ]+/g)||[]).size>=4}

const details64={
 heg:[[36,38],[77,68]],wei:[[18,48],[63,66]],a:[[26,56],[55,60]],b:[[18,48],[51,76]],c:[[26,44],[46,44]],d:[[20,76],[58,54]],feest:[[26,45],[64,51]],stil:[[20,44],[49,34]]
};
const onderweg64={
 heg:['De soldaat kijkt jouw kant op. Wat wil hij dat je doet?','Het pad lijkt leeg. Wat verdwijnt er achter de heg?'],
 wei:['Ze steekt haar hand op. Voor wie is dat gebaar bedoeld?','De muur ontneemt je een deel van het uitzicht. Wat zou daar zijn?'],
 a:['Wie staat nog dicht bij het huis?','Welke kant kijkt de soldaat op?'],
 b:['Wat zou je als eerste terugzetten?','Wat moet er nog gebeuren voordat hier gasten kunnen zitten?'],
 c:['Wie luistert naar wie?','Hoe zou jij duidelijk maken wie je zoekt?'],
 d:['Waarvoor zou iemand het kopje nu gebruiken?','Wat moest er wijken om de bedden neer te zetten?'],
 feest:['Wie kijkt toe vanaf de deur?','Wat kun je uit die omhelzing afleiden?'],
 stil:['Waar kijkt het meisje naar?','Wat zou je haar willen vragen?']
};
function vervolg64(start,path,inside){
 const a=path==='heg';
 const views=[
 ['dorpshart','Een hand op straat','Een man pakt de hand van een soldaat. Wie kijkt er op afstand toe?'],
 ['opmars-straat','Aan de kant van de weg','De soldaten trekken verder. Welke bewoner zou jij aanspreken?'],
 ['kopje','Een plek aan tafel','Een kopje staat al klaar. Wat moet er nog gebeuren voor er iemand kan aanschuiven?'],
 ['venster','Achter het glas','Van hier zie je maar een smal stuk van de straat. Wie kan jou vanaf buiten zien?']
 ];
 const [pic,title,body]=views[Number(inside)*2+Number(!a)];
 return {image:'beelden/'+pic+'.webp',title,body,lead:['Wie zag het gezin vanuit huis?','Wie zou er weer naar het café komen?','Hoe zou je met een onbekende contact maken?','Wie kreeg de zaal weer terug?'][start]};
}
SPEAKING['d-keuze-2']=['‘Waar eerst stoelen stonden, staan nu bedden. Wat valt je op?’',['Ik kijk waar er nog ruimte is.','Ik kijk wat er bij het bed ligt.']];
REACTIONS['d-verbind-2']=['‘Probeer hier maar eens met een dienblad tussendoor te komen. Zie je hoe weinig plaats er over is?’','‘Je keek naar de spullen naast het bed. Waar zouden die voor dienen?’'];
REACTIONS['b-verbind-3']=['‘Ik heb de deur opengezet. Nu ben ik benieuwd wie er als eerste binnenkomt.’','‘Ik weet nog waar alles stond. Hoe zou jij dat te weten komen als ik er niet was?’'];
REACTIONS['a-verbind-3']=['‘Ik zag de mensen buiten. Toch sliepen we die nacht weer beneden.’','‘Hoe het voelde? Dat kun je me toch gewoon vragen?’'];
REACTIONS['c-verbind-3']=['‘Inkt voor sigaretten. Dat had ik vanmorgen niet kunnen bedenken.’','‘Je zoekt een naam? Er kwamen hier zoveel mannen voorbij.’'];
const kort64={
 'd-1-1-onderzoek':'Hoeveel ruimte blijft er tussen de tafels? Waar zou jij een bed kwijt kunnen?',
 'd-1-2-onderzoek':'Kijk naar het servies. Wie zou er straks uit die kopjes drinken?',
 'd-2-1-onderzoek':'Zoek een plek waar vroeger een tafel had kunnen staan. Wat zie je daar nu?',
 'd-2-2-onderzoek':'Welke twee spullen zou je samen gebruiken? Waarvoor?',
 'd-2-2-ontdekking':'Je hebt de spullen gezien. Welk verhaal zou de cafébewoonster erbij vertellen?',
 'b-2-1-ontdekking':'Stel dat de eerste gast binnenkomt. Wat heb je nog nodig?',
 'b-2-2-ontdekking':'Wat kun je weer gebruiken? Wat zou je eerst schoonmaken?',
 'c-1-2-ontdekking':'Je hebt de school getekend. Hoe laat je James weten dat je de meester zoekt?',
 'a-1-2-ontdekking':'Welke kant van de straat kun je vanaf hier niet zien?',
 'a-2-1-ontdekking':'Boven is de straat. Beneden zit je familie. Wat zou jij willen weten?',
 'a-2-2-ontdekking':'Kun je van hieruit zien waar de trap uitkomt?'
};
for(const [id,body] of Object.entries(kort64))SCENES[id].body=body;

const words66='APPEL BOOM CITROEN DUIF EIK FIETS GRAS HEK INKT JAS KAT LAMP MAAN NEST OOG PAARD RAAM STOEL TAFEL UIL VIS WOLK ZON BROOD DEUR GEIT HUIS KLOK MOLEN PEER ROOS STER'.split(' ');
const keys66='a-geluid a-uitzicht a-nacht a-nacht-onzeker a-beleving a-bron b-schaar b-verband b-ontmoeten b-inventaris b-sporen b-herstel c-woorden c-gebaar c-ruil c-identiteit c-gast c-kaars d-meubels d-doel d-ziekenhuis d-onzeker d-gevolg d-tijd a-bron-schoolfoto a-bron-cafefoto b-contextspoor b-gevelspoor c-briefgrens c-ander-kaars d-schoolvergelijking d-bronfunctie'.split(' ');
const shared66=keys66.map((id,i)=>{
 const scene=Object.values(SCENES).find(s=>s.options.some(o=>o.clue?.id===id));
 return {code:words66[i]+'-'+(10+(i*37+13)%89),scene,clue:scene.options.find(o=>o.clue?.id===id).clue}
});
function code66(c){return shared66.find(r=>r.clue.id===c.id).code}
function read66(raw,own){
 const clean=s=>String(s).toUpperCase().replace(/[\s-]/g,'');
 const found=shared66.find(r=>clean(r.code)===clean(raw));
 if(!found)return {error:'Die code herken ik niet. Controleer het woord en de twee cijfers.'};
 if(own.some(c=>c.id===found.clue.id))return {error:'Deze aanwijzing heb je al. Vraag je klasgenoot om een andere vondst.'};
 return found
}
function exchange66(){
 const own=state.clues[state.ownClue],previous=state.otherCode||'';
 modal('Wissel een aanwijzing uit','<div id="exchange"><p>Geef deze code aan je klasgenoot.</p><strong>'+code66(own)+'</strong><p>'+escapeHtml(own.text)+'</p><label for="otherCode">Code van je klasgenoot</label><input id="otherCode" maxlength="20" autocomplete="off" spellcheck="false" placeholder="Woord en twee cijfers"><p role="alert" id="codeError"></p><div id="actions"></div></div>');
 const input=$('otherCode');input.value=previous;
 function check(){
  const item=read66(input.value,state.clues);
  if(item.error){$('codeError').textContent=item.error;input.focus();return}
  compare66(item,true)
 }
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check()}};
 $('actions').append(addButton('Terug',()=>group(3)),addButton('Vergelijk platen',check,true));input.focus()
}
function compare66(item,preview=false){
 const mine=state.clues[state.ownClue];
 const parts=[['Jouw vondst',clueScene(mine),mine],['Van je klasgenoot',item.scene,item.clue]];
 const body=parts.map(([label,scene,c])=>'<section><small>'+label+' · '+code66(c)+'</small><img alt="'+escapeHtml(scene.title)+'" src="'+scene.image+'"><p>'+escapeHtml(c.text)+'</p></section>').join('');
 modal('Wat voegt de ander toe?','<div id="pair">'+body+'</div><div id="actions"></div>');
 $('actions').append(addButton(preview?'Andere code':'Terug',()=>preview?exchange66():group(4)));
 if(preview)$('actions').append(addButton('Gebruik deze vondst',()=>{changePair68(state.ownClue,item.code);save();group(3)},true))
}

function feedback67(step,value,sources,previous){
 const words=s=>(s||'').toLowerCase().match(/[a-zà-ÿ0-9]+/g)||[];
 const clean=s=>words(s).join(' ');
 const hints=[
 'Welk detail maakt deze aanwijzing belangrijk voor jou?',
 'Noem twee gebeurtenissen. Welke kwam eerst?',
 'Noem twee mensen. Wat deed of voelde ieder van hen?',
 'Vertel de ontdekking van je klasgenoot na alsof je die thuis uitlegt.',
 'Leg uit wat de tweede vondst toevoegt aan de eerste.',
 'Wat kun je nog niet weten? Stel daar een vraag over.'
 ];
 if(!enough(value))return hints[step]+' Gebruik minstens vier verschillende woorden.';
 if(sources.some(s=>clean(s)===clean(value)))return 'Dat staat al op de kaart. '+hints[step];
 if(previous.some(s=>clean(s)===clean(value)))return 'Dit schreef je eerder al. '+hints[step];
 return ''
}

function changePair68(index,code){
 const oldCode=state.otherCode||'',next=code||'';
 if(state.ownClue===index&&oldCode===next)return;
 const drafts=state.pairNotes??={};
 const peers=state.peerNotes??={};
 peers[oldCode]=state.peer||'';
 drafts[state.ownClue+'|'+oldCode]=state.team.slice(2,4);
 state.otherCode=next;
 state.ownClue=index;
 state.peer=peers[next]||'';
 const saved=drafts[index+'|'+next]||[];
 state.team[2]=saved[0]||'';
 state.team[3]=saved[1]||'';
}

const questions69={
 'a-geluid':'Welke woorden zou je veranderen als het geluid van iemand anders kwam?',
 'a-uitzicht':'Wat kon iemand vanuit dit raam missen dat iemand op straat wel zag?',
 'a-nacht':'Wat zegt de plek waar het gezin sliep over de nacht? Wat weet je nog niet over hun gevoel?',
 'a-nacht-onzeker':'Welke twee redenen kun je bedenken om in de kelder te blijven? Hoe kun je ze uit elkaar houden?',
 'a-beleving':'Hoe kan iemand opgelucht zijn en toch binnen willen blijven?',
 'a-bron':'Welke zin in jullie uitleg zou je aan het gezin zelf willen voorleggen?',
 'b-schaar':'Wat maakt de vondst van verband naast de scharen belangrijk voor jullie uitleg?',
 'b-verband':'Wat zou je bij die voorwerpen denken als je het verslag nooit had gelezen?',
 'b-ontmoeten':'Wie kon er na het herstel weer iets doen wat eerder niet kon?',
 'b-inventaris':'Welk detail van het opruimen ken je alleen uit de schildering?',
 'b-sporen':'Wat zou je nog willen weten voordat je uit deze spullen afleidt hoe de zaal werd gebruikt?',
 'b-herstel':'Waarom kon het voor de familie langer duren voor het gewone leven terugkwam?',
 'c-woorden':'Hoe vertel je dat mensen elkaar begrepen zonder hun precieze woorden te verzinnen?',
 'c-gebaar':'Welk ander gebaar had hetzelfde kunnen betekenen? Wat zegt dat over jullie uitleg?',
 'c-ruil':'Wat vertelt de ruil over het contact? Weet je ook waarvoor de inkt bedoeld was?',
 'c-identiteit':'Hoe beschrijf je de ruil als je de naam van de Amerikaan weglaat?',
 'c-gast':'Wat weet je over de gast? Wat zou je het gezin nog willen vragen?',
 'c-kaars':'Waardoor zou je twee Amerikanen in dit verhaal voor dezelfde persoon kunnen houden?',
 'd-meubels':'Wat veranderde er voor de vaste bezoekers toen de zaal een ander doel kreeg?',
 'd-doel':'Wie kon het gebouw nog gebruiken en wie moest een andere plek zoeken?',
 'd-ziekenhuis':'Hoe zou een gewonde de zaal beschrijven? En hoe zou de caféhouder dat doen?',
 'd-onzeker':'Als de bedden anders stonden, welk deel van jullie uitleg blijft dan overeind?',
 'd-gevolg':'Welke dagelijkse gewoonte kon door het andere gebruik van het gebouw veranderen?',
 'd-tijd':'Waarom maakt de volgorde van vertrek en opruimen uit voor jullie uitleg?',
 'a-bron-schoolfoto':'Welke uitspraak over de school kun je controleren met alleen de buitenkant?',
 'a-bron-cafefoto':'Wat kan er tussen die dag en het maken van de foto aan het uitzicht veranderd zijn?',
 'b-contextspoor':'Zou jullie uitleg veranderen als de scharen in een andere hoek lagen? Waarom?',
 'b-gevelspoor':'Welke tweede bron zou je naast de foto leggen om te weten wat er binnen gebeurde?',
 'c-briefgrens':'Wat blijft er van jullie uitleg over als er met de inkt geen brief is geschreven?',
 'c-ander-kaars':'Hoe zou je het gesprek beschrijven zonder iemand woorden in de mond te leggen?',
 'd-schoolvergelijking':'Kunnen twee kamers achter dezelfde gevel heel anders gebruikt zijn? Geef een voorbeeld.',
 'd-bronfunctie':'Wat zou je aan een ooggetuige vragen om de geschilderde zaal te controleren?'
};

function checkStory69(side=0){
 const partner=read66(state.otherCode,state.clues).clue;
 const clue=side?partner:state.clues[state.ownClue];
 const question=clue?questions69[clue.id]:'Wat hoorde je van je klasgenoot en wat hebben jullie er zelf uit afgeleid?';
 modal(side?'2 van 2 · De andere vondst':'1 van 2 · Jouw vondst',
 '<section id="test69"><small>Aanwijzing</small><p id="fact69"></p><small>Jullie uitleg</small><p id="claim69" tabindex="0"></p><strong id="ask69"></strong></section><div id="actions"></div>');
 excerpt($('fact69'),clue?.text||state.peer);
 excerpt($('claim69'),state.team[2]);
 $('ask69').textContent=question;
 const edit=addButton('Uitleg aanpassen',()=>{group(4);$('task').textContent=question;$('entry').focus()});
 if(side)$('actions').append(addButton('Terug',()=>checkStory69(0)));
 $('actions').append(edit,addButton(side?'Naar slotvraag':'Andere vondst',()=>side?group(5):checkStory69(1),true));
}

 function excerpt(el,text){
  const parts=text.trim().replace(/\s+/g,' ').match(/.{1,110}(?:\s+|$)|.{1,110}/g)||[''];
  let index=0;
  el.textContent=parts[0];
  if(parts.length<2)return;
  const next=addButton('',()=>{index=(index+1)%parts.length;render()});
  next.className='tool';
  function render(){el.textContent=parts[index];next.textContent=(index===parts.length-1?'Terug naar begin':'Lees verder')+' · '+(index+1)+'/'+parts.length}
  render();el.after(next)
 }

function key70(){return state.ownClue+'|'+(state.otherCode||'')}
function first70(){return state.firstClaims?.[key70()]}
function remember70(){
 state.firstClaims??={};
 state.firstClaims[key70()]??=state.team[2];
 save()
}
function compare70(back){
 const clean=s=>(s||'').trim().replace(/\s+/g,' ');
 const first=clean(first70()),now=clean(state.team[2]);
 const changed=now&&now!==first;
 modal(changed?'Wat is er veranderd?':now?'Jullie uitleg bleef gelijk':'Jullie eerste uitleg',
 '<section id="test69"><small>Voor de tegenvragen</small><p id="before70"></p>'+
 (changed?'<small>Nu</small><p id="now70"></p>':'')+
 '<strong id="prompt70"></strong></section><div id="actions"></div>');
 excerpt($('before70'),first);
 if(changed)excerpt($('now70'),now);
 $('prompt70').textContent=changed?'Welke woorden hebben jullie aangepast? Welke aanwijzing gaf de doorslag?':now?'Welk detail uit elke vondst ondersteunt jullie uitleg? Wat zou jullie van gedachten doen veranderen?':'Welke twee details willen jullie in de nieuwe uitleg gebruiken?';
 $('actions').append(addButton('Terug',back),addButton('Uitleg aanpassen',()=>{group(4);$('entry').focus()},true))
}

function reportButton71(back){
 const b=addButton('Mijn verslag',()=>report71(back));b.className='tool';return b
}
function note71(){
 const record=state.reasons71?.[key70()];
 return record&&record.claim===state.team[2]&&record.peer===state.peer?record.text:''
}
function report71(back){
 const changed=first70()?.trim()!==state.team[2]?.trim();
 modal('Mijn verslag','<section id="test69"><small>Onze uitleg</small><p id="claim71"></p><label for="reason71" id="why71"></label><textarea rows="2" maxlength="300" id="reason71" placeholder="Dit detail gaf de doorslag …"></textarea><small>Je bewaart de antwoorden op dit apparaat. Laat namen weg.</small></section><div id="actions"></div>');
 excerpt($('claim71'),state.team[2]||'Nog geen uitleg ingevuld.');
 $('why71').textContent=changed?'Welk detail veranderde jullie uitleg? Waarom?':'Welk detail overtuigde jullie om bij de uitleg te blijven?';
 const t=$('reason71');t.value=note71();
 t.oninput=()=>{state.reasons71??={};state.reasons71[key70()]={claim:state.team[2],peer:state.peer,text:t.value};save()};
 $('actions').append(addButton('Terug',back),addButton('Bewaar als HTML',()=>{
  const url=URL.createObjectURL(new Blob([html71()],{type:'text/html;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='Mesch-1944-mijn-verslag.html';
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
 },true))
}
function html71(){
 const partner=read66(state.otherCode,state.clues).clue;
 const own=state.clues[state.ownClue];
 const row=(title,value)=>'<section><h3>'+escapeHtml(title)+'</h3><p>'+escapeHtml(value?.trim()||'Nog in te vullen')+'</p></section>';
 return '<!doctype html><html lang="nl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><title>Mesch 1944 · Mijn verslag</title><style>@page{size:A4;margin:16mm}body{max-width:44rem;margin:auto;padding:5%;color:#213b35;background:#f7f4eb;font:17px/1.45 Georgia,serif}header,h2{border-top:2px solid #987341;padding-top:.45em}h1,h2,p{margin:.25em 0 .55em}small,h3{font:bold .8em system-ui;color:#765529;letter-spacing:.04em;margin:0}section{break-inside:avoid;margin:.75em 0}h2{break-after:avoid;font-size:1.25em}p{white-space:pre-wrap;overflow-wrap:anywhere}@media print{body{padding:0;background:white;font-size:11pt}}</style><body><header><small>MESCH · 12 SEPTEMBER 1944</small><h1>Mijn onderzoek</h1></header>'+
 '<h2>De twee vondsten</h2>'+row('Mijn aanwijzing',own?.text)+row('Waarom ik deze koos',state.ownNote)+
 (partner?row('Aanwijzing van mijn klasgenoot',partner.text):'')+row('Wat ik van de ander begreep',state.peer)+
 '<h2>Onze reconstructie</h2>'+row('Volgorde',state.team[0])+row('Twee perspectieven',state.team[1])+
 '<h2>Onze conclusie</h2>'+row('Voor de tegenvragen',first70())+row('Nu',state.team[2])+row('Wat de doorslag gaf',note71())+row('Vraag aan een ooggetuige',state.team[3])+
 '<h2>Voor de nabespreking</h2>'+row('Bij mijn vondst',questions69[own?.id])+row('Bij de andere vondst',questions69[partner?.id]||'Wat hoorde je van je klasgenoot en wat hebben jullie er zelf uit afgeleid?')+'</body></html>'
}

const split72={
 a:['De soldaat loopt door. De vrouw uit het café wacht nog even. Wie wil je spreken voor je ze uit het oog verliest?','Ik haal de soldaat in.','Ik blijf bij de vrouw uit het café.'],
 b:['Buiten wenkt James. Bij de school staat een meisje dat iets wil zeggen. Je kunt maar één kant op.','Ik volg James de straat op.','Ik loop naar het meisje.'],
 c:['Het meisje blijft bij de schooldeur staan. De vrouw uit het café roept om hulp. Bij wie blijf je?','Ik wacht tot het meisje durft te praten.','Ik ga kijken wat de vrouw nodig heeft.'],
 d:['Je bent weer terug op de dag van de bevrijding. In het café begint het opruimen. Bij de school kijkt een meisje naar buiten.','Ik help in het café.','Ik ga naar het meisje bij de school.']
};
const pair72={
 heg:'Zijn hand zegt stop. Achter hem lijkt de weg vrij. Waar vertrouw je op?',
 wei:'Haar hand zie je. Wat zij achter de muur heeft gezien, blijft voor jou verborgen.',
 a:'De mensen bij de ingang en de soldaten kijken vanaf verschillende plekken. Wie kan de straat overzien?',
 b:'De emmer vertelt iets over het werk van nu. Wat vertellen de spullen bij de bar over eerder?',
 c:'Stel dat je tegen de muur staat. Hoe trek je de aandacht van de man op de weg zonder te roepen?',
 d:'Stel je voor dat je met een vol dienblad tussen de bedden door moet. Waar liep je vroeger langs?',
 feest:'De omhelzing valt op. Zou je de mensen bij de deur ook hebben gezien als je alleen daarnaar keek?',
 stil:'Het meisje en de vrouw zitten dicht bij elkaar. Zouden ze om dezelfde reden hier willen blijven?'
};
const leave72={
 'a-afscheid':'James kijkt naar het raam. ‘Ik dacht dat iedereen buiten was. Wie heb ik nog meer gemist?’',
 'a-ander-afscheid':'De vrouw kijkt naar de school. ‘Ik hoorde ze juichen. Kon je dat beneden in de kelder ook horen?’',
 'b-afscheid':'James blijft bij de cafédeur staan. ‘We moeten verder. Wie helpt haar straks met de rest?’',
 'b-ander-afscheid':'Het meisje kijkt naar je op. ‘Als de tafels weer staan, mag ik dan op mijn oude plek zitten?’',
 'c-afscheid':'Het meisje kijkt even naar boven. ‘Denk je dat we vannacht weer boven kunnen slapen?’',
 'c-ander-afscheid':'De vrouw glimlacht. ‘Ik ken geen woord Engels. Denk je dat hij me begrijpt als ik een kopje voor hem neerzet?’',
 'd-afscheid':'De vrouw kijkt de zaal rond. ‘Ik weet nog waar elke tafel stond. En toch… waar begin ik?’',
 'd-ander-afscheid':'Het meisje kijkt naar het café. ‘Als de bedden weg zijn, is het dan meteen weer zoals vroeger?’'
};
const portraits76=[
 ['meisje','Het meisje kijkt omhoog bij het raam van de school.'],
 ['vrouw','De cafébewoonster glimlacht vermoeid in het licht van het raam.'],
 ['james','James kijkt opzij naar de huizen langs de weg.']
];
function goodbye72(p){
 const id=state.choices.at(-1).scene;
 const village=state.farewell72===1,seen=meeting74(),look=seen&&state.farewell72===3;
 if(look){
  panelContent('Eerder · verbeeld gesprek',seen.reply.title,seen.reply.body,true);
  const quote=document.createElement('p');quote.className='student-reply';quote.textContent='Jij — '+seen.words;
  p.querySelector('p').before(quote);
  const nav=document.createElement('div');nav.className='choices';
  nav.append(addButton('Terug naar het afscheid',()=>{state.farewell72=0;save();render(true)},true));p.append(nav);
  return setPlate(seen.reply.image,seen.reply.title)
 }
 panelContent(village?'Mesch · 12 september 1944':'Een laatste vraag · verbeeld gesprek',village?'Mesch is bevrijd.':'Voor je weggaat',village?'Maar voelt iedereen zich al vrij?':(seen?.line||leave72[id]),!village);
 const box=document.createElement('div');box.className='choices';
 if(!village&&seen)box.append(addButton('Ons gesprek terugzien',()=>{state.farewell72=3;save();render(true)}));
 box.append(addButton(village?'Naar de nabespreking':'Kijk terug naar het dorp',()=>{state.farewell72=village?2:1;save();render(true)},true));p.append(box);
 if(village)return setPlate(opening,'Mesch van boven');
 const [name,description]=portraits76[SCENES[id].role];
 return setPlate('beelden/portret-'+name+'-afscheid.webp',description)
}

REACTIONS['a-verbind-2']=['‘Schuif eens op. Ja, zo past het. Weet je wat ik het liefste wil? Eén nacht in mijn eigen bed.’','‘Ik zet mijn voet op de eerste tree. Nee, wacht. Ga jij maar voor.’'];
REACTIONS['b-verbind-2']=['‘Help je even tillen? Nee, een stukje terug. Dáár stond onze tafel altijd.’','‘Die mag je laten staan. Er zit een barstje in, maar ik weet nog precies van wie dat kopje was.’'];
REACTIONS['c-verbind-2']=['‘Ink? O, inkt! Ik dacht dat hij me iets wilde laten lezen. Zag jij wat hij aanwees?’','‘Cigarettes, ja. Maar hij wijst alweer naar de meester. Wat wil hij terug, denk je?’'];

const lastWords74={
 'a-4-1':[
 'James kijkt naar het raam. ‘Je vroeg of ik jullie kon zien. Zou ik ook zijn doorgelopen als ik wist dat er iemand achter dat raam stond?’',
 'James blijft even staan. ‘Die stappen op de trap… Hoe lang zou jij wachten voor je durft te roepen wie er is?’'],
 'a-4-2':[
 'De vrouw kijkt de straat uit. ‘Als ik straks vertel wie er allemaal buiten stond, wie vergeet ik dan?’',
 'De vrouw kijkt de zaal rond. ‘Als je straks buiten staat, hoe vertel je dan wat je hier binnen zag?’'],
 'b-4-1':[
 'James kijkt de straat uit. ‘Als ik hier morgen koffie drink, wie vertelt me dan nog wat deze zaal geweest is?’',
 'James fronst. ‘Dat verband waar je over vertelde… Zou iemand hier nog weten voor wie het was?’'],
 'b-4-2':[
 'Het meisje kijkt naar je op. ‘Als mijn stoel er weer staat, komen dan ook dezelfde mensen terug?’',
 'Het meisje denkt even na. ‘Als ik thuis onze schaar zie liggen, denk ik straks aan het café. Jij ook?’'],
 'c-4-1':[
 'Het meisje aarzelt. ‘Je vroeg of het James was. Als ik zijn naam niet weet, hoe vertel jij dan straks wie er bij ons sliep?’',
 'Het meisje kijkt even naar boven. ‘Je vroeg waar wij sliepen. Denk je dat we vannacht weer boven kunnen slapen?’'],
 'c-4-2':[
 'De vrouw probeert het zachtjes. ‘Coffee? Zo ongeveer? Zou ik het durven als hij hier echt voor me stond?’',
 'De vrouw glimlacht even. ‘Als hij er straks twee neerzet, zou dat betekenen dat ik erbij mag komen zitten?’'],
 'd-4-1':[
 'De vrouw denkt terug aan haar tafel. ‘Ik weet nog precies waar die stond. Wie komt er straks weer bij me zitten?’',
 'De vrouw kijkt om zich heen. ‘Als we het laatste verband hebben opgeruimd, voelt het dan meteen weer als mijn café?’'],
 'd-4-2':[
 'Het meisje kijkt op. ‘Je vroeg wat je gemist had. In hoeveel huizen zouden nog mensen beneden zitten?’',
 'Het meisje staat bij het raam. ‘Nu sta ik hier, net als jij daarnet. Zou iemand buiten mij zien als ik niet zwaai?’']
};
function meeting74(){
 const choice=state.choices.find(c=>/^[abcd]-4-[12]-onderzoek$/.test(c.scene));
 if(!choice)return null;
 const ask=SCENES[choice.scene],option=ask.options[choice.option];
 return {line:lastWords74[choice.scene.replace('-onderzoek','')][choice.option],words:option.label,reply:SCENES[option.to]}
}

Object.assign(SCENES['a-2-1-onderzoek'],{title:'Onder één deken',body:'Kijk naar de schoenen. Wie zou er naast het meisje kunnen zitten? Bedenk twee mogelijkheden. Welk detail mis je om te kunnen kiezen?'});
Object.assign(SCENES['b-5-2-ontdekking'],{title:'Een pet aan de haak',body:'De pet hangt er nog. Is de eigenaar net weg of komt hij zo terug? Bedenk wat je aan de vrouw zou vragen om daarachter te komen.'});
Object.assign(SCENES['c-ander-5-1-onderzoek'],{title:'Een vel papier',body:'De soldaat vouwt het papier dicht. Welke zin over de ruil zou jij thuis durven voorlezen? Het verslag noemt inkt en sigaretten. Wat er in een brief stond, weten we niet.'});
Object.assign(SCENES['d-5-1-ontdekking'],{title:'Een lege bank',body:'Een voorbijganger ziet een lege bank en denkt dat het café dicht is. Wat zou jij hem vertellen over het gebruik van de zaal?'});

SPEAKING['b-keuze-1']=['‘Help je me de kist uit te pakken? Wat wil je eerst bekijken?’',['De schaar vooraan.','Een rol verband.']];
Object.assign(SCENES['b-keuze-1'],{title:'De houten kist'});
Object.assign(SCENES['b-1-1-ontdekking'],{title:'Waarvoor diende de schaar?',body:'Kijk naar de arm op de voorgrond. Waar zou een schaar bij kunnen helpen? Het verslag noemt zowel scharen als verband.'});
Object.assign(SCENES['a-1-2-onderzoek'],{title:'Tussen de gordijnen',body:'Je ziet een uniform en een laars. Wat zou je nog moeten zien om deze man later te herkennen?'});
Object.assign(SCENES['a-3-1-onderzoek'],{title:'Licht achter het raam',body:'Je kijkt van buiten naar binnen. De lamp brandt. Welke kamer kun je vanaf hier niet zien?'});
Object.assign(SCENES['a-5-1-onderzoek'],{title:'Een smal uitzicht',body:'Kijk langs de schouder van het meisje naar buiten. Wat kan iemand op straat zien dat zij mist?'});
Object.assign(SCENES['a-verbind-4'],{title:'Wat zou je naar huis schrijven?',body:'Stel dat James één zin over de schoolwoning opschrijft. Wat kan hij zelf gezien hebben en waarvoor heeft hij het meisje nodig?'});
Object.assign(SCENES['c-2-1-onderzoek'],{title:'Een vlek op je duim',body:'Zie je de blauwe vlekken? De meester gaf een soldaat inkt. Bedenk twee dingen die hij daarmee kon doen. Welke kun je bewijzen?'});
Object.assign(SCENES['c-2-2-onderzoek'],{title:'Aan weerszijden van de tafel',body:'De sigaretten en de inkt liggen op tafel. Leg uit wie wat gaf. Hoe zou je dat zonder woorden uitbeelden?'});
Object.assign(SCENES['c-ander-5-1-ontdekking'],{title:'Een gesloten envelop',body:'Wat zou je de soldaat willen vragen voordat je vertelt aan wie hij schreef? We kennen de ruil. De schilder heeft de brief erbij bedacht.'});
Object.assign(SCENES['d-1-1-onderzoek'],{title:'Onder de tafel',body:'Eén stoel ligt op zijn kant. Bedenk twee redenen waarom die daar kan liggen. Wie zou je kunnen vertellen welke klopt?'});
Object.assign(SCENES['d-2-2-onderzoek'],{title:'In een schortzak',body:'Waarvoor zou iemand de schaar en de rol verband samen kunnen gebruiken? Kun je aan de zak zien wie hier verzorgd werd?'});
Object.assign(SCENES['d-3-2-ontdekking'],{title:'Een kast met kopjes',body:'Aan de kopjes alleen zie je niet dat de zaal tijdelijk als ziekenhuis diende. Waar heb je die informatie wél gevonden?'});

// Elke keuze bepaalt de latere plaat én het perspectief van de laatste veldopdracht.
const stops83=[
 {title:'Twee mensen, één straat',prompt:'Het meisje wil weten wat er gebeurt. Waar ga je voor haar kijken?',labels:['Ik ga naar het hek.','Ik blijf bij het raam.'],
 echo:['Je ging naar het hek. Wie bleef voor jou achter de ramen verborgen?','Je bleef bij het raam. Wat zou je vanaf het hek wél hebben gezien?']},
 {title:'De eerste gast',prompt:'De vrouw heeft één paar handen. Waar begin jij?',labels:['Ik maak de ingang vrij.','Ik maak binnen een tafel klaar.'],
 echo:['Je begon bij de ingang. Wie zou je als eerste binnenvragen?','Je maakte een tafel klaar. Wie mis je nog aan tafel?']},
 {title:'Terug naar de kennismaking',prompt:'Stel dat James de meester nog zoekt. Waar probeer je het met gebaren?',labels:['Ik wijs de weg op straat.','Ik beeld binnen uit wie we zoeken.'],
 echo:['Je wees de weg. Hoe wist je dat James je begreep?','Je beeldde een beroep uit. Wat kon James verkeerd begrijpen?']},
 {title:'Wat bleef er over?',prompt:'De soldaat gaat vertrekken. Wat wil je straks aan de bewoners vertellen?',labels:['Wat je vanaf de straat kon zien.','Wat je binnen in de zaal ontdekte.'],
 echo:['Je koos de straat. Wat zou een voorbijganger nooit raden?','Je koos de zaal. Hoe leg je buiten uit wat je binnen zag?']}
];
function opdracht83(record,back,finish){
 const role=state.start,inside=record.choice,stop=stops83[role];
 let history=[],step=0;
 const prior=Array.isArray(record.steps83)?record.steps83.slice(0,3):[];
 function commit(i){record.steps83=prior.slice(0,step);record.steps83.push(i);prior[step++]=i;save()}
 function show(title,lead,prompt,labels,choose){
  if(step<prior.length&&Number.isInteger(prior[step])&&labels[prior[step]]!==undefined){
   const i=prior[step++];choose(i);return
  }
  modal(title,'<small>Verbeelde opdracht · '+escapeHtml(ROLES[role].name)+'</small><p class="voice83"></p><p id="prompt83"></p><div id="actions83"></div>');
  const quote=$('modal').querySelector('.voice83');quote.textContent=lead;
  if(role===0||role===3){
   const [pic,alt]=SPOT[spotKey(1)],image=document.createElement('img');image.className='ref83';image.alt=alt;image.src='beelden/'+pic+'.webp';quote.before(image)
  }
  $('prompt83').textContent=prompt;
  const actions=$('actions83');
  labels.forEach((v,i)=>actions.append(addButton(v,()=>{commit(i);choose(i)})));
  const restart=addButton('Andere keuze',back);restart.className='tool';actions.append(restart)
 }
 function done(note,reply){
  modal(stop.title,'<p id="result83"></p><p id="reply83" class="voice83"></p><div id="actions83"></div>');
  $('result83').textContent=note;
  $('reply83').textContent=ROLES[role].name+' · verbeeld gesprek — ‘'+reply+'’';
  $('actions83').append(addButton('Opnieuw proberen',()=>{record.steps83=[];save();opdracht83(record,back,finish)}),addButton('Bewaar in mijn logboek',()=>{
   record.note=note;record.reply83=reply;finish()
  },true))
 }
 if(role===0){
  const words=inside?['Er staan mensen voor de school.','Iedereen buiten is opgelucht.','Een soldaat staat op straat.']:['De mensen in de kelder zijn rustig.','Er staan mensen bij het gebouw.','Er staan soldaten op de weg.'];
  const guess=inside?1:0;
  let hint='‘Ik wil dit aan mama vertellen. Help je me één zin weg te strepen?’';
  function edit(){
   show('Streep één zin weg',hint,'Welke zin gaat verder dan wat je op de plaat kunt zien?',words,i=>{
    if(i!==guess){prior.splice(--step);record.steps83=prior.slice();save();hint='‘Dat kun je aanwijzen. Zoek de zin waarin we denken te weten wat iemand voelt.’';edit();return}
    const kept=words.filter((_,j)=>j!==i);
    const replies=inside?['Van hier lijken ze zo klein. Ik zoek steeds de jas van mama tussen al die mensen.','Eén soldaat keek even omhoog. Zou hij mij ook achter het glas hebben gezien?']:['Bij het hek durfde ik niet te roepen. Wat fijn dat jij even voor me keek.','Soldaten op de weg… Toen ik alleen hun stappen hoorde, wist ik niet eens met hoeveel ze waren.'];
    show('Wat vertel je haar?', '‘Je hebt gelijk. Ik kan niet voor iedereen spreken.’','Kies de zin die je als eerste aan haar zou doorgeven.',kept,j=>done('Mijn bericht — '+kept[j],replies[j]))
   })
  } edit()
 }else if(role===1){
  const jobs=inside?['De tafel afnemen','Een stoel aanschuiven','Een kopje neerzetten']:['De emmer verzetten','De deur openen','De vloer drogen'];
  function order(){
   show('Jouw werkvolgorde',history.length?history.map((v,i)=>(i+1)+'. '+jobs[v]).join('  ·  '):'‘Normaal weet ik precies waar alles staat. Nu moet ik zelfs mijn eigen emmer zoeken.’',
    history.length?'Wat doe je daarna? De laatste klus blijft vanzelf over.':'Kies je eerste klus. Leg straks uit waarom die voorrang kreeg.',
    jobs.filter((_,i)=>!history.includes(i)),i=>{
     history.push([0,1,2].filter(v=>!history.includes(v))[i]);
     if(history.length<2){order();return}
     history.push(3-history[0]-history[1]);
     const replies=inside?{
      '012':'Een schone tafel, een stoel en dan het kopje. Zo deed mijn vader het ook. Waarom koos jij die volgorde?',
      '021':'Het kopje staat dicht bij de rand. Wat kan er gebeuren als ik de stoel aanschuif?',
      '102':'Nu moet ik over de stoel heen reiken om te poetsen. Waar kan ik het beste gaan staan?',
      '120':'Schuif jij de stoel even terug en til je het kopje op? Dan kan ik ook de laatste kruimels wegvegen.',
      '201':'Dat kopje op het vuile blad… Ik zie mezelf dat ook doen als ik moe ben. Houd jij het even vast?',
      '210':'Alles staat al klaar. Hoe maken we de tafel nog schoon zonder iets om te stoten?'
     }:{
      '012':'De emmer is weg, maar de eerste gast stapt op een natte vloer. Hoe zou jij hem waarschuwen?',
      '021':'Eerst ruimte maken en drogen. Nu de deur open kan, vraag ik me af wie er als eerste terugkomt.',
      '102':'De deur zwaait bijna tegen de emmer. Kun jij hem tegenhouden terwijl ik de emmer verzet?',
      '120':'De deur staat open. Hoe kunnen gasten de emmer ontwijken terwijl ik de vloer droog?',
      '201':'Ik haal de emmer weg en zie eronder nog een natte kring. Wat zou jij nu doen?',
      '210':'De vloer is droog. Vanaf de deur zie ik opeens die emmer nog staan. Waar zetten we hem neer?'
     };
     done(history.map(i=>jobs[i]).join(' → '),replies[history.join('')])
    })
  } order()
 }else if(role===2){
  const signs=inside?['Ik schrijf in de lucht.','Ik wijs naar de school.']:['Ik wijs naar de bocht.','Ik wenk James om mee te lopen.'];
  show('Zonder woorden','‘Teacher? Ik ken het woord in jouw taal niet.’','Kies een gebaar. Doe het voor, zonder te praten.',signs,i=>{
   const mistake=inside?['Een brief? Wil je dat ik schrijf?','De school? Moet ik daar naar binnen?']:['Daarheen? Moet ik hier afslaan?','Meekomen? Tot aan welk huis?'];
   const clarify=inside?['Ik doe alsof ik voor de klas sta.','Ik teken een persoon bij een school.']:['Ik loop voor tot aan de deur.','Ik wijs de school aan en wacht.'];
   const replies=inside?[
    'O, je schreef op een schoolbord! Ik dacht even dat je een brief wilde. Nu snap ik wie we zoeken.',
    'Eerst dacht ik aan een brief. Bij dat poppetje voor de school valt het kwartje. De meester!',
    'Eerst het gebouw, nu iemand voor de klas. Kun jij me ook laten zien hoe ik hem begroet?',
    'Je tekent iemand bij de school. Goed dat je dat doet. Ik was zo naar binnen gelopen.'
   ]:[
    'Ik dacht dat ik de hoek al om moest. Zonder jou was ik de deur voorbijgelopen.',
    'Je wacht tot ik terugwijs. Dat helpt. Ik knik soms ook als ik iets niet begrijp.',
    'Ik zag je wenken. Eerlijk gezegd was ik blij dat ik even achter iemand aan kon lopen.',
    'Je wenkt me en wijst dan de school aan. Mag ik nog even bij je blijven tot hij opendoet?'
   ];
   show('James twijfelt','‘'+mistake[i]+'’','Hoe maak je het duidelijker? Probeer ook dit gebaar.',clarify,j=>done(signs[i]+' '+clarify[j],replies[2*i+j]))
  })
 }else{
  const cards=[['Op de plaat staan bedden.',0],['De zaal diende tijdelijk als ziekenhuis.',1],['De soldaat miste zijn eigen bed.',2]];
  const labels=['Dat zie ik op de plaat.','Dat lees ik in het verslag.','Dat is een vermoeden.'];
  const order=inside?[1,2,0]:[2,0,1];
  function sort(hint){
   const [claim,right]=cards[order[history.length]];
   const feedback=['De bedden kun je aanwijzen.','Het verslag noemt de functie van de zaal.','Wat hij voelde, zou je hem zelf moeten vragen.'];
   show('Sorteer de uitspraken · '+(history.length+1)+' van 3',hint||(history.length?feedback[order[history.length-1]]:'‘Ik ga weg. Jij blijft hier met een verhaal over mij.’'),claim,labels,i=>{
    if(i!==right){prior.splice(--step);record.steps83=prior.slice();save();sort(['Kijk naar het meubilair. Wat kun je aanwijzen?','Het gaat om de functie van de zaal. Welke bron noemt die?','Kun je aan een bed zien waar iemand naar verlangt?'][right]);return}
    history.push(claim);if(history.length<3){sort();return}
    done('Ik zag de bedden op de plaat. Het verslag noemt het ziekenhuis. Heimwee was een vermoeden.',inside?'Iedere avond vouw ik mijn jas op als kussen. Wat ik dan denk, heb je me nog niet gevraagd.':'Vanaf de weg zie je alleen de gevel. Hoe vertel je iemand wat er achter die ramen gebeurde?')
   })
  } sort()
 }
}
