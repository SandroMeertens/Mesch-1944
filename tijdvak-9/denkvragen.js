/* V60: twee redeneermomenten per reis. De navigatiekeuzes blijven vrij.
   Iedere vraag heeft drie mogelijke verklaringen, met inhoudelijke feedback.
   Vragen sluiten aan bij het daadwerkelijk gekozen spoor. */
const THINK={
 'a-verbind-1':[
  {q:'Je hoorde stappen bij de trap. Een klasgenoot zegt: “Dat moet een soldaat zijn geweest.” Wat kun je op basis van jouw aanwijzing zeggen?',a:['Het geluid past bij iemand die loopt, maar je weet niet wie.','Het geluid bewijst dat er gevaar was.','Omdat je niets zag, heb je helemaal geen aanwijzing.'],best:0,f:['Precies. Je onderscheidt wat je waarneemt van wie je denkt dat er liep.','Stappen kunnen veel oorzaken hebben. Je kunt niet uit het geluid alleen afleiden of het gevaarlijk was.','Ook geluid geeft informatie. Het vertelt alleen niet alles.']},
  {q:'Je zag een stukje straat vanuit het raam. Een klasgenoot keek ergens anders en vertelt iets anders. Hoe kunnen jullie allebei gelijk hebben?',a:['Dat kan alleen als een van jullie zich vergist in het tijdstip.','Jullie zien vanuit verschillende plekken elk een ander deel van het dorp.','Wie het dichtst bij het raam staat, weet het hele verhaal.'],best:1,f:['Dat is mogelijk, maar een ander gezichtspunt is ook een verklaring.','Goed. Je combineert twee gezichtspunten zonder te doen alsof één persoon alles kon zien.','Dichtbij staan helpt soms, maar ook dan blijft een deel buiten beeld.']}
 ],
 'a-verbind-3':[
  {q:'Het gezin bracht de nacht opnieuw in de kelder door. Hoe helpt dit gegeven je begrijpen wat bevrijding voor bewoners betekende?',a:['Voor dit gezin was de bevrijding pas de volgende dag.','De nacht bewijst dat ieder gezin in Mesch dezelfde keuze maakte.','De bevrijding betekende niet automatisch dat iedereen meteen veilig naar bed ging.'],best:2,f:['Het gegeven vertelt waar het gezin sliep; niet wanneer het dorp bevrijd was.','Een bron over één gezin vertelt niet vanzelf wat alle gezinnen deden.','Goed. Je houdt de gebeurtenis en de ervaring van een gezin uit elkaar.']},
  {q:'Het verslag zegt waar het gezin die nacht bleef. Een schildering toont een donker huis. Welke uitleg is het sterkst?',a:['We weten waar het gezin sliep; over hun precieze gevoelens moeten we voorzichtig zijn.','De donkere kleuren bewijzen dat alle gezinsleden bang waren.','Zonder een foto uit die nacht kunnen we helemaal niets over die nacht weten.'],best:0,f:['Goed. Je gebruikt het beschreven feit en houdt gevoelens die niet beschreven zijn open.','Een donkere schildering kan een sfeer oproepen, maar bewijst geen gevoel.','Een geschreven verslag kan ook een historische bron zijn.']}
 ],
 'b-verbind-1':[
  {q:'Een schaar kan ook gewoon bij een café horen. Waarom helpt de combinatie met verband én het verslag je verder?',a:['Alleen het voorwerp dat het meest opvalt is belangrijk.','Verschillende aanwijzingen samen ondersteunen een verklaring beter dan één los voorwerp.','Het verslag bewijst waar de schaar precies op tafel lag.'],best:1,f:['Een opvallend voorwerp kan helpen, maar kijk ook naar andere sporen.','Juist. Je legt verband tussen de spullen en de informatie in het verslag.','Het verslag noemt voorwerpen; hun precieze plaats volgt daar niet uit.']},
  {q:'Je vindt bij het verband ook een schaar. Welke onderzoeksvraag helpt je het meest om te begrijpen waarom beide in het café lagen?',a:['Welke kleur had het verband precies?','Hoeveel mensen hadden een schaar thuis?','Waarvoor werd de zaal eerder gebruikt, en wat vertelt het verslag daarover?'],best:2,f:['Kleur kan een detail zijn, maar verklaart het gebruik van de zaal niet.','Dat kan achtergrondinformatie geven, maar verklaart deze specifieke combinatie niet.','Goed. Je zoekt een verklaring voor de combinatie en gebruikt de bron.']}
 ],
 'b-verbind-3':[
  {q:'De zaal wordt weer gebruikt als café. Een klasgenoot zegt: “Dan is alles weer zoals vroeger.” Welke reactie past het best bij jouw onderzoek?',a:['Er verandert meer dan de inrichting: mensen moeten ook weer kunnen samenkomen.','Een open deur is genoeg bewijs dat iedereen zich weer vrij voelde.','Het café kan alleen hersteld zijn als alle spullen van vroeger terug zijn.'],best:0,f:['Juist. Je verbindt het herstel van de ruimte met het dagelijks leven van bewoners.','Een open deur kan herstel verbeelden; hoe iedereen zich voelde weet je daarmee niet.','Een ruimte kan weer gebruikt worden, ook als niet elk voorwerp terug is.']},
  {q:'Je vergelijkt het verslag met een schildering van het café. Welke conclusie kun je het best verdedigen?',a:['De schildering is de betrouwbaarste bron omdat je meer details ziet.','Het verslag helpt het gebruik van de zaal te verklaren; de schildering helpt je voorstellen hoe het eruit kan hebben gezien.','Omdat de schildering verbeeld is, kun je niets over de verandering van de zaal leren.'],best:1,f:['Veel details zijn niet hetzelfde als historische onderbouwing.','Goed. Je legt uit wat elk soort informatie kan bijdragen.','Een reconstructie kan helpen bij het begrijpen, ook als ze geen bewijs van ieder detail is.']}
 ],
 'c-verbind-1':[
  {q:'James en een inwoner spreken niet dezelfde taal. Wat laat zien dat contact toch mogelijk is?',a:['Ze herhalen een paar woorden totdat de ander knikt.','Ze wijzen naar iets in de omgeving, maar controleren niet of de ander het begrijpt.','Ze gebruiken herkenbare woorden, voorwerpen en gebaren en kijken hoe de ander reageert.'],best:2,f:['Een knik kan een teken zijn van begrip, maar kan ook gewoon beleefdheid betekenen.','Aanwijzen helpt. Door een reactie te vragen kun je controleren of jullie hetzelfde bedoelen.','Goed. Je redeneert welke middelen mensen kunnen gebruiken om elkaar te begrijpen.']},
  {q:'Je hebt een tekening gebruikt om iets uit te leggen. Waarom kan dat helpen, ook als jullie elkaars woorden niet begrijpen?',a:['Jullie kunnen allebei naar hetzelfde ding wijzen en controleren of je elkaar begrijpt.','Een tekening betekent voor iedereen altijd hetzelfde.','Met een tekening is praten of gebaren helemaal niet meer nodig.'],best:0,f:['Goed. Een gedeeld beeld én de reactie van de ander helpen de betekenis duidelijk maken.','Een tekening kan verschillend begrepen worden. Controleer daarom wat de ander bedoelt.','Tekenen is een hulpmiddel. Woorden en gebaren kunnen nog steeds helpen.']}
 ],
 'c-verbind-3':[
  {q:'Het verslag noemt de ruil van sigaretten en inkt. Wat leert die ruil je dat je uit alleen een afbeelding van een soldaat niet kunt afleiden?',a:['Dat alle Amerikanen dezelfde spullen nodig hadden.','Dat er ook een alledaagse uitwisseling tussen een inwoner en een Amerikaan plaatsvond.','Dat de soldaat daardoor de hele school kende.'],best:1,f:['Een ruil tussen twee mensen zegt niet wat alle soldaten nodig hadden.','Juist. Je verbindt een concreet beschreven voorbeeld met contact tussen mensen.','De ruil zegt niet welke mensen of plaatsen de soldaat verder kende.']},
  {q:'De naam van de Amerikaan uit het verslag is niet bekend. Welke uitleg is het sterkst?',a:['Zonder naam kan de ruil niet hebben plaatsgevonden.','Een portret van James bewijst dat hij die Amerikaan was.','We kunnen de beschreven ruil gebruiken zonder te weten wie de Amerikaan precies was.'],best:2,f:['Een gebeurtenis kan beschreven zijn zonder dat de naam van iedere persoon bekend is.','James is een verbeeld personage; zijn portret identificeert de Amerikaan niet.','Goed. Je houdt wat we over de gebeurtenis weten apart van wie de persoon was.']}
 ],
 'd-verbind-1':[
  {q:'Een zaal waar mensen eerder aan tafels zaten, krijgt een andere functie. Wat verandert daardoor voor de cafébewoners?',a:['Hun gewone manier van werken en bezoekers ontvangen wordt onderbroken.','De bewoners veranderen alleen het uiterlijk van de zaal.','De zaal heeft vanaf dat moment helemaal geen betekenis meer voor het dorp.'],best:0,f:['Goed. Je kijkt naar wat het andere gebruik betekende in het dagelijks leven.','De verandering gaat niet alleen over hoe de zaal eruitziet, maar ook waarvoor hij wordt gebruikt.','Een ruimte kan ook met een andere functie betekenis hebben.']},
  {q:'Je bekeek bar en servies. Welke vergelijking helpt je het verschil tussen een café en een zorgzaal het best uitleggen?',a:['Welk vertrek het grootste is.','Voor welk doel mensen de ruimte en de voorwerpen gebruiken.','Welke ruimte op de mooiste schildering staat.'],best:1,f:['De grootte kan iets uitmaken, maar verklaart niet het verschil in functie.','Goed. Je onderzoekt het doel van gebruik in beide situaties.','De schoonheid van de plaat vertelt niet waarvoor de ruimte diende.']}
 ],
 'd-verbind-3':[
  {q:'Het verslag vertelt dat het café tijdelijk als ziekenhuis werd gebruikt. Een leerling zag een plaat waarop de cafézaal weer is opgeruimd. Hoe verbind je beide aanwijzingen?',a:['De plaat met de opgeruimde zaal bewijst dat het verslag niet klopt.','Beide afbeeldingen moeten hetzelfde moment laten zien.','Ze kunnen verschillende momenten in de geschiedenis van hetzelfde gebouw laten zien.'],best:2,f:['Een gebouw kan na verloop van tijd een andere functie krijgen.','Het gaat om verschillende fasen van gebruik en herstel.','Goed. Je zet de gebeurtenissen in een volgorde en verbindt twee perspectieven.']},
  {q:'Van de tijdelijke ziekenhuisfunctie is een beschrijving bekend, maar van de inrichting niet. Wat is een passende conclusie?',a:['De functie kunnen we verklaren; over de exacte inrichting houden we nog vragen.','Zonder de plattegrond kunnen we niet zeggen welke functie het café had.','De details op de plaat zijn hetzelfde als een inventarislijst.'],best:0,f:['Goed. Je laat zien wat de bron vertelt en welke details nog onzeker zijn.','De beschreven functie is informatie die niet afhangt van een exacte plattegrond.','De schildering is een reconstructie, geen opsomming van alle echte voorwerpen.']}
 ]
};
function thinkQuestion(s,choices){
 if(s.id.endsWith("-verbind-4"))return THINK[s.id][0];
 const list=THINK[s.id];if(!list)return null;
 const n=rememberedChoice(s.id[0]+'-keuze-'+s.id.at(-1),choices);
 return list[n]||null;
}
// The spoken script is separate from the Dutch subtitle; add the eventual Higgsfield MP4 here.
const JAMES_INTRO={
 english:"Hey there. My name's James. I'm an American soldier. It's been a long road getting here. But we're here now, in Mesch. Tell me... what have you seen today?",
 dutch:"Hé, hallo. Ik heet James. Ik ben een Amerikaanse soldaat. Het was een lange weg hiernaartoe. Maar nu zijn we hier, in Mesch. Vertel eens… wat heb jij vandaag gezien?",
 video:null
};
const JAMES_STORIES={
 'c-welcome':'‘Hello! Ik spreek jullie taal nog niet zo goed. Maar we kunnen beginnen met een woord of een gebaar. Wijs me eens aan wat belangrijk is in jullie dorp. Dan kunnen we elkaar misschien een beetje beter begrijpen.’',
 'c-verbind-2':'‘Kijk naar die kleine dingen op tafel. In het ene gesprek gebruik je woorden; in het andere helpt iets wat je elkaar geeft. Wat kun jij uit die ruil opmaken over het contact tussen de mensen?’',
 'a-4-1-onderzoek':'‘Ik sta hier buiten. Jij hebt juist binnen gekeken. Vertel me wat jij ontdekte. Misschien weten we samen meer dan ieder voor zich.’',
 'b-4-1-onderzoek':'‘Ik zie de deur en ik zie de zaal. Maar ik kan niet aan de buitenkant zien wat hier eerder gebeurde. Jij hebt de spullen onderzocht. Wat vertellen die je over deze plek?’'
};
const END_TASKS=[
 'Leg met één aanwijzing uit waarom de bevrijding voor het gezin niet meteen hetzelfde was als veiligheid.',
 'Leg met één aanwijzing uit waarom de verandering van het café meer betekende dan het verplaatsen van spullen.',
 'Leg met één aanwijzing uit hoe inwoners en Amerikanen ook zonder veel woorden contact met elkaar konden krijgen.',
 'Leg met één aanwijzing uit hoe een andere functie van een gebouw gevolgen heeft voor het dagelijks leven.'
];

