const urls=["https://sites.google.com/view/wereldoorlogen/homepage","https://sites.google.com/view/wereldoorlogen/homepage/doel-en-werkwijze","https://sites.google.com/view/wereldoorlogen/homepage/trigger-groep-8","https://sites.google.com/view/wereldoorlogen/homepage/les-a-8-nederland-in-oorlog-bezetting","https://sites.google.com/view/wereldoorlogen/homepage/les-b-8-uitsluiting-vervolging-en-onderduiken","https://sites.google.com/view/wereldoorlogen/homepage/les-d-8-bevrijding-herinneringen-en-stolpersteine","https://sites.google.com/view/wereldoorlogen/homepage/les-c-8-verzet-hulp-en-gevaarlijke-keuzes","https://sites.google.com/view/wereldoorlogen/homepage/les-f-8-presentatie"];
const lessons=[
// Per onderzoek twee vragen met elk twee verschillende sporen.
['Trigger','Van de ene oorlog naar de andere',2,'Waarom was de vrede van 1918 kwetsbaar?',
 ['Nederland aan de grens','Neutraliteit','Nederland bleef in de Eerste Wereldoorlog neutraal. Toch kwamen er vluchtelingen over de grens.','De Dodendraad','Een elektrische grensversperring scheidde mensen aan de Belgisch-Nederlandse grens. Ook buiten het slagveld veranderde het leven.'],
 ['Europa na 1918','Onvrede','Veel Duitsers vonden de vredesvoorwaarden na de Eerste Wereldoorlog oneerlijk. Politici konden die onvrede gebruiken.','Crisis','Tijdens de economische crisis raakten veel mensen hun baan kwijt. Beloften van werk en orde spraken sommigen aan.'],
 'Zet de twee oorlogen in de tijd. Noem een gevolg van de eerste en een probleem dat daarna bleef bestaan.'],
['Les A','Wie beslist er nog?',3,'Hoe veranderde de bezetting het dagelijks leven?',
 ['Nederland in mei 1940','De grens','Nederland probeerde opnieuw neutraal te blijven. Op 10 mei 1940 viel het Duitse leger toch binnen.','Het bestuur','Na de Nederlandse overgave kregen de Duitse bezetters macht over het bestuur. De regering was naar Londen uitgeweken.'],
 ['Een gewone dag','Het nieuws','De bezetter bepaalde mee welke berichten kranten mochten publiceren. Daardoor kregen lezers een beperkt beeld.','De straat','Voorschriften over verduistering veranderden de avonden. Ook thuis moesten bewoners rekening houden met regels van de bezetter.'],
 'Kies een gewone bezigheid. Leg uit wie daar nu invloed op had en wat iemand daarvan merkte.'],
['Les B','Een lege plek in de klas',4,'Wat betekende uitsluiting voor één leerling?',
 ['Regels die uitsloten','Op school','Joodse kinderen moesten vanaf 1941 naar aparte scholen. Klasgenoten werden van elkaar gescheiden.','Op straat','Verboden sloten Joodse mensen uit van steeds meer openbare plekken. Zelfs samen ergens naartoe gaan kon onmogelijk worden.'],
 ['Wat buiten beeld bleef','Onderduiken','Wie moest onderduiken kon familie en vrienden vaak lange tijd niet zien. Een adres moest geheim blijven.','Een naam bewaren','Een lege plaats vertelt niet wat er met een leerling is gebeurd. Voor een persoonlijk verhaal zijn bijvoorbeeld brieven of schoolgegevens nodig.'],
 'Schrijf een bijschrift dat een gevolg van uitsluiting uitlegt. Benoem ook wat je over één persoon nog zou moeten onderzoeken.'],
['Les C','Helpen onder druk',6,'Wat maakte helpen gevaarlijk?',
 ['Hulp organiseren','Een schuilplaats','Een onderduikadres moest geheim blijven. Bij ontdekking liepen zowel de onderduikers als de helpers gevaar.','Eten delen','Ook onderduikers hadden eten nodig. Hulp kon bestaan uit het regelen van voedsel of distributiebonnen.'],
 ['Informatie doorgeven','Een verboden krant','Mensen verspreidden in het geheim nieuws dat buiten de censuur viel. Wie werd betrapt kon worden opgepakt.','Zwijgen','Zwijgen kon iemand beschermen of voortkomen uit angst. Uit stilte alleen kun je iemands bedoeling niet afleiden.'],
 'Leg uit wie door een keuze geholpen kon worden en welk risico iemand liep. Welke bedoeling kun je niet zomaar invullen?'],
['Les D','Mesch, 12 september 1944',5,'Wat betekende bevrijding en waarom herdenken we?',
 ['De dag van de bevrijding','Een nacht in de kelder','Een gezin in de schoolwoning sliep die nacht nog in de kelder. Wat de gezinsleden voelden, staat daarmee niet vast.','De cafézaal','Een café dat als tijdelijk ziekenhuis had gediend moest weer worden opgeruimd. Een dorp bevrijden en het dagelijks leven hervatten kostten niet evenveel tijd.'],
 ['Herdenken','Een Stolperstein','Een Stolperstein brengt een naam terug op een plek die bij het leven van een slachtoffer van de naziver­volging hoorde. Gebruik de lesbron voor de echte naam.','Afwezigheid','Op een feestelijke straatplaat zie je niet wie er nooit meer terugkwam. Een persoonlijk document kan een afwezige een naam en een verhaal geven.'],
 'Vergelijk een ontdekking uit Mesch met een voorbeeld van herdenken uit les D. Wat kan een naam vertellen dat op een feestplaat ontbreekt?']
];
const key='museum9-v1',gameKey='tijdvak9-mesch-1',el=id=>document.getElementById(id);
let s=JSON.parse(localStorage.getItem(key)||'null');
const save=()=>localStorage.setItem(key,JSON.stringify(s)),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const button=(txt,fn,primary=false)=>'<button class="'+(primary?'gold':'')+'" onclick="'+fn+'">'+txt+'</button>';
const link=(n,txt)=>'<a href="'+urls[n]+'" target="_blank" rel="noopener">'+txt+' ↗</a>';
const error=t=>el('err').textContent=t;
function view(label,title,body,actions=''){error('');el('page').innerHTML='<small>'+label+'</small><h2 tabindex="-1">'+esc(title)+'</h2>'+body+'<footer>'+actions+'</footer>';el('page').querySelector('h2').focus({preventScroll:true});window.scrollTo(0,0)}
const game=()=>JSON.parse(localStorage.getItem(gameKey)||'null');
function home(){
 if(!s)return view('De wereldoorlogen · Onderzoek voor twee','Het museum van twee stemmen','<p>Hoe veranderden twee oorlogen het leven van gewone mensen? Jullie bouwen samen een museum voor groep 6. Speel elk op een eigen apparaat. Gebruik dit spel verspreid over de lessen.</p><div class="grid">'+button('Ik maak een tweetal','join(0)',true)+button('Ik heb een startcode','join(1)')+'</div>',button('Voor de leerkracht','teacher()')+link(0,'De lessen'));
 const i=s.notes.findIndex(x=>!x),done=s.notes.filter(Boolean).length;
 const title=i<0?'Les F · Samen presenteren':lessons[i][0]+' · '+lessons[i][1];
 const label=i<0?(s.stage==='done'?'Bekijk jullie museum':s.partner?'Verder met de presentatie':'Voeg jullie kaarten samen'):s.sources?.[i]||s.picks[i]!=null?'Verder met deze les':'Start deze les';
 view('Tweetal '+s.id+' · Speler '+'AB'[s.seat]+' · '+done+' van 5 vondsten',title,
 '<p>'+lessons.map((l,j)=>(s.notes[j]?'✓ ':'')+l[0]).join(' &nbsp; → &nbsp; ')+' → Les F</p><p>'+(i<0?'Jullie gaan op één scherm verder. Houd het andere logboek erbij.':(done?'Je vondst is bewaard. Ga verder als de klas aan deze les begint.':'Speel één hoofdstuk per les. Je voortgang blijft in deze browser bewaard.'))+'</p>'+(i===4&&game()&&!game().finished?'<a class="gold" href="mesch.html">Verder in Mesch</a>':button(label,i<0?'resumeFinal()':'chapter('+i+')',true)),
 button('Mijn logboek','book()')+button('Leerkracht','teacher()'))
}
function resumeFinal(){
 if(!s.partner)return finish();
 if(s.stage==='done')return showMuseum();
 if(s.stage==='slot')return exhibit();
 if(s.stage==='room')return present(s.last);
 plan()
}
function join(seat){
 const id=seat?'':String(1000+Math.floor(Math.random()*9000));
 view('Samen beginnen',seat?'Wat is jullie startcode?':'Geef deze startcode aan je maatje',seat?'<label>Vier cijfers van het andere scherm<input id="id" maxlength="4" inputmode="numeric"></label>':'<strong class="code">'+id+'</strong><p>Je maatje kiest op het tweede apparaat voor “Ik heb een startcode”.</p>',button('Start mijn onderzoek','create('+seat+','+Number(id)+')',true))
}
function create(seat,num){
 const id=String(num||el('id').value.trim());if(!/^[1-9]\d{3}$/.test(id))return error('Controleer de vier cijfers op het andere scherm.');
 s={id,seat,notes:Array(5).fill(''),picks:[],answers:[],q:''};save();home()
}
function card(i,seat=s.seat,pick=s.picks[i]){
 const data=lessons[i][4+(seat+i)%2];return [data[0],data[1+2*pick],data[2+2*pick]]
}
function observe(i){
 const d=lessons[i][4+(s.seat+i)%2];
 const l=lessons[i],a=(s.sources??=[])[i]??=['','','',''];
 view(l[0]+' · Kijkonderzoek',l[3],'<p>Bekijk de lesplaat en lees de tekst. Noteer drie dingen die je ziet. Bespreek daarna wat ze kunnen betekenen.</p><div class="grid">'+a.slice(0,3).map((v,j)=>'<label>Detail '+(j+1)+'<input id="d'+j+'" maxlength="90" value="'+esc(v)+'"></label>').join('')+'</div><p><label>Welke vraag wil je aan je maatje stellen?<input id="d3" maxlength="160" value="'+esc(a[3])+'"></label></p>',link(l[2],'Open de les')+(s.picks[i]!=null?button('Terug naar mijn vondst','observed('+i+')',true):'<b>'+d[0]+' · Kies één spoor</b>'+[0,1].map(j=>button(d[1+j*2],'observed('+i+','+j+')')).join('')));
 a.forEach((v,j)=>el('d'+j).oninput=e=>{a[j]=e.target.value;save()})
}
function observed(i,j){
 const a=s.sources[i];
 if(new Set(a.slice(0,3).map(x=>x.trim().toLowerCase()).filter(Boolean)).size!==3||!valid(a[3]))return error('Noteer drie verschillende details en stel een vraag van minstens vier verschillende woorden.');
 (s.seen??=[])[i]=true;save();if(s.picks[i]!=null)return write(i);pick(i,j)
}
function details(i){
 const a=s.sources?.[i];return a?'<p><b>'+lessons[i][0]+' · Lesplaat</b> · '+a.slice(0,3).map(esc).join(' / ')+'<br>'+esc(a[3])+'</p>':''
}
function chapter(i){
 const [tag,title,n,q]=lessons[i],d=lessons[i][4+(s.seat+i)%2];
 if(s.notes[i]||s.passed?.[i])return write(i);if(s.picks[i]!=null)return challenge(i);
 if(i===4&&!game()?.finished)return view(tag+' · Bevrijding en herinneren',title,'<img alt="Geschilderd Mesch van boven" src="beelden/vogelvlucht.webp"><p>Speel ieder de reis door Mesch. Volg je eigen route. Na drie aanwijzingen en het afscheid keer je terug om je vondst te verbinden met een Stolperstein uit les D.</p>','<a class="gold" href="mesch.html">'+(game()?'Verder in Mesch':'Ga naar Mesch')+'</a>'+link(n,'Open les D'));
 observe(i)
}
function pick(i,j){s.picks[i]=j;save();challenge(i)}
function write(i){
 (s.passed??=[])[i]=true;save();
 const [tag,title,n,q]=lessons[i],c=card(i);
 view(tag+' · '+c[0],c[1],'<div class="paper"><small>Onderzoekskaart · samenvatting</small><p>'+c[2]+'</p></div>'+(i===4?'<p>'+game().clues.map(x=>esc(x.text)).join(' ')+'</p>':'')+(i===0?'<p>1914–1918 · Eerste Wereldoorlog &nbsp; 1939 · Oorlog in Europa &nbsp; 1940 · Inval in Nederland</p>':'')+'<label>'+q+' Gebruik een detail uit de les'+(i===4?' en je reis':'')+'.<textarea id="note" rows="3" maxlength="420">'+esc(s.drafts?.[i]??s.notes[i])+'</textarea></label>',button('Mijn lesplaat','observe('+i+')')+link(n,'Lesbron')+button('Bewaar mijn vondst','keep('+i+')',true));
 el('note').oninput=e=>{(s.drafts??=[])[i]=e.target.value;save()}
}
function valid(t){return new Set(t.toLowerCase().match(/[a-zà-ÿ]+/g)||[]).size>=4}
function keep(i){const t=el('note').value.trim();if(!valid(t))return error('Schrijf je uitleg in minstens vier verschillende woorden.');s.notes[i]=t;save();home()}
function book(){view('Logboek '+('AB'[s.seat]),'Mijn vondsten',lessons.map((l,i)=>s.notes[i]?'<section><h3>'+l[0]+' · '+card(i)[1]+'</h3>'+details(i)+'<p>'+esc(s.notes[i])+'</p></section>':'').join('')||'Je eerste vondst komt hier.',button('Afdrukken','print()')+button('Overzicht','home()'))}
function code(p){
 const raw=s.id+'AB'[p.seat]+parseInt(p.picks.join(''),2).toString().padStart(2,'0');
 return raw.slice(0,4)+'-'+raw.slice(4)+([...raw].reduce((a,c,i)=>a+(i+1)*c.charCodeAt(0),0)%10)
}
function finish(){
 if(!s.notes.every(Boolean))return view('Les F','Twee logboeken, één museum','<p>Verzamel eerst je vijf vondsten. Je mist nog '+lessons.filter((l,i)=>!s.notes[i]).map(l=>l[0]).join(', ')+'. Daarna krijg je een eindcode.</p>',button('Terug','home()')+link(7,'Presentatieles'));
 if(s.partner)return plan();
 view('Les F · Presentatie','Leg je logboeken naast elkaar','<p>Jouw eindcode</p><strong class="code">'+code(s)+'</strong><p>Werk vanaf nu op één scherm. Vul daar de eindcode van je maatje in. De code deelt alleen de gekozen kaarten. Lees je eigen aantekeningen hardop voor.</p><label>Eindcode van je maatje<input id="other" maxlength="12" autocomplete="off"></label>',button('Mijn logboek','book()')+button('Samenvoegen','merge()',true))
}
function merge(){
 const v=el('other').value.toUpperCase().replace(/[\s-]/g,''),n=Number(v.slice(5,7)),p={seat:1-s.seat,picks:n.toString(2).padStart(5,'0').split('').map(Number)};
 if(!/^\d{4}[AB]\d{3}$/.test(v)||n>31||v!==code(p).replace('-',''))return error('Vraag de andere speler van hetzelfde tweetal om de eindcode. Controleer ook de letter.');
 s.partner=p;save();plan()
}
function plan(){
 s.stage='plan';s.last=0;save();
 view('Les F · Voorbereiding','Wat willen jullie bezoekers laten ontdekken?','<label>Onze eigen onderzoeksvraag<input id="q" maxlength="150" value="'+esc(s.q)+'" placeholder="Hoe veranderde …?"></label><p>Neem om de beurt het woord. De één vertelt, de ander vult aan met een detail uit het eigen logboek.</p>',link(7,'Presentatieles')+button('Maak de museumteksten','begin()',true)+(s.answers.filter(x=>valid(x||'')).length===5?button('Naar de slotvraag','exhibit()'):''));
 el('q').oninput=e=>{s.q=e.target.value;save()}
}
function begin(){if(!valid(s.q||''))return error('Formuleer jullie eigen vraag in ten minste vier woorden.');present(s.last||0)}
function present(i){
 s.stage='room';save();
 s.last=i;save();
 const l=lessons[i],pair=s.seat?[s.partner,s]:[s,s.partner];
 view('Zaal '+(i+1)+' van 5 · '+('AB'[i%2])+' begint',l[1],'<div class="grid">'+pair.map((p,j)=>{const c=card(i,j,p.picks[i]);return '<div class="paper"><small>'+('AB'[j])+' · '+c[1]+'</small><p>'+c[2]+'</p></div>'}).join('')+'</div><label>'+l[6]+' Verwerk beide kaarten en één detail dat je maatje voorleest. Schrijf voor groep 6.<textarea id="answer" rows="3" maxlength="550">'+esc(s.answers[i]||'')+'</textarea></label>',link(l[2],'Lesbron')+button('Terug',i?'present('+(i-1)+')':'plan()')+button(i===4?'Naar de slotvraag':'Volgende zaal','next('+i+')',true));
 el('answer').oninput=e=>{s.answers[i]=e.target.value;save()}
}
function next(i){if(!valid(s.answers[i]||''))return error('Vertel in je eigen woorden wat jullie samen ontdekten.');if(i===4)exhibit();else present(i+1)}
function exhibit(){
 if(!valid(s.q||''))return error('Vul eerst jullie onderzoeksvraag in.');
 s.stage='slot';save();
 view('Les F · Slotvraag',s.q,'<p>Geef samen antwoord in taal die groep 6 begrijpt. Kies uit twee verschillende zalen een voorbeeld en leg uit hoe die voorbeelden jullie antwoord steunen.</p><details><summary>Lees de vijf zaalteksten terug</summary>'+lessons.map((l,i)=>'<p><b>'+l[0]+'</b> · '+esc(s.answers[i])+'</p>').join('')+'</details><label>Ons antwoord<textarea id="slot" rows="4" maxlength="650">'+esc(s.slot)+'</textarea></label><p>Kan ieder van jullie één voorbeeld uitleggen en de lesbron aanwijzen?</p>',button('Terug','present(4)')+button('Open ons museum','showMuseum()',true));
 el('slot').oninput=e=>{s.slot=e.target.value;save()}
}
function showMuseum(){
 if(!valid(s.slot||'')||s.slot.trim().split(/\s+/).length<12)return error('Geef een antwoord met voorbeelden in minstens twaalf woorden.');

 s.stage='done';save();
 view('Groep 8 · Museum van twee stemmen',s.q,lessons.map((l,i)=>'<section><h3>'+l[1]+'</h3><p>'+esc(s.answers[i])+'</p></section>').join('')+'<section class="paper"><h3>Ons antwoord</h3><p>'+esc(s.slot)+'</p></section><p><b>Voor de bezoekers</b> · Welk verhaal wil jij blijven doorvertellen en waarom?</p>',button('Slotvraag','exhibit()')+button('Aanpassen','plan()')+button('Afdrukken of opslaan als pdf','window.print()',true)+link(7,'Presentatietips'))
}
function teacher(){
 view('Voor de leerkracht','Eén game voor tijdvak 9','<p>Volg de vaste volgorde van de trigger tot en met les F. Stop na elke vondst bij het overzicht. Gebruik twee apparaten per tweetal en steeds dezelfde browser. De opslag is lokaal. Codes delen kaartkeuzes, geen namen of teksten. Laat de kinderen de startcode meteen vergelijken.</p><p>Start elke les bij de oorspronkelijke praatplaat en leestekst. De korte spelopdrachten volgen de trigger en A, B en C. Bij D spelen leerlingen de interactieve reconstructie van Mesch. Gebruik een echte lesbron voor het levensverhaal bij een Stolperstein. Bespreek het verschil tussen schuilen en onderduiken.</p><p>Bij F combineren de leerlingen hun kaarten en beantwoorden hun vraag met voorbeelden uit twee zalen. Laat ieder één voorbeeld toelichten aan groep 6. Beoordeel samenhang, brongebruik en de bijdragen van beide kinderen. Het spel controleert geen open antwoorden op inhoud.</p>',link(1,'Doel en werkwijze')+button('Terug','home()')+(s?button('Nieuwe klas op dit apparaat','reset9()'):''))
}
function reset9(){if(confirm('Deze twee lokale logboeken (tijdvak 9 en Mesch) en de gezamenlijke teksten op dit apparaat wissen?')){localStorage.removeItem(key);localStorage.removeItem(gameKey);s=null;home()}}
if(location.hash==="#les-d"&&s&&game()?.finished){history.replaceState(null,"",location.pathname);chapter(4)}else home()
function challenge(i){
 const c=card(i),k=(s.seat+i)%2;
 const source='<div class="paper"><small>'+c[1]+'</small><p>'+c[2]+'</p></div>';
 if(i===0){
  const events=['Begin van de Eerste Wereldoorlog','Einde van de Eerste Wereldoorlog','Begin van de Tweede Wereldoorlog in Europa','Duitse inval in Nederland'],years=[1914,1918,1939,1940];
  let order=s.order??=[];if(order.length===4)return write(0);
  function timeline(hint=''){
   view('Trigger · Bouw de tijdlijn','Wat kwam het eerst?',source+'<p>'+order.map(x=>years[x]+' · '+events[x]).join('<br>')+'</p><p>'+hint+'</p><div id="events" class="grid"></div>');
   for(const n of (k?[2,0,3,1]:[3,1,0,2]))if(!order.includes(n)){
    const b=document.createElement('button');b.textContent=events[n];b.onclick=()=>{
     if(n!==order.length)return timeline('Dit was in '+years[n]+'. Zoek eerst een eerdere gebeurtenis.');
     order.push(n);save();if(order.length<4)timeline();else write(0)
    };el('events').append(b)
   }
  }return timeline()
 }
 const tasks=[
 null,
 k&&s.picks[i]===1?['Waarom merken ook bewoners binnenshuis de bezetting?',['Regels over licht golden ook thuis.','Alleen het leger kreeg met regels te maken.'],0,'Kijk naar het voorschrift voor de avond.']:k?['Wat is een gevolg van censuur?',['Je krijgt alleen berichten die de bezetter toelaat.','Je kunt niet meer zelf kiezen hoe laat het donker wordt.'],0,'Wie beslist welk nieuws er verschijnt?']:['Wat verandert er bij bezetting?',['De inwoners kiezen de bezetter.','Een buitenlandse macht krijgt zeggenschap over het land.'],1,'Denk aan de vraag wie regels kan opleggen.'],
 k?['Wat kan een lege schoolbank bewijzen?',['De leerling dook onder.','Zonder extra bron weet je de reden van afwezigheid niet.'],1,'Kunnen er verschillende redenen zijn voor afwezigheid?']:['Welke museumzin kun je verantwoorden?',['Anti-Joodse regels scheidden kinderen van elkaar.','We weten precies wat ieder kind voelde.'],0,'Een regel en een gevoel vragen om verschillende bronnen.'],
 k?['Een buur zwijgt. Welke vraag stel je eerst?',['Waarom werkte hij met de bezetter mee?','Wat wist hij en wie liep gevaar als hij sprak?'],1,'Welke vraag laat meerdere verklaringen open?']:['Wat blijft buiten beeld bij een schuiladres?',['Ook eten regelen kon de helper in gevaar brengen.','Zodra de deur dicht was, was het gevaar voorbij.'],0,'Kijk verder dan de kamer zelf.'],
 k?['Wat hoort bij een echte naam in jullie museum?',['Een gecontroleerd levensverhaal uit de les.','Een naam die past bij een geschilderd gezicht.'],0,'Een schildering is een reconstructie.']:['Wat bewijst een feestelijke straatplaat?',['Dat iedereen zich meteen veilig voelde.','De schilder toont een begroeting. Over afwezigen is meer informatie nodig.'],1,'Wie ontbreekt er op de plaat?']
 ];
 const [q,options,right,hint]=tasks[i];
 view(lessons[i][0]+' · Toets je uitleg',q,source+'<div class="grid" id="options"></div>');options.forEach((v,n)=>{
 const b=document.createElement('button');b.textContent=v;b.onclick=()=>{if(n!==right){error(hint);return}write(i)};el('options').append(b)
 })
}
