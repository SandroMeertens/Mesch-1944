/* V52: the route choice at scene 15 has a real, permanent consequence. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'../v51-check/story.js'),'utf8')+';globalThis.data={MAIN_QUESTION,ROLES,SCENES,HANDOFF}',c);
const {MAIN_QUESTION,ROLES,SCENES:S,HANDOFF}=c.data;
const V='../test-v50/beelden/', archive='projectregister ARCHIEFFOTOREGISTER_R9, A03/A04';
const report='Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.';
const source=(title,text,ref=report,link=ref===report)=>({title,text,ref,link});
const sch=source('Schoolfoto EV 7097','De referentiefoto toont het schoolcomplex. De opnamedatum is niet vastgesteld; de precieze toestand in september 1944 is daardoor niet bewezen.','Projectregister ARCHIEFFOTOREGISTER_R9, A03 (EV 7097)',false);
const caf=source('Latere caféfoto','De referentiefoto ondersteunt de identiteit van Café Van Hoven, maar is van later datum. Het precieze uiterlijk in 1944 is niet bewezen.','Projectregister ARCHIEFFOTOREGISTER_R9, A04',false);
const aerial=source('Luchtfoto 1944','De luchtfoto Moelingen–Mesch is in het register gedateerd op 1944; de exacte dag is niet vastgesteld. De foto helpt met velden, wegen en heggen, niet met individuele ontmoetingen.','Projectregister ARCHIEFFOTOREGISTER_R9, A02',false);
const facts={
night:source('De keldernacht','Volgens het historische verslag bracht het gezin van meester Warnier die nacht opnieuw in de kelder door. De precieze reden is niet vastgesteld. Dit is een parafrase, geen citaat.'),
sporen:source('Scharen en verband','Het verslag vermeldt dat de caféfamilie na het vertrek onder meer scharen en verband aantrof. De exacte posities zijn niet bekend. Parafrase.'),
ruil:source('Een ruil met de meester','Het verslag beschrijft dat een Amerikaan sigaretten ruilde tegen inkt bij de meester. James is een samengesteld personage. Parafrase.'),
gast:source('Overnachting bij Warnier','Het verslag vermeldt dat een Amerikaan bij de familie Warnier overnachtte. Het afgebeelde interieur en de persoon zijn niet geïdentificeerd. Parafrase.'),
kaars:source('Het gesprek bij kaarslicht','Volgens het verslag sprak meester Warnier bij kaarslicht met een Amerikaan. Het is niet vastgesteld dat dit dezelfde man was als de gast of de Amerikaan die ruilde. Parafrase.'),
zorg:source('De ziekenhuisfunctie','In het verslag staat dat het Duitse leger Café Van Hoven tijdelijk als ziekenhuis gebruikte. De afgebeelde inrichting is niet als exacte inventaris gedocumenteerd. Parafrase.')
};
const cl=(id,kind,text)=>({id,kind,text});
function e(im,title,body,label,extras={}){return {image:im.startsWith('../')?im:V+im+'.webp',title,body,label,...extras}}
function put(id,role,data,options){const {label,...rest}=data;S[id]={id,role,...rest,options}}
function onward(id,role,data,to,clue){put(id,role,data,[{label:data.label,to,...(clue?{clue}:{} )}])}
function tail(p,primary,second,setup,choice,branch1,branch2,altBridge,altQuestion,end1,end2,altEnd,slot,bye){
 const bridge=S[p+'-verbind-3'];bridge.body=setup.body;bridge.title=setup.title;bridge.options[0].label=setup.label;
 const s=S[p+'-keuze-4'];Object.assign(s,{role:primary,image:choice.image,title:choice.title,body:'{handoff} '+choice.body,dialogue:false,context:choice.context||'Verbeelde vervolgkeuze',place:choice.place});
 s.options=[{label:branch1,to:p+'-4-1-onderzoek'},{label:branch2.label,to:p+'-4-2-onderzoek'}];
 const alt=p+'-ander-';
 onward(p+'-4-2-onderzoek',second,branch2.encounter,p+'-4-2-ontdekking');
 onward(p+'-4-2-ontdekking',second,branch2.discover,alt+'verbind-4');
 onward(alt+'verbind-4',second,altBridge,alt+'keuze-5');
 put(alt+'keuze-5',second,altQuestion,[{label:end1.label,to:alt+'5-1-onderzoek'},{label:end2.label,to:alt+'5-2-onderzoek'}]);
 for(const [n,b] of [[1,end1],[2,end2]]){
  onward(alt+'5-'+n+'-onderzoek',second,b.first,alt+'5-'+n+'-ontdekking');
  onward(alt+'5-'+n+'-ontdekking',second,b.last,alt+'verbind-5',b.clue);
 }
 onward(alt+'verbind-5',second,altEnd,alt+'slot');
 onward(alt+'slot',second,slot,alt+'afscheid');
 onward(alt+'afscheid',second,bye,'finish');
}
// A: compare outsider at school OR the experience of another civilian.
tail('a',0,1,
 e('schoolwoning','Het verhaal buiten het huis','Je hebt een brongegeven over het gezin. Wie kan een ander perspectief bieden?','Kies waar je verder kijkt'),
 e('schoolwoning','Waar ga je nu heen?','Volg het gesprek met de Amerikaanse bezoeker bij de school, of ga naar de cafébewoonster om andere bewoners te begrijpen. Je vervolgt maar één van deze sporen.','',{place:'Schoolwoning'}),
 'Praat met de Amerikaan bij de school',
 {label:'Loop naar de cafébewoonster',
 encounter:e('cafe-ingang','Bij een ander huis','Je verlaat de schoolwoning en loopt naar het café. De afgebeelde ontmoeting is verbeeld; de cafébewoonster kent alleen haar eigen omgeving.','Spreek haar'),
 discover:e('portret-cafebewoonster','‘Wat kon je bij jullie zien?’','‘Vanuit mijn deur zie ik iets anders dan vanuit jouw huis. Vertel eens: wat kun je echt uit een gevel of raam afleiden?’','Vergelijk de gebouwen',{dialogue:true})},
 e('cafe-deur','Buiten en binnen','De vrouw verwijst naar twee referentiefoto’s. Zij bewijzen niet hoe die dag in de huizen werd beleefd.','Onderzoek één bron'),
 e('cafe-ingang','Welke foto helpt je verder?','Kies de bronnotitie over de schoolfoto óf de latere caféfoto. In je logboek komt alleen de gekozen vergelijking.',''),
 {label:'Onderzoek de schoolfoto EV 7097',
 first:e('schoolwoning','Bronnotitie: de schoolfoto','De schildering is mede gebaseerd op een foto van het schoolcomplex. Lees welke beperking die bron heeft.','Bekijk wat onzeker blijft',{source:sch,place:'Schoolwoning (vergelijking)'}),
 last:e('school-raam','Geen bewijs van wat binnen gebeurde','Van een foto van de buitenkant kun je niet afleiden wat een gezin die nacht voelde of waar alle ruimtes lagen.','Bewaar deze bronkritiek',{place:'Schoolwoning (vergelijking)'}),
 clue:cl('a-bron-schoolfoto','Bronkritiek','Schoolfoto EV 7097: datum onbekend; gevel bewijst geen beleving of interieur.')},
 {label:'Onderzoek de latere caféfoto',
 first:e('cafe-ingang','Bronnotitie: de caféfoto','De referentiefoto helpt het café herkennen maar is van later. De plaat stelt het vroegere uiterlijk voor.','Vergelijk de beperking',{source:caf}),
 last:e('cafe-deur','Een andere tijd','Een later beeld vertelt niet wat een bewoner in september 1944 vanuit de deur kon zien.','Bewaar deze bronkritiek'),
 clue:cl('a-bron-cafefoto','Bronkritiek','De latere caféfoto bewijst niet wat bewoners in 1944 konden zien.')},
 e('portret-cafebewoonster','Twee bewoners, twee verhalen','Je hebt een eigen vergelijking geleerd. Andere leerlingen kunnen het verleden van het café verder verklaren.','Neem je logboek mee',{dialogue:true}),
 e('dorpshart','Het dorp als geheel','Je weet iets van schuilen en beperkt zicht. De andere verhalen ontbreken nog.','Neem afscheid',{place:'Dorpshart'}),
 e('portret-cafebewoonster','‘Vraag hoe anderen het beleefden’','‘Vertel je klasgenoten wat het gezin wist en wat de foto niet bewijst.’','Sluit mijn reis af',{dialogue:true}));
// B: visitor vs schoolgirl — not two different questions to same person.
tail('b',1,0,
 e('cafe-ingang','Een stap naar buiten','Het opruimen is niet het hele verhaal van het dorp. Je kunt met een bezoeker praten of een ander huis bekijken.','Kies je volgende ontmoeting'),
 e('cafe-ingang','Wie kan iets aanvullen?','Ga naar James op straat of vraag het meisje bij de schoolwoning wat iemand van buiten niet kan weten.','',{place:'Café Van Hoven'}),
 'Praat met James buiten het café',
 {label:'Loop naar het meisje bij de school',
 encounter:e('schoolwoning','Een andere voordeur','Je laat het café achter en gaat naar de schoolwoning. Van buiten is niet te zien wat bewoners tijdens de bezetting ervoeren.','Praat met haar'),
 discover:e('portret-meisje','‘Hoe weet je of het weer gewoon wordt?’','‘Thuis zie ik andere spullen dan in een café. Maar aan spullen alleen zie je niet het hele verleden.’ Dit gesprek is verbeeld.','Vergelijk de bronnotities',{dialogue:true})},
 e('school-raam','Een andere blik','Een schoolwoning is geen café. Toch zijn beide gebouwen meer dan hun buitenkant.','Kies een spoor'),
 e('schoolwoning','Welke informatie heb je nodig?','Kies of je de historische bron over de achtergebleven spullen opnieuw beoordeelt of de referentiefoto onderzoekt.',''),
 {label:'Lees de bronnotitie over scharen en verband',
 first:e('cafe-zorg-detail','Welke sporen zijn genoemd?','Bekijk de bronnotitie bij het afgebeelde verband. Kies wat werkelijk in het verslag staat.','Vergelijk met het geschilderde café',{source:facts.sporen,place:'Café (vergelijking)'}),
 last:e('cafe-opruimen','De herkomst van de sporen','De voorwerpen samen vormen een aanwijzing. De schildering bewijst niet wanneer of waar ieder voorwerp lag.','Bewaar de beperking',{place:'Café (vergelijking)'}),
 clue:cl('b-contextspoor','Bronkritiek','Scharen en verband zijn beschreven; hun exacte plaats in het café is niet bewezen.')},
 {label:'Bekijk de latere referentiefoto van het café',
 first:e('cafe-ingang','Een gevel als herkenningspunt','De bronnotitie helpt de plek herkennen. Ze zegt niet waarvoor de zaal op een bepaald moment diende.','Bekijk het verschil',{source:caf,place:'Café (vergelijking)'}),
 last:e('cafe-ruimte-herstel','Een functie is niet hetzelfde als een gevel','Zonder het verslag weet je niet waarom de zaal moest worden opgeruimd. Een afbeelding heeft grenzen.','Bewaar deze beperking',{place:'Café (vergelijking)'}),
 clue:cl('b-gevelspoor','Bronkritiek','De latere caféfoto kan de locatie helpen herkennen, niet het eerdere gebruik bewijzen.')},
 e('portret-meisje-reactie','Een verhaal dat nog niet af is','Je weet wat na het vertrek werd aangetroffen. Welke verklaring daarvoor kent een klasgenoot?','Neem je logboek mee',{dialogue:true}),
 e('dorpshart','Een vraag over het dagelijks leven','Neem je sporen mee naar de klas. Het verhaal van de school en de cafézaal is nog niet compleet.','Neem afscheid',{place:'Dorpshart'}),
 e('portret-meisje','‘Vraag ook naar vroeger’','‘Misschien weet iemand waarom die spullen in het café lagen.’','Sluit mijn reis af',{dialogue:true}));
// C: house hospitality vs a different resident’s interpretation of contact,
// with a source choice different from the first route's.
tail('c',2,1,
 e('schoolwoning','Het contact gaat verder','Je weet iets over de uitwisseling. Wie helpt je het contact tussen inwoners en Amerikanen beter begrijpen?','Kies waar je verder onderzoekt'),
 e('meester-ontmoeting','Twee ontmoetingen','Ga naar het meisje bij de schoolwoning of praat met een cafébewoonster over contact tussen bewoners en bezoekers.','',{place:'Bij de school'}),
 'Praat met het meisje bij de schoolwoning',
 {label:'Ga naar de cafébewoonster',
 encounter:e('cafe-ingang','Een ontmoeting bij het café','Je bezoekt een andere plek waar dorpsbewoners elkaar konden ontmoeten. Een werkelijk bezoek van James aan dit café is niet bewezen.','Praat met haar'),
 discover:e('portret-cafebewoonster','‘Hoe spreek je elkaar?’','‘Soms wordt een onbekende een bekende doordat je elkaar iets vertelt of geeft.’ Dit gesprek is verbeeld.','Onderzoek een historische aanwijzing',{dialogue:true})},
 e('cafe-gewoon','Meer dan een ontmoeting op straat','Een tafel is een plek waar mensen kunnen praten. Voor concrete historische gebeurtenissen heb je het verslag nodig.','Kies welk bewijs je bekijkt'),
 e('james-tafel','Een bron over contact','Je kiest één van twee bronnotities: de uitwisseling of het gesprek. Vraag straks andere leerlingen wat zij weten.','',{place:'Verbeelde vergelijking'}),
 {label:'Vergelijk de inktruil met de afgebeelde brief',
 first:e('../test-v35/brief.webp','Wat vertelt de ruil werkelijk?','De bron vermeldt inkt en sigaretten, niet de inhoud van een brief.','Bekijk de beperking',{source:facts.ruil,place:'Brononderzoek'}),
 last:e('../test-v36/c-briefdicht.webp','Een onbekende brief','Zelfs met een ruilfeit weten we niet wat er werd geschreven. De gereconstrueerde brief is geen archiefdocument.','Bewaar deze uitleg',{place:'Brononderzoek'}),
 clue:cl('c-briefgrens','Bronkritiek','De inktruil is beschreven; de inhoud of schrijver van een brief is niet bewezen.')},
 {label:'Onderzoek het beschreven gesprek bij kaarslicht',
 first:e('../test-v36/c-kaars.webp','Een gesprek bij kaarslicht','De bron vermeldt een gesprek met een Amerikaan. Een werkelijk gesprek met de cafébewoonster is niet bewezen.','Bekijk wat onbekend blijft',{source:facts.kaars,place:'Brononderzoek'}),
 last:e('night','De woning in de avond','De historische ontmoeting vond volgens het verslag bij de meester plaats. De afgebeelde woning en het licht zijn reconstructies.','Bewaar dit brongegeven',{image:'../test-v44/schoolwoning-avond.webp',place:'Schoolwoning (bronvergelijking)'}),
 clue:cl('c-ander-kaars','Brongegeven','De meester sprak bij kaarslicht met een Amerikaan; de exacte woorden zijn niet bewezen.')},
 e('portret-cafebewoonster','Contact krijgt betekenis','Je hebt drie aanwijzingen over ontmoeting, ruil en bronnen. De verhalen van gezinnen en het café heb je nog nodig.','Neem je logboek mee',{dialogue:true}),
 e('dorpshart','Andere mensen, andere ervaringen','Naar iemand luisteren kan helpen een beeld van het verleden te vormen, maar het verslag vertelt wat er beschreven is.','Neem afscheid',{place:'Dorpshart'}),
 e('portret-cafebewoonster','‘Leg de verhalen naast elkaar’','‘Vertel de klas over jouw contact en vraag wat de anderen ontdekten.’','Sluit mijn reis af',{dialogue:true}));
// D: the change in cafe function, or comparison with another civilian place.
tail('d',3,0,
 e('cafe-deur','Het vertrek en de vrijgekomen zaal','De terugblik op de bezetting eindigt. Na het vertrek kun je de verschillende gevolgen voor bewoners vergelijken.','Kies je volgende ontmoeting'),
 e('cafe-deur','Na het vertrek: waar ga je heen?','Praat met de cafébewoonster over de zaal, of ga naar de schoolwoning om te vergelijken wat gebouwen voor bewoners betekenen.','',{context:'Tijdsprong · na het vertrek',place:'Café Van Hoven'}),
 'Praat met de cafébewoonster',
 {label:'Loop naar het meisje bij de schoolwoning',
 encounter:e('schoolwoning','Een schoolwoning, geen café','Je verlaat de cafézaal. Bij de schoolwoning begint een verbeelde ontmoeting na de terugblik.','Praat met het meisje',{context:'Na de terugblik'}),
 discover:e('portret-meisje','‘Gebouwen vertellen niet alles’','‘Dit is ons huis. Je kunt van buiten niet altijd zien wat er binnen gebeurde.’ De woorden zijn verbeeld.','Onderzoek het verschil',{dialogue:true})},
 e('schoolwoning','Vergelijk twee plekken','Een schoolwoning en een café hebben verschillende functies. Je weet alleen van de eerdere ziekenhuisfunctie van Café Van Hoven.','Kies een bron'),
 e('school-raam','Welke bron vertelt iets over de functie?','Je kunt de schoolfoto onderzoeken of het verslag over de zaal vergelijken met de schildering.',''),
 {label:'Onderzoek de schoolfoto EV 7097',
 first:e('schoolwoning','Bronnotitie: de buitenkant','De foto helpt het gebouw herkennen, niet het gebruik van alle vertrekken op een bepaalde dag.','Vergelijk met het café',{source:sch}),
 last:e('cafe-deur','Een gebouw herkennen is niet genoeg','De gevel bewijst niet of een zaal voor zorg of als café gebruikt werd.','Bewaar jouw vergelijking',{place:'Café (vergelijking)'}),
 clue:cl('d-schoolvergelijking','Bronkritiek','Een gebouwfoto toont een buitenkant, niet de functie van iedere ruimte tijdens de bezetting.')},
 {label:'Onderzoek het verslag over de ziekenhuisfunctie',
 first:e('cafe-bedden','Bronnotitie: de functie van de zaal','Het verslag beschrijft het tijdelijke ziekenhuis. Het beddenplan op de plaat is verbeeld.','Vergelijk met het gewone café',{source:facts.zorg,place:'Café (brononderzoek)'}),
 last:e('cafe-gewoon','Wat verandert in een gebouw?','De bron laat een verandering van functie zien. De reconstructie helpt bij het voorstellen, maar bewijst geen precieze inrichting.','Bewaar jouw vergelijking',{place:'Café (brononderzoek)'}),
 clue:cl('d-bronfunctie','Bronkritiek','De ziekenhuisfunctie is beschreven, maar het beddenplan en de inventaris zijn gereconstrueerd.')},
 e('portret-meisje-reactie','Een vraag over de bewoners','Je hebt de bezetting onderzocht. Wát later in de vrijgekomen cafézaal werd gevonden, is het onderzoek van een klasgenoot.','Neem je logboek mee',{dialogue:true}),
 e('dorpshart','Terug in het dorp','Verbind de verandering van een gebouw met de ervaringen van bewoners.','Neem afscheid',{place:'Dorpshart'}),
 e('portret-meisje','‘Vraag wat er later gebeurde’','‘Misschien weet een klasgenoot wat de caféfamilie na het vertrek aantrof.’','Sluit mijn reis af',{dialogue:true}));

// The original branches now have optional source notes: no external research
// or unpublished photographs are added; existing evidence is paraphrased.
for(const [id,f] of Object.entries({
 'a-3-1-ontdekking':facts.night,'a-3-2-ontdekking':facts.night,
 'b-1-1-ontdekking':facts.sporen,'b-1-2-ontdekking':facts.sporen,
 'c-3-1-ontdekking':facts.ruil,'c-3-2-ontdekking':facts.ruil,
 'c-5-1-onderzoek':facts.gast,'c-5-2-onderzoek':facts.kaars,
 'd-3-1-ontdekking':facts.zorg,'d-3-2-ontdekking':facts.zorg,
 'a-2-2-ontdekking':sch,'b-3-2-ontdekking':caf,
 'c-1-2-ontdekking':aerial
}))S[id].source=f;
// Accurate contextual role labels and source notes on entry.
for(const p of ['a','b','c','d']){S[p+'-4-1-onderzoek'].reply=true;S[p+'-4-2-onderzoek'].reply=true;}
const APPROACHES={
 school:{image:V+'schoolwoning.webp',place:'Schoolwoning',title:'Bij het hek van de schoolwoning',body:'Een meisje kijkt vanuit de omgeving van de school op. Wil je haar verhaal volgen of eerst verder kijken?',choices:[{label:'Praat met het meisje',role:0}]},
 cafe:{image:V+'cafe-ingang.webp',place:'Café Van Hoven',title:'Bij de cafédeur',body:'Na het vertrek opent de cafébewoonster de deur. Je kunt haar verhaal volgen of terugkijken naar de tijd dat de zaal een andere functie had.',choices:[{label:'Praat met de cafébewoonster',role:1},{label:'Kijk terug naar de bezetting',approach:'past'}]},
 edge:{image:V+'dorpsrand.webp',place:'Dorpsrand',title:'Aan de rand van Mesch',body:'Je ziet een gereconstrueerde ontmoeting met een Amerikaan. Wil je onderzoeken hoe de inwoners en Amerikanen contact met elkaar maakten?',choices:[{label:'Ontmoet James',role:2}]},
 past:{image:'../test-v44/cafe-bezetting.webp',place:'Terugblik · bezetting',title:'De cafézaal in de tijd vóór de bevrijding',body:'Het café had tijdens de bezetting een andere functie. Volg het verhaal rond de samengestelde Duitse soldaat. De bezetting en de vrijgekomen zaal zijn verschillende momenten.',choices:[{label:'Onderzoek de eerdere functie',role:3}],back:'cafe'}
};
// IDs are new, the end graph can be fully enumerated with no shared tails after choice four.
let out='/* Mesch 1944 V52 – vrije locatiekeuze en blijvende verhaalvertakking. */\n';
for(const [name,value] of Object.entries({MAIN_QUESTION,ROLES,SCENES:S,HANDOFF,APPROACHES}))out+='const '+name+' = '+JSON.stringify(value,null,2)+';\n';
fs.writeFileSync(path.join(__dirname,'story.js'),out);