const openVragen=[
'Wie kan er op de trap zijn? Bedenk twee mogelijkheden. Welke aanwijzing zou je helpen kiezen?',
'Een buur ziet soldaten, jij ziet een lege straat. Hoe kunnen jullie allebei gelijk hebben? Gebruik het raam in je uitleg.',
'Buiten wordt feestgevierd. Dit gezin slaapt in de kelder. Hoe passen die twee dingen bij elkaar?',
'Een donker huis en een verslag over de nacht. Wat zou jij over het gezin durven vertellen? Waar twijfel je aan?',
'Een schaar kan bij het café horen. Welke tweede vondst verandert jouw eerste idee? Leg uit waarom.',
'Je mag de cafébewoonster één vraag stellen over de schaar en het verband. Wat vraag je en waarom?',
'De tafels staan terug. Is het caféleven nu ook terug? Waaraan zou je dat merken?',
'Je maakt een bijschrift voor de caféplaat. Wat haal je uit het verslag en wat uit het beeld?',
'James knikt als jij “school” zegt. Hoe kom je erachter of hij hetzelfde bedoelt als jij?',
'James ziet jouw tekening van een school. Jij zoekt de meester. Hoe merk je of James je begrijpt?',
'Wat vertelt de ruil van inkt en sigaretten je over de twee mensen? Geef ook een andere mogelijke uitleg.',
'Kun je de ruil navertellen als de naam van de Amerikaan ontbreekt? Welke zin zou je dan weglaten?',
'Dezelfde zaal, andere bezoekers. Wat zou de cafébewoonster die dag anders moeten doen? Noem een detail.',
'Een kopje kan in beide zalen staan. Welk ander detail helpt je bepalen waarvoor de zaal dient?',
'Een leerling beschrijft bedden, een ander een opgeruimd café. Wat zou je eerst aan hen vragen om de verhalen te verbinden?',
'Je tekent de zaal op basis van het verslag. Welke keuze kun je uitleggen en waar moet je zelf iets bedenken?'
];
Object.values(THINK).flat().forEach((item,i)=>{item.vergleich=item.q;item.q=openVragen[i]+' Vergelijk daarna de drie verklaringen.'});
JAMES_STORIES['c-verbind-2']='‘Thuis schrijf ik met zo’n potje inkt. Hier moet ik soms drie keer wijzen voor iemand me begrijpt. Hoe ging dat bij jou?’';
JAMES_STORIES['a-4-1-onderzoek']='‘Ik zag de ramen vanaf de weg. Ik kon niet zien wie erachter zat. Wat zag jij van binnenuit?’';
JAMES_STORIES['b-4-1-onderzoek']='‘Van hier leek het een gewoon café. Jij bent binnen geweest. Wat heb ik gemist?’';
for(const item of Object.values(THINK).flat())item.f=item.f.map(t=>t.replace(/^(Goed|Juist|Precies)\. /,''));
const alternatieven=[
['Het kan een bewoner of een soldaat zijn.','De zware stappen wijzen op een militair.','De trap ligt binnen, dus ik denk aan familie.'],
['De buur keek waarschijnlijk op een eerder moment.','Twee kijkplekken geven zicht op andere delen van de straat.','Een voorbijganger heeft het zicht even geblokkeerd.'],
['Het gezin hoorde het nieuws waarschijnlijk later.','De buren hebben vast dezelfde slaapplaats gekozen.','Ook na de bevrijding koos dit gezin de kelder.'],
['Het verslag noemt hun slaapplaats, hun gevoel blijft open.','Het donkere huis toont hoe bang de familie was.','De plaat vertelt meer over die nacht dan het verslag.'],
['De schaar is het beste spoor, die gebruik je bij zorg.','Het verband en het verslag geven de schaar betekenis.','Het verslag verklaart waar de schaar op tafel lag.'],
['Waaraan herken je dat dit verband gebruikt is?','Wie in het dorp had ook zo’n schaar?','Wat gebeurde hier voordat jullie gingen opruimen?'],
['Pas als gasten terugkomen weet je meer over het herstel.','De open deur laat zien dat de gasten zich veilig voelen.','Herstel begint zodra de oude spullen terug zijn.'],
['De plaat geeft de beste uitleg vanwege de details.','Het verslag noemt het gebruik, de plaat toont een mogelijkheid.','Ik gebruik het verslag en laat de plaat buiten beschouwing.'],
['Ik zeg het woord nog een keer en wacht op een knik.','Ik wijs de school aan en herhaal het woord.','Ik vraag James zelf de school aan te wijzen.'],
['Ik laat hem aanwijzen wie ik volgens hem zoek.','Een schoolgebouw is voor ons allebei herkenbaar.','Ik maak mijn tekening van het gebouw nauwkeuriger.'],
['De ruil zegt iets over de behoeften van de hele groep.','Twee mensen vonden een manier om iets uit te wisselen.','De Amerikaan kende de meester blijkbaar al langer.'],
['Ik wacht met vertellen tot ik de naam weet.','Ik gebruik James als naam omdat zijn portret erbij staat.','Ik vertel wat er is geruild en laat de naam open.'],
['De bewoners kunnen hun gasten moeilijker ontvangen.','De grootste verandering is de plek van de meubels.','De zaal speelt voorlopig geen rol meer in het dorp.'],
['Ik vergelijk hoeveel ruimte elke tafel inneemt.','Ik kijk wat mensen met de kopjes en tafels doen.','Ik kies de plaat waarop ik de kopjes het beste zie.'],
['Misschien vergist de schrijver zich over het gebouw.','Ik zoek uit welk deel van de zaal ieder beschrijft.','Ik vraag wanneer ieder de zaal heeft gezien.'],
['Ik kan het doel uitleggen en kies zelf waar de bedden staan.','Ik zoek eerst een plattegrond om het doel te bepalen.','Ik neem de inrichting rechtstreeks over van de plaat.']
];
Object.values(THINK).flat().forEach((q,i)=>q.a=alternatieven[i]);
THINK['a-verbind-1'][0].f=['Je houdt beide mogelijkheden open. Waaraan zou je iemand herkennen?','Ook een bewoner kan zwaar lopen.','Een trap in huis kan ook door een bezoeker gebruikt worden.'];
THINK['a-verbind-1'][1].f[2]='Dat is mogelijk. Kun je ook uitleggen welk deel van de straat ieder kon zien?';
THINK['b-verbind-1'][1].f[0]='Dat zegt iets over het verband. Vraag ook waarom de schaar erbij lag.';
THINK['c-verbind-1'][1].f[2]='Meer details van het gebouw vertellen nog niet wie je zoekt.';
THINK['c-verbind-3'][0].f[2]='Ook twee onbekenden kunnen iets ruilen.';
THINK['c-verbind-3'][1].f[0]='Je kunt de uitwisseling al beschrijven terwijl je de naam nog zoekt.';
THINK['d-verbind-1'][1].f[2]='Zichtbaarheid helpt bij het kijken. Wat doen mensen met die kopjes?';
THINK['d-verbind-3'][0].f[1]='Dat helpt bij een grote zaal. Vraag ook of het om dezelfde dag gaat.';

// Derde vraag na de ontmoeting. De tweede gesprekspartner bepaalt het onderwerp.
const exchange78=[
 ['Het meisje hoort gejuich vanuit huis. Hoe kom je erachter wat ze zelf kon weten?',
 ['Ik laat iemand buiten het feest beschrijven.','Ik vraag wat zij hoorde en wat ze pas later hoorde vertellen.','Ik zoek de plek waar het hardst gejuicht werd.'],1,
 ['Dat geeft je het verhaal van buiten. Wat drong naar binnen door?','Zo scheid je haar eigen ervaring van verhalen van anderen.','De afstand vertelt je nog niet welke woorden ze verstond.']],
 ['Een bewoner zegt dat het café weer open is. Hoe onderzoek je of het voor haar weer als vroeger voelt?',
 ['Ik vraag wie ze aan haar vaste tafel mist.','Ik tel de stoelen en vergelijk ze met vroeger.','Ik kijk op welke dag de deur weer openging.'],0,
 ['Een herinnering aan een vaste gast kan laten zien wat er veranderd is.','Het aantal zegt iets over de inrichting. Wie zit er nu?','De datum vertelt wanneer ze open kon. Hoe was dat voor haar?']],
 ['James heeft mensen zien zwaaien. Welke zin zou je in een klassenkrant zetten?',
 ['De bewoners van Mesch voelden zich veilig.','Wie binnen bleef, vertrouwde de soldaten nog niet.','James zag mensen zwaaien. Hoe de mensen binnen zich voelden, weet hij niet.'],2,
 ['James zag een gebaar. Kun je daaruit afleiden wat het hele dorp voelde?','Je kunt om veel redenen binnen blijven. Wie zou je kunnen vragen waarom?','Je geeft precies aan wie dit zag en waar zijn verhaal ophoudt.']]
];
for(const s of Object.values(SCENES))if(s.id.endsWith('-verbind-4')){
 const [q,a,best,f]=exchange78[s.role];THINK[s.id]=[{q,a,best,f}];
}
const trails78=[
 ['bocht uit-de-menigte langs-de-huizen'],
 ['water doorgang cafe-bedden'],
 ['langs-de-huizen uit-de-menigte bocht'],
 ['cafe-vloer cafe-opruimen sorteren'],
 ['c-kaars overnachting schets'],
 ['bij-de-muur uit-de-menigte aan-de-weg'],
 ['inkt ruil c-briefdicht'],
 ['dorpel cafe-ingang cafe-verzorging'],
 ['luisteren kelderlicht a-kier'],
 ['b-schaar d-stoelen servies'],
 ['dorpsrand gebaar meester-ontmoeting'],
];
function branch78(s,n){
 const group=(s.id.endsWith('-4')?8:s.id.endsWith('-3')?4:0)+s.role;const row=[trails78[group][0],...gesprek81[group][n]];
 const pics=row[0].split(' ');
 const pic=pics[n];
 return {image:'beelden/'+pic+'.webp',row,pic}
}
const view78={
 'bij-de-muur':'Als je niet dezelfde taal spreekt, hoe begroet je elkaar dan?',
 'aan-de-weg':'Hoe merk je of iemand je aanwijzing heeft begrepen?',
 'uit-de-menigte':'Wie kan er over de schouders van de anderen heen kijken?',
 'langs-de-huizen':'Wat zou je vanaf deze plek over de bewoners kunnen vertellen?',
 'school-trap':'Welke stap zou je horen voordat je iemand ziet?',
 'school-raam':'Welke kant van de straat valt buiten het raam?',
 'schoolwoning-avond':'Wie zou hier binnen kunnen zitten zonder dat je het weet?',
 'b-verband':'Wat vertelt dit verband je over de zaal?',
 'b-schaar':'Waar zou je deze schaar morgen voor kunnen gebruiken?',
 'cafe-ruimte-herstel':'Wat ontbreekt er nog als alles op zijn plek staat?',
 'meester-ontmoeting':'Hoe zou je duidelijk maken wie je zoekt?',
 'dorpsrand':'Wie kan er vanaf hier verder kijken dan jij?',
 'schoolwoning':'Hoe wijs je iemand de weg naar de meester?',
 'd-stoelen':'Waar zouden de gasten nu kunnen zitten?',
 'cafe-zorg-detail':'Wat zou je met deze spullen kunnen doen?',
 'cafe-bezetting':'Waar zou een bezoeker nu moeten wachten?',
 'a-avondraam':'Hoeveel van de straat zie je door dit raam?',
 'a-nacht':'Hoe zou jij weten of het buiten rustig is?',
 'cafe-bevrijding':'Wie zie je hier wel en wie zou je nog willen spreken?',
 'cafe-vloer':'Welk spoor van het opruimen valt je op?',
 'inkt':'Wie zou dit potje het hardst nodig hebben?',
 'ruil':'Wat kom je door deze ruil over de twee mensen te weten?',
 'c-briefdicht':'Welke naam kun je met zekerheid in de brief zetten?',
 'cafe-bedden':'Waar zou de stamtafel eerst hebben gestaan?',
 'd-kast':'Hoe kom je erachter wat in deze kast hoorde?',
 'cafe-verzorging':'Waaraan merk je dat de zaal nu voor zorg dient?',
 'school-kelder':'Wat zou je hier van het feest meekrijgen?',
 'a-kier':'Wie kan wie hier zien?',
 'b-kopje':'Aan wie zou jij dit kopje geven?',
 'opmars-straat':'Wat zou je missen als je zo snel voorbijliep?'
};
Object.assign(view78,{
 water:'Wat vertelt het gebaar van de vrouw met de beker je over de zaal?',
 doorgang:'Hoe zou je tussen de bedden door lopen zonder iemand wakker te maken?',
 'cafe-opruimen':'Wat moet er weg voordat de gasten terug kunnen komen?',
 sorteren:'Wat zou jij apart leggen en waarom?',
 'c-kaars':'Wat kun je in zo weinig licht nog zien?',
 overnachting:'Boven slaapt iemand. Waar denk je dat het gezin is?',
 schets:'Wat ontbreekt er op de tekening als je wilt weten hoe het thuis voelde?',
 'cafe-deur':'Wat zou je bij de deur aan de eerste bezoeker vragen?',
 'cafe-ingang':'Kun je van buiten zien wat de zaal heeft meegemaakt?',
 luisteren:'Wat hoor je misschien eerder dan je het ziet?',
 kelderlicht:'Wie loopt daar voorbij? Hoeveel kun je van die persoon zien?',
 servies:'De kopjes komen terug. Wat zou je nog meer willen zien voordat je zegt dat alles weer gewoon is?',
 gebaar:'Hoe weet je of jullie dezelfde richting bedoelen?'
});

// Volgorde per rij komt overeen met de drie afbeeldingen in trails78.
// Dezelfde vragen en antwoorden worden ook in het logboek gebruikt.
const gesprek81=[
[
['Hoorde je hen aankomen?','Wie liep er voorop?','Eerst hoorde ik stappen. Ik moest naar het raam om te zien van wie.','Van beneden zag ik alleen benen. Jij had buiten meer kunnen zien.'],
['Kon je me zien zwaaien?','Wie zou jou herkennen?','Misschien zag ik je hand. Tussen al die mensen raak ik je gezicht zo kwijt.','Mijn moeder herkent mijn jas al van ver. Ik zou haar naam roepen.'],
['Waar zou jij gaan staan?','Wat mis je bij het raam?','Bij de hoek. Dan zie ik ook wie er van de andere kant komt.','Aan het raam zie ik alleen wie er vlak voor ons huis langs loopt.']
],[
['Voor wie is dat water?','Wat doe je met het kopje?','Ik zou het geven aan iemand die niet zelf kan opstaan. Zijn naam weet ik niet.','Even apart zetten. Hier op tafel kan ik het zo omstoten.'],
['Kan ik ergens mee helpen?','Wat moet er vrij blijven?','Loop voor me uit en kijk of ik er met mijn handen vol langs kan.','Het smalle pad. Stel dat twee mensen tegelijk bij een bed moeten zijn.'],
['Herken je de zaal nog?','Waar zat je zelf graag?','Aan de ramen herken ik haar. Voor de rest moet ik twee keer kijken.','Dicht bij de deur. Dan zag ik meteen wie er binnenkwam.']
],[
['Begrijp je mijn gebaar?','Hoe vinden we de meester?','Ik denk dat je verderop bedoelt. Wijs nog eens als ik verkeerd loop.','Ik zeg “teacher” en doe alsof ik op een bord schrijf. Help je mee?'],
['Naar wie kijk je?','Wat als niemand je verstaat?','Naar iemand die terugkijkt. Die kan ik tenminste iets vragen.','Dan probeer ik het met een tekening. Heb je een potlood?'],
['Heb je tijd om te stoppen?','Wie heb je gemist?','Heel even. Loop een stukje mee en laat me zien waar ik moet zijn.','Wie binnen bleef. Ik zag vooral de mensen langs de weg.']
],[
['Waar begin je met schuiven?','Wat moet er op de vloer passen?','Eerst de stoelen tegen de wand. Dan pas zie ik hoeveel ruimte er is.','Een bed én iemand die ernaast kan staan. Meet die ruimte eens met je stappen.'],
['Wie ruimt dit later op?','Waaraan herken je het café?','Dat moet je de bewoners vragen. Ik ben dan alweer weg.','Aan de bar. Kijk je alleen naar de spullen op tafel, dan mis je die.'],
['Wat leg je apart?','Van wie is die schaar?','Het verband. Dat wil ik snel kunnen vinden als iemand het nodig heeft.','Dat weet ik niet. Je kunt dezelfde schaar voor allerlei werk gebruiken.']
],[
['Wat zie je bij dat licht?','Kun je iemand herkennen?','Een hand vlak bij de vlam. Aan de andere kant van de kamer wordt het al lastig.','Als diegene praat misschien. Een schaduw kan van iedereen zijn.'],
['Waar sliepen jullie?','Kende je de gast?','Wij waren beneden in de kelder. Gek dat het boven gewoon bedtijd kon zijn.','Ik kan je zijn naam niet geven. Vraag eens wat de meester over hem vertelde.'],
['Wat zou jij erbij tekenen?','Wat laat je weg?','De trap. Anders denk je misschien dat we allemaal in dezelfde kamer waren.','Mijn gezicht. Vraag me liever zelf hoe ik me voelde.']
],[
['Hoe nodig je iemand uit?','En als die doorloopt?','Ik zou een stoel naar voren schuiven en naar de vrije plek wijzen.','Dan laat ik hem gaan. Misschien zoekt hij eerst iemand thuis.'],
['Wie zoek je tussen de mensen?','Waar wil je over praten?','Mijn vaste gasten. Ik weet wie er gewoonlijk bij het raam zit.','Ik wil weten waar iedereen was terwijl ik binnen bezig was.'],
['Waar wacht je op?','Kan ik iets doorgeven?','Op de eerste die de hoek om komt en even blijft staan.','Vraag of iemand straks een handje komt helpen met de tafels.']
],[
['Waarom is inkt zo belangrijk?','Aan wie zou jij schrijven?','Met een pen alleen kom je niet ver. Ik zou thuis graag iets laten weten.','Aan iemand die al een tijd op nieuws wacht. Aan wie zou jij als eerste schrijven?'],
['Wie deed het eerste bod?','Vonden jullie de ruil eerlijk?','Dat vertelt het verslag niet. We weten wel wat er van hand wisselde.','Wat jij ervoor over hebt, hangt ervan af hoe hard je die inkt nodig hebt.'],
['Mag ik de brief lezen?','Wie schreef hem eigenlijk?','Deze brief is geschilderd. Welke zin zou jij zelf durven opschrijven?','Je kent mijn naam uit dit spel. Dat maakt me nog niet de schrijver.']
],[
['Waarom let je op de breedte van de deur?','Wie kan ik het vragen?','Met een bed kom je moeilijker door een deur dan met een stoel.','Vraag het de mensen die na ons binnenkwamen. Zij zagen wat er nog lag.'],
['Hoe herken je de ingang?','Wat zie ik pas binnen?','Ik let op de ramen naast de deur. Wat zou jij onthouden?','Hoeveel ruimte er tussen de bedden is. Vanaf de straat mis je dat.'],
['Waar stonden de tafels?','Hoe kom je bij het verste bed?','Dat weet ik niet precies. De schilder heeft daar zelf een plek voor gekozen.','Ik zou langs de open kant lopen. Wijs jij eens aan waar het krap wordt.']
],[
['Wat hoorde je eerst?','Kon je de stappen tellen?','Iets boven mijn hoofd. Daarna hield ik zelf mijn adem in.','Even wel. Toen liepen de geluiden door elkaar.'],
['Wat zag je vanuit de kelder?','Zag iemand jou ook?','Een stukje van de straat. Ik moest bukken om verder te kunnen kijken.','Ik weet het niet. Wie voorbijliep keek misschien recht vooruit.'],
['Zal ik de deur opendoen?','Hoe weet ik dat jij het bent?','Wacht even. Zeg eerst wie je bent, dan kom ik dichterbij.','Ik kan je naam roepen. Alleen aan mijn voetstappen herken je me vast niet.']
],[
['Wat knip je ermee?','Waarom bewaar je die schaar?','Vandaag misschien verband. Morgen wil ik er gewoon weer papier mee knippen.','Als ik straks vertel wat hier lag, kan ik je iets laten zien.'],
['Wie zat hier altijd?','Zet je alle stoelen terug?','Op iedere plek stel ik me een ander gezicht voor. Welke plek zou jij kiezen?','Eerst eentje voor mezelf. Ik ben al de hele dag in de weer.'],
['Voor wie dek je de tafel?','Wat ontbreekt er nog?','Ik begin met twee kopjes. Dan kan er in elk geval iemand aanschuiven.','Een stem die vraagt of er nog plaats is.']
],[
['Wat zie je vanaf hier?','Wie moet ik in het dorp zoeken?','De weg en de eerste huizen. Achter die muren begint een ander verhaal.','Iemand die thuisbleef. Die kan je vertellen wat ik buiten heb gemist.'],
['Wijs ik de goede kant op?','Hoe merk ik dat je me begrijpt?','Loop tot de hoek met me mee. Daar moet ik weten welke kant ik op ga.','Ik wijs terug. Als jij dan knikt, durf ik verder te lopen.'],
['Wat wil je hem vragen?','Hoe begin je het gesprek?','Of hij me kan helpen als ik de mensen hier niet versta.','Ik wijs naar mezelf en zeg mijn naam. Dan wacht ik even.']
]];
Object.assign(view78,{
 bocht:'Volg de mannen met je ogen. Wie verdwijnt als eerste uit het zicht?',
 dorpel:'Kijk naar de afdrukken op de stoep. Kun je zien wie hier liep?'
});
