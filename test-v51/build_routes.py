import json
from pathlib import Path
P=Path(__file__).parent
# Alle beelden zijn reeds gepubliceerde, als reconstructie gemarkeerde platen.
I='../test-v50/beelden/'
images=dict(geo='../test-v44/dorpsstraat-levendig.webp', night='../test-v44/schoolwoning-avond.webp', occupied='../test-v44/cafe-bezetting.webp', ink='../test-v35/brief.webp', letter='../test-v36/c-briefdicht.webp', candle='../test-v36/c-kaars.webp', band='../test-v36/b-verband.webp', scissors='../test-v36/b-schaar.webp', cup='../test-v36/b-kopje.webp', crack='../test-v36/a-kier.webp', evening='../test-v37/a-avondraam.webp', cellar_night='../test-v36/a-nacht.webp', cabinet='../test-v36/d-kast.webp', chairs='../test-v36/d-stoelen.webp')
def img(v): return images.get(v,I+v+'.webp')
roles=[
 dict(name='Het meisje',where='Schoolwoning',theme='Schuilen en onzekerheid',question='Waarom betekende de bevrijding voor een gezin niet meteen dat alle onzekerheid voorbij was?'),
 dict(name='De cafébewoonster',where='Café Van Hoven',theme='Sporen en herstel',question='Hoe vertellen achtergebleven spullen en de herstellende cafézaal iets over het dagelijks leven?'),
 dict(name='James',where='Bij de school',theme='Ontmoeting en gastvrijheid',question='Wat vertellen de ontmoetingen en uitwisseling over het contact tussen inwoners en Amerikanen?'),
 dict(name='De Duitse soldaat',where='Café Van Hoven',theme='Bezetting en veranderd gebruik',question='Hoe veranderde de bezetting het gebruik van een gewoon gebouw, en wat bleef daarvan onzeker?')
]
S={}; H={}
def clue(id,kind,text): return dict(id=id,kind=kind,text=text)
def line(im,title,body,label,**kw): return dict(im=im,title=title,body=body,label=label,**kw)
def talking(im,title,body,label,**kw): return line(im,title,body,label,dialogue=True,**kw)
def option(label,one,two,ev=None): return (label,one,two,ev)
def choice(im,title,body,x,y,**kw): return (dict(im=im,title=title,body=body,**kw),[x,y])
def s(id,role,data,ops):
 d=dict(data); d.pop('label',None); d=dict(id=id,role=role,image=img(d.pop('im')),**d,options=ops)
 if id.startswith('d-') and not d.get('context'):
  d['context']='Terugblik · bezetting' if role==3 else 'Na het vertrek'
 S[id]=d
def single(id,role,data,to,ev=None):
 op=dict(label=data['label'],to=to)
 if ev: op['clue']=ev
 s(id,role,data,[op])
def route(prefix,role,second,intro,welcome,episodes,bridges,ends,handoff):
 assert len(episodes)==len(bridges)==5
 single(prefix+'-intro',role,intro,prefix+'-welcome')
 single(prefix+'-welcome',role,welcome,prefix+'-keuze-1')
 for n,((base,opts),bridge) in enumerate(zip(episodes,bridges),1):
  r=role if n<=3 else second
  root=f'{prefix}-keuze-{n}'
  target=f'{prefix}-verbind-{n}'
  outs=[]
  for j,(label,a,b,ev) in enumerate(opts,1):
   aid=f'{prefix}-{n}-{j}-onderzoek'; bid=f'{prefix}-{n}-{j}-ontdekking'
   outs.append(dict(label=label,to=aid))
   single(aid,r,a,bid)
   single(bid,r,b,target,ev)
  s(root,r,base,outs)
  nxt=f'{prefix}-keuze-{n+1}' if n<5 else prefix+'-slot'
  single(target,r,bridge,nxt)
 single(prefix+'-slot',second,ends[0],prefix+'-afscheid')
 single(prefix+'-afscheid',second,ends[1],'finish')
 H[prefix+'-keuze-4']=handoff

# A — beperkt waarnemen en het verschil tussen bevrijding en ervaren veiligheid.
route('a',0,2,
 line('schoolwoning','Een huis bij de school','Bij de schoolwoning ontmoet je een meisje. De gebeurtenissen op straat zijn voor haar maar gedeeltelijk zichtbaar.','Ga naar het meisje',hotspots=[dict(option=0,x=30,y=64,label='Bij het hek',icon='talk')]),
 talking('portret-meisje','‘Blijf even bij mij’','‘Ik kan niet alles zien. Wil jij met me uitzoeken wat we vanuit het huis kunnen weten?’','Ga met haar mee'),
 [
 choice('school-raam','Twee manieren om te kijken','Het meisje wil weten wat er buiten gebeurt. Kies eerst een plek vanwaar je iets kunt onderzoeken.',
 option('Luister bij de donkere trap',line('school-trap','Geluiden boven','Je hoort nagebootste stappen. Er is geen stem waarmee je iemand kunt herkennen.','Luister nog eens',sound='steps'),line('crack','Wat vertelt geluid?','Schrijf niet op wie er buiten loopt. Een geluid vertelt alleen dát er iets te horen was.','Bewaar mijn waarneming'),clue('a-geluid','Waarneming','Geluid in de reconstructie: identiteit is niet vast te stellen.')),
 option('Kijk vanuit het raam',line('evening','Een smal uitzicht','Buiten zie je maar een deel van de straat. Wat achter de huizen gebeurt, blijft buiten beeld.','Bekijk de straat'),line('school-eerste-contact','Een stukje van het dorp','Een reconstructie toont een gekozen moment. Wat buiten beeld blijft, kan belangrijk zijn.','Bewaar mijn waarneming'),clue('a-uitzicht','Waarneming','Een raam geeft beperkt zicht; een reconstructie toont niet alles.')),hotspots=[dict(option=1,x=41,y=37,label='Raam',icon='search')]),
 choice('school-kelder','Beneden bij de familie','Je onderzoekt waarom de kelder een andere plek is dan de straat. Wat helpt je het verschil begrijpen?',
 option('Bekijk waar mensen bij elkaar zitten',line('school-kelder','Vlak bij elkaar','De schilder heeft het gezin dicht bij elkaar afgebeeld. De precieze opstelling is niet bekend.','Vergelijk met het huis'),line('school-trap','Onder en boven','Een kelder beperkt het zicht op buiten. Het verslag en de schildering vertellen verschillende dingen.','Ga terug naar het meisje')),
 option('Onderzoek of de trap echt zo was',line('school-trap','De geschilderde trap','De exacte trap, deur en inrichting van het huis zijn niet bewezen.','Bekijk de buitenkant'),line('schoolwoning','Gevel is geen plattegrond','Een foto van de schoolwoning zegt niet hoe alle binnenruimtes er in 1944 uitzagen.','Ga terug naar het meisje'))),
 choice('portret-meisje-reactie','Later op dezelfde dag','De gebeurtenissen veranderen. Toch vertelt het verslag iets opvallends over de nacht. Hoe wil je dat onderzoeken?',
 option('Volg het gezin naar de nacht',line('night','Het wordt donker','De schoolwoning is hier bij avond verbeeld. De tijdsprong brengt je naar de nacht na de bevrijding.','Kijk naar beneden',context='Tijdsprong · nacht'),line('cellar_night','Opnieuw in de kelder','Het gezin van meester Warnier bracht de nacht opnieuw in de kelder door.','Noteer het brongegeven'),clue('a-nacht','Brongegeven','Het gezin Warnier bracht die nacht opnieuw in de kelder door.')),
 option('Onderzoek waarom het gezin beneden bleef',line('school-kelder','Een vraag zonder antwoord','Het verslag vermeldt de nacht in de kelder, maar verklaart de precieze reden niet.','Bekijk wat ontbreekt'),line('night','Geen reden verzinnen','Een donker geschilderd huis bewijst geen angst. Wel staat in het verslag dat het gezin opnieuw beneden bleef.','Noteer wat zeker is'),clue('a-nacht-onzeker','Brongegeven','Het gezin bleef opnieuw in de kelder; de precieze reden is niet zeker.'))),
 choice('portret-james','Een ander gezichtspunt','{handoff} Je ontmoet James, een samengesteld Amerikaans personage. Welke vraag stel je hem in dit verbeelde gesprek?',
 option('Kun jij alles zien wat wij zien?',talking('james-tafel','‘Niet vanuit jullie huis’','‘Ik kan niet weten wat er bij jou thuis gebeurde.’ Dit gesprek is verzonnen, maar laat een verschil in perspectief zien.','Bekijk de blik van buiten'),line('schoolwoning','Buiten het huis','Dezelfde woning kan door een bewoner heel anders worden ervaren dan door een bezoeker.','Ga met James verder')),
 option('Wat weten wij nog niet van elkaar?',talking('portret-james','‘Vraag het ook thuis’','‘Vraag de mensen zelf wat zij hebben meegemaakt.’ Zo’n vraag is nuttig, ook al is James een bedacht personage.','Bekijk het dorp'),line('dorpshart','Niet één verhaal','Een dorpsplein toont een moment. Alle huizen hebben hun eigen geschiedenis.','Ga met James verder'))),
 choice('school-eerste-contact','Wat neem je mee?','Je legt je waarnemingen naast het verslag. Welke verklaring helpt de klas de bevrijding beter te begrijpen?',
 option('Bevrijd zijn is niet hetzelfde als alles weten',line('school-raam','Onvolledig zicht','Een gezin kan maar een deel van de gebeurtenissen waarnemen.','Vergelijk met de nacht'),line('school-kelder','Ook daarna onzekerheid','Het opnieuw schuilen laat zien dat het verhaal van die dag niet ophoudt bij het eerste contact.','Bewaar mijn conclusie'),clue('a-beleving','Interpretatie','Bevrijding en ervaren veiligheid zijn niet automatisch hetzelfde.')),
 option('Een bron en een schildering zeggen iets anders',line('night','Het verbeelde huis','Het geschilderde licht is geen bewijs voor hoe iemand zich voelde.','Vergelijk met het verslag'),line('school-kelder','Een feit, geen gedachte','Het verslag noemt de kelder; het precieze gevoel van een gezinslid kennen we niet.','Bewaar mijn conclusie'),clue('a-bron','Bronkritiek','Het verslag noemt de keldernacht; gevoelens zijn niet bewezen.')))
 ],
 [
 line('schoolwoning','Wat je van buiten niet ziet','De schoolwoning en de straat bieden verschillende gezichtspunten. Je gaat terug naar het meisje.','Onderzoek het huis'),
 talking('portret-meisje','‘We weten maar een stukje’','‘Vanuit dit huis zie je niet het hele dorp. Wat er later gebeurde, lees je in het verslag.’','Volg het verhaal verder'),
 line('night','Na de bevrijding','Je hebt een brongegeven over het gezin. Vergelijk dat met het gezichtspunt van iemand die niet bij hen woonde.','Ontmoet James',context='Tijdsprong · verbeelde ontmoeting'),
 line('meester-ontmoeting','Twee verschillende blikken','De meester en de Amerikanen hadden contact, maar de precieze afgebeelde ontmoeting is verbeeld.','Trek een voorlopige conclusie'),
 line('schoolwoning','Het verhaal van dit huis','Je hebt drie aanwijzingen over schuilen, waarnemen en onzekerheid. Andere leerlingen weten wat er elders gebeurde.','Ga terug naar de straat')
 ],
 [line('dorpshart','Eén deel van de dag','Het dorp vertelt meer verhalen dan die van de schoolwoning. Neem jouw deel mee; vul de rest niet zelf in.','Neem afscheid'),talking('portret-james','‘Ask the others’','‘Vraag de anderen wat zij over het café en het contact met inwoners ontdekten.’','Sluit mijn reis af')],
 {'a-geluid':'Je noteerde dat geluid alleen niet vertelt wie er loopt.','a-uitzicht':'Je noteerde dat een raam maar beperkt zicht geeft.'})

# B — na het vertrek: materiële sporen, vergelijking en herstel.
route('b',1,2,
 line('cafe-ingang','De deur van het café','Na het vertrek ontdekt de caféfamilie een zaal die niet meer hetzelfde is. Een cafébewoonster vraagt of je wilt helpen kijken.','Loop naar binnen'),
 talking('portret-cafebewoonster','‘Wat is hier achtergebleven?’','‘Van vroeger ken je een café met stoelen en tafels. Nu liggen er andere spullen. Help je me uitzoeken wat ze betekenen?’','Onderzoek de zaal'),
 [
 choice('cafe-zorg-detail','Een tafel vol sporen','Je bekijkt voorwerpen in een verbeelde scène. De bron vermeldt scharen en verband. Wat onderzoek je?',
 option('Begin bij de schaar',line('scissors','Meer dan een schaar','Een schaar is niet bijzonder in een huishouden. Op zichzelf bewijst hij geen bijzondere functie.','Vergelijk met het verband'),line('cafe-opruimen','Voorwerpen samen','Scharen én verband worden genoemd in het verslag over wat na het vertrek achterbleef.','Noteer het spoor'),clue('b-schaar','Brongegeven','De caféfamilie trof na het vertrek onder meer scharen en verband aan.')),
 option('Begin bij het verband',line('band','Rollen verband','Verband past bij zorg, maar de afbeelding alleen toont geen bewezen inventaris.','Vergelijk met de bron'),line('cafe-opruimen','Een achtergebleven spoor','Het verslag noemt ook verband en scharen in de vrijgekomen zaal.','Noteer het spoor'),clue('b-verband','Brongegeven','Verband en scharen werden aangetroffen; het verslag helpt ze duiden.'))),
 choice('cafe-opruimen','Wat moet er eerst gebeuren?','De zaal kan niet zomaar weer als ontmoetingsplek dienen. Kies welk herstel je onderzoekt.',
 option('Maak plaats voor de tafels',line('cafe-ruimte-herstel','Een bruikbare vloer','Op de verbouwing is geen exacte plattegrond gebaseerd. De schilder toont hoe ruimte opnieuw bruikbaar kan worden.','Zoek een plaats voor de tafel'),line('cup','Vergelijk met het gewone café','Een tafel geeft bezoekers een plek voor een gesprek. Het herstel gaat ook over mensen kunnen ontvangen.','Ga naar de bewoonster')),
 option('Sorteer wat nog bruikbaar is',line('cabinet','Bij elkaar leggen','Stel je voor dat iemand de gewone spullen scheidt van de achtergebleven materialen. De handeling is verbeeld.','Bekijk de kast'),line('cafe-ruimte-herstel','Gewone spullen terug','Meubels en servies helpen een gebruiksruimte herstellen. De precieze inventaris van 1944 kennen we niet.','Ga naar de bewoonster'))),
 choice('cafe-deur','Herstellen is niet alleen opruimen','De zaal krijgt zijn vroegere functie terug. Welke betekenis wil je onderzoeken?',
 option('Wat kan er met bezoekers veranderen?',line('cafe-gewoon','Een plek voor een gesprek','Een café is niet alleen een ruimte voor consumpties, maar ook een plek waar buren elkaar treffen.','Bekijk de deur'),line('cafe-ingang','Naar buiten en naar binnen','Een open deur kan in een schildering het hervatten van het gewone gebruik verbeelden.','Bewaar mijn inzicht'),clue('b-ontmoeten','Interpretatie','Herstel van het café betekent ook ruimte voor ontmoeting terugkrijgen.')),
 option('Welke details weten we niet?',line('cafe-ruimte-herstel','De opstelling van de zaal','De precieze volgorde van opruimen en de plaats van elk meubel zijn niet aangetoond.','Vergelijk het gewone café'),line('cafe-gewoon','De functie blijft herkenbaar','De geschiedenis van het gebouw is bekend, maar de schildering vult de details in.','Bewaar mijn inzicht'),clue('b-inventaris','Bronkritiek','De precieze opruimhandelingen en café-inventaris zijn niet bewezen.'))),
 choice('portret-james','Een bezoeker op straat','{handoff} In een verbeelde ontmoeting buiten het café kijkt James mee naar het dorpsleven. Wat vraag je hem?',
 option('Wat kun je aan een lege zaal aflezen?',talking('portret-james','‘Niet het hele verleden’','‘Je kunt iets zien dat veranderd is, maar je hebt het verhaal van de mensen nodig.’ James is een bedacht personage.','Ga naar de deur'),line('cafe-deur','Een door bewoners verteld verhaal','Het eerdere gebruik van de zaal kan niet uit de deur alleen worden afgelezen.','Ga mee naar de straat')),
 option('Waarom zijn gewone plekken belangrijk?',talking('james-tafel','‘Een plek om elkaar te spreken’','In dit denkbeeldige gesprek vergelijkt James een ontmoetingsplek met een gebouw dat alleen een andere functie heeft.','Bekijk het plein'),line('dorpshart','Het dorp als ontmoetingsplek','Ook buiten het café komen mensen elkaar tegen. De afgebeelde personen zijn niet geïdentificeerd.','Ga terug naar het café'))),
 choice('cafe-opruimen','Maak jouw bewijskaart','Kies het verband dat je wilt leggen tussen de sporen en het herstel.',
 option('Sporen vertellen iets over vroeger',line('cafe-zorg-detail','Van voorwerp naar vraag','Een bron helpt verklaren waarom onverwachte spullen in een café kunnen achterblijven.','Kijk naar de herstelde zaal'),line('cafe-ruimte-herstel','Van vraag naar herstel','Je weet wat er na het vertrek gevonden werd, maar vraag iemand anders waarvoor de ruimte eerder werd gebruikt.','Bewaar de vraag'),clue('b-sporen','Onderzoeksvraag','Wat verklaart de combinatie van scharen en verband in het café?')),
 option('Gewone voorwerpen vertellen iets over verandering',line('cup','De gewone functie','Een stoel, tafel en kopje horen bij het dagelijks leven.','Kijk naar het verschil'),line('cafe-ruimte-herstel','Weer ruimte maken','Herstel vraagt om meer dan alleen een bevrijding op straat. Het dagelijks leven moet weer vorm krijgen.','Bewaar mijn conclusie'),clue('b-herstel','Interpretatie','Het dagelijks gebruik van een gebouw herstellen is een eigen deel van bevrijding.')))
 ],
 [
 line('cafe-opruimen','Van sporen naar vragen','Je hebt geleerd dat spullen pas betekenis krijgen door hun samenhang en een bron.','Onderzoek het herstel'),
 talking('portret-cafebewoonster','‘We willen de zaal terug’','‘Kijk ook naar waarvoor een café bedoeld is. Het gaat niet alleen om wat er ligt.’','Onderzoek de functie'),
 line('cafe-ingang','Een stap naar buiten','Het opruimen is niet het hele verhaal van het dorp. Je ontmoet een denkbeeldige Amerikaanse bezoeker.','Praat met James',context='Verbeelde ontmoeting'),
 line('cafe-deur','Terug bij de deur','De bewoners kennen het verhaal van hun café. Een andere bezoeker heeft andere informatie.','Kies jouw bewijskaart'),
 line('cafe-ruimte-herstel','Herstel in beeld','Je hebt drie aanwijzingen over de tijd ná het vertrek. Je klasgenoten kunnen de eerdere situatie verklaren.','Neem je logboek mee')
 ],
 [line('dorpshart','De geschiedenis van een gebouw','Deze geschiedenis helpt je straks uitleggen wat er na de bevrijding nog moest veranderen.','Neem afscheid'),talking('portret-james','‘Part of the story’','‘Vertel de anderen over jouw sporen. Vraag ook waarom die daar achterbleven.’','Sluit mijn reis af')],
 {'b-schaar':'Je hebt onderzocht waarom scharen samen met verband een spoor vormen.','b-verband':'Je hebt het verband aan het verslag gekoppeld.'})

# C — ontmoeting, bronkritiek over personen, uitwisseling en gastvrijheid.
route('c',2,0,
 line('dorpsrand','Aan de rand van Mesch','Je kijkt naar een verbeelde ontmoeting tussen inwoners en Amerikaanse bevrijders. Je gaat achterhalen hoe mensen contact met elkaar maakten.','Volg het verhaal tot bij de school'),
 talking('portret-james','‘Hello! I’m James’','James is een samengesteld Amerikaans personage, geen geïdentificeerde soldaat. ‘Can you help me understand?’','Onderzoek het contact'),
 [
 choice('meester-ontmoeting','Elkaar leren begrijpen','Je onderzoekt het eerste contact, zonder te doen alsof de precieze gebaren of woorden zijn vastgelegd.',
 option('Probeer een paar woorden',talking('portret-james','‘School? Teacher?’','Je probeert eenvoudige woorden. De dialoog is bedacht; woorden kunnen een manier zijn om contact te leggen.','Bekijk de schoolwoning'),line('schoolwoning','Een herkenbare bestemming','Een herkenbaar gebouw kan helpen om een gesprek over het dorp te voeren.','Noteer hoe contact mogelijk is'),clue('c-woorden','Interpretatie','Eenvoudige woorden kunnen taalverschillen overbruggen; het gesprek is verbeeld.')),
 option('Gebruik papier en een tekening',line('letter','Een plaats op papier','Stel je voor dat iemand met papier iets duidelijk maakt. De specifieke handeling is niet vastgelegd.','Vergelijk met een ontmoeting'),line('meester-ontmoeting','Niet alles is taal','Ook tekeningen of gebaren kunnen iets overbrengen. De precieze kennismaking is verbeeld.','Noteer hoe contact mogelijk is'),clue('c-gebaar','Interpretatie','Een tekening of gebaar kan helpen; de exacte kennismaking is niet bewezen.'))),
 choice('james-tafel','Een ongewoon ruilmiddel','In het verslag is een uitwisseling met de meester beschreven. Welke kant van deze ruil wil je onderzoeken?',
 option('Kijk naar wat de meester kon geven',line('ink','Het potje inkt','Inkt maakt schrijven mogelijk. De bron noemt een Amerikaan die bij de meester inkt kreeg.','Zoek wat er tegenover stond'),line('letter','Een uitwisseling','De Amerikaan ruilde sigaretten voor inkt. Dat is een concreet beschreven contact.','Ga verder')),
 option('Onderzoek wat de Amerikaan mee had',line('ink','Een ruil in plaats van geld','Het verslag noemt sigaretten als ruilmiddel. We weten niet wat de Amerikaan later opschreef.','Bekijk de andere kant'),line('meester-ontmoeting','Een alledaags contact','De ruil van sigaretten voor inkt is beschreven. De ontmoeting op deze plaat is gereconstrueerd.','Ga verder'))),
 choice('james-tafel','Wat bewijst de ruil?','Kies welke informatie je uit dit beschreven contact wilt bewaren.',
 option('Noteer de voorwerpen in het verslag',line('ink','Inkt is concreet','De ruil laat zien dat contact tussen een inwoner en een Amerikaan niet alleen militair was.','Maak de bronnotitie'),line('meester-ontmoeting','Wat werd er geruild?','Een Amerikaan ruilde sigaretten tegen inkt bij de meester. De naam James is niet bewezen.','Bewaar de ruil'),clue('c-ruil','Brongegeven','Een Amerikaan ruilde sigaretten voor inkt bij de meester.')),
 option('Onderzoek of de Amerikaan een naam had',line('portret-james','Niet ieder gezicht is bekend','James is een bedacht personage. De Amerikaan uit het verslag is niet met dit portret geïdentificeerd.','Vergelijk met de bron'),line('ink','Het feit blijft staan','Ook zonder een bewezen identiteit blijft de beschreven ruil van sigaretten voor inkt een brongegeven.','Bewaar de beperking'),clue('c-identiteit','Brongegeven','De inktruil is beschreven; James is niet als de ruilende Amerikaan bewezen.'))),
 choice('portret-meisje','Een gast in een huis','{handoff} Bij de schoolwoning ontmoet je het meisje in een verbeelde scène. Wat wil je nu weten over contact in huis?',
 option('Onderzoek de overnachting',line('overnachting','Een slaapplaats voor een gast','Het verslag vermeldt dat een Amerikaan bij de familie Warnier overnachtte. Het bed en de inrichting zijn verbeeld.','Bekijk de woning bij avond'),line('night','De woning bij nacht','Een slaapplaats geven is een ander soort contact dan een ontmoeting op straat.','Ga terug naar het meisje')),
 option('Onderzoek het gesprek bij kaarslicht',line('candle','Licht achter het raam','De meester sprak bij kaarslicht met een Amerikaan, volgens het verslag. De plaat stelt het licht voor.','Bekijk de verbeelde tafel'),line('james-tafel','Een gesprek in huis','De inhoud en precieze omstandigheden van het gesprek zijn niet als dialoog bewezen.','Ga terug naar het meisje'))),
 choice('portret-meisje-reactie','Wat vertelt gastvrijheid?','Je hebt gezien dat contact verschillende vormen kon aannemen. Kies het spoor waarmee je de klas verder helpt.',
 option('Een Amerikaan kon bij de familie overnachten',line('overnachting','Een plek om te slapen','De overnachting bij de familie Warnier staat in het verslag.','Vergelijk met het contact'),line('schoolwoning','Een huis tussen de gebeurtenissen','Niet alle contacten speelden zich op straat af. Je weet nog niet wat het gezin zelf meemaakte.','Bewaar de bronnotitie'),clue('c-gast','Brongegeven','Een Amerikaan overnachtte bij de familie Warnier.')),
 option('Het gesprek bij kaarslicht is beschreven',line('candle','Het licht tijdens een gesprek','Het verslag noemt een gesprek van de meester met een Amerikaan bij kaarslicht.','Bekijk de verschillende contacten'),line('meester-ontmoeting','Niet één en dezelfde man','Het is niet aangetoond dat de gast, gesprekspartner en ruilende Amerikaan dezelfde man waren.','Bewaar de bronnotitie'),clue('c-kaars','Brongegeven','De meester sprak bij kaarslicht met een Amerikaan; identiteit niet zeker.')))
 ],
 [
 line('school-eerste-contact','Bij de school','De verbeelde kennismaking is niet hetzelfde als een letterlijk verslag. Ga nu op zoek naar een concreet brongegeven.','Onderzoek de uitwisseling'),
 talking('portret-james','‘Something to share’','Een voorwerp kan helpen een historische ontmoeting te begrijpen, ook als het gesprek niet is vastgelegd.','Kies je bronnotitie'),
 line('schoolwoning','Van straat naar huis','Je weet iets van de uitwisseling. De bron beschrijft ook contact in de woning.','Ontmoet het meisje',context='Verbeelde ontmoeting'),
 talking('portret-meisje','‘Vraag ook naar wat thuis gebeurde’','‘Je weet iets van de bezoekers. Maar mijn gezin beleefde die dag op een andere manier.’','Kies een spoor over de gast'),
 line('night','Contact bij de schoolwoning','Je hebt drie aanwijzingen over ontmoeting, ruil en gastvrijheid. De gezinsroute en caféverhalen blijven voor de klas open.','Ga terug naar buiten')
 ],
 [line('dorpshart','Niet alleen een militair verhaal','Ook woorden, voorwerpen en gastvrijheid brengen de gebeurtenissen dichterbij.','Neem afscheid'),talking('portret-meisje-reactie','‘Wat zagen de anderen?’','‘Vraag je klasgenoten wat het gezin en de caféfamilie meemaakten. Dan wordt jouw verhaal groter.’','Sluit mijn reis af')],
 {'c-woorden':'Je koos eenvoudige woorden om te begrijpen hoe contact mogelijk kon zijn.','c-gebaar':'Je onderzocht hoe een tekening of gebaar kan helpen.'})

# D — de eerdere functie van het café, niet de latere opruimroute.
route('d',3,1,
 line('cafe-gewoon','Vóór de bevrijding','Je kijkt terug op de bezetting. Café Van Hoven was een gewone dorpsruimte die tijdelijk voor een andere functie werd gebruikt.','Stap de terugblik binnen',context='Terugblik · bezetting'),
 line('portret-duitse-soldaat','Een onbekende soldaat','De afgebeelde Duitse soldaat is een samengesteld personage. Onderzoek de zaal, niet zijn verzonnen gedachten of persoonlijke geschiedenis.','Bekijk het gebouw',context='Terugblik · bezetting'),
 [
 choice('cafe-gewoon','Wat is de oorspronkelijke functie?','Je vergelijkt het gewone café met de veranderde zaal. Welk onderdeel volg je?',
 option('Onderzoek waar bezoekers zaten',line('chairs','Tafel en stoelen','Meubilair past bij de oorspronkelijke functie, maar deze exacte inventaris is niet bewezen.','Vergelijk de ruimte'),line('occupied','Een andere functie','Het eerdere gewone gebruik werd tijdens de bezetting onderbroken.','Noteer de vergelijking'),clue('d-meubels','Interpretatie','De verandering van de zaal verdrong het gewone gebruik van het café.')),
 option('Onderzoek de bar en het servies',line('cup','Gewone caféspullen','Servies en een bar verwijzen naar de functie van een café, niet naar een bewezen plattegrond.','Kijk in de andere zaal'),line('cafe-verzorging','Niet hetzelfde gebruik','Zorg en gewoon cafégebruik zijn verschillende functies. Het café werd tijdelijk anders gebruikt.','Noteer de vergelijking'),clue('d-doel','Interpretatie','Een gebouw kan tijdens bezetting een andere functie krijgen.'))),
 choice('cafe-verzorging','Een zaal voor verzorging','Het verslag noemt een tijdelijke ziekenhuisfunctie. Welke vergelijking helpt je dat te begrijpen?',
 option('Bekijk de ruimte als geheel',line('cafe-bedden','Een verbeelde zorgzaal','Bedden en verzorgingsplekken zijn hier een artistieke invulling van de beschreven functie.','Vergelijk de omgeving'),line('cafe-verzorging','De functie is veranderd','In plaats van bezoekers te ontvangen, wordt de zaal in de terugblik gebruikt voor zorg.','Ga verder met het verslag')),
 option('Onderzoek de verzorgingsvoorwerpen',line('cafe-zorg-detail','Voorwerpen bij verzorging','Een schaar kan ook gewoon gereedschap zijn; verband kan bij verzorging passen. Deze plaat is geen inventarisfoto.','Bekijk hoe de zaal wordt gebruikt'),line('cafe-bedden','De zaal als zorgplek','Het gebruik als tijdelijk ziekenhuis helpt de voorwerpen in een context te plaatsen, zonder hun exacte locatie te bewijzen.','Ga verder met het verslag'))),
 choice('cafe-bedden','Een bron over het gebouw','Het verslag geeft informatie over de functie. Welke uitspraak wil je in jouw logboek bewaren?',
 option('Het Duitse leger gebruikte het café als ziekenhuis',line('occupied','De functie in het verslag','Het gebruik van Café Van Hoven als tijdelijk ziekenhuis door het Duitse leger wordt beschreven.','Vergelijk met de reconstructie'),line('cafe-verzorging','Geen foto van de zorgzaal','De schildering is gemaakt om die functie zichtbaar te maken, niet om personen of inrichting te identificeren.','Bewaar het brongegeven'),clue('d-ziekenhuis','Brongegeven','Het Duitse leger gebruikte Café Van Hoven als tijdelijk ziekenhuis.')),
 option('De functie is bekend, de inrichting niet',line('cafe-bedden','Een verschil in zekerheid','De functie is beschreven; de precieze bedden, inventaris en personen zijn niet aangetoond.','Maak de vergelijking af'),line('cafe-gewoon','Wat we wél weten','De gewone caféfunctie werd vervangen door een tijdelijke ziekenhuisfunctie van het Duitse leger.','Bewaar het brongegeven'),clue('d-onzeker','Brongegeven','Gebruik als Duits tijdelijk ziekenhuis is beschreven; inrichting onzeker.'))),
 choice('portret-cafebewoonster','De andere kant van het gebouw','{handoff} In een verbeeld gesprek vertelt de cafébewoonster over het verschil tussen de bezetting en later. Welke vraag stel je?',
 option('Wat betekende een andere functie voor bewoners?',talking('portret-cafebewoonster','‘Geen gewoon café’','‘Als je zaal anders gebruikt wordt, kun je er niet op dezelfde manier gasten ontvangen.’ Dit gesprek is verbeeld.','Vergelijk de gewone ruimte'),line('cafe-gewoon','De bewoners en hun ruimte','Een gebouw krijgt zijn betekenis mede door de mensen die er wonen en werken.','Ga verder')),
 option('Wat kunnen we van de gevel leren?',line('cafe-ingang','De gevel als spoor','De latere referentiefoto helpt het café herkennen. Ze bewijst niet de exacte gevel van september 1944.','Vergelijk met de schildering'),line('cafe-deur','Buiten zegt niet alles over binnen','Aan één gevel kun je niet afleiden welke functie de zaal tijdens de bezetting had.','Ga verder'))),
 choice('cafe-deur','Van bezetting naar bevrijding','Je staat bij de overgang naar de vrijgekomen ruimte. Wat is het belangrijkste onderscheid voor jouw bijdrage?',
 option('Een nieuwe functie had gevolgen voor bewoners',line('occupied','Tijdens de bezetting','Het gewone cafégebruik was onderbroken door de ziekenhuisfunctie.','Vergelijk met de gewone functie'),line('cafe-gewoon','Meer dan een gebouw','De verandering van functie laat zien hoe de bezetting ook het dagelijks leven raakte.','Bewaar mijn conclusie'),clue('d-gevolg','Interpretatie','Bezetting beïnvloedde het gebruik van gebouwen en het dagelijks leven.')),
 option('Twee momenten zijn niet hetzelfde',line('cafe-verzorging','Vóór het vertrek','Deze gereconstrueerde zaal hoort bij de tijd van de tijdelijke zorgfunctie.','Bekijk de overgang'),line('cafe-deur','Na het vertrek','De terugkeer naar de caféfunctie is een later verhaal. Vraag een klasgenoot welk spoor toen werd gevonden.','Bewaar mijn tijdlijn'),clue('d-tijd','Chronologie','Het ziekenhuisgebruik ging vooraf aan het opruimen van de vrijgekomen zaal.')))
 ],
 [
 line('occupied','De zaal in een andere rol','Je hebt het gewone gebruik met de veranderde functie vergeleken. Onderzoek nu hoe de zorgfunctie zichtbaar gemaakt wordt.','Bekijk de zorgzaal',context='Terugblik · bezetting'),
 line('cafe-bedden','Van schildering naar verslag','Je hebt een indruk van de ruimte, maar de bron geeft het historische feit.','Onderzoek wat vaststaat',context='Terugblik · bezetting'),
 line('cafe-deur','Het vertrek en de vrijgekomen zaal','De terugblik eindigt. Je ontmoet de cafébewoonster in een denkbeeldig gesprek over de gevolgen voor bewoners.','Praat met haar',context='Tijdsprong · na het vertrek'),
 line('cafe-ingang','Eén gebouw, verschillende tijden','De bezetting, het andere gebruik en het latere herstel zijn geen gelijktijdige gebeurtenissen.','Kies je conclusie'),
 line('cafe-deur','Een vraag voor de klas','Jouw drie aanwijzingen gaan over de eerdere functie. Laat een ander vertellen wat na het vertrek in de zaal werd aangetroffen.','Verlaat de terugblik')
 ],
 [line('dorpshart','Een ander deel van de geschiedenis','Verbind de verandering in het café met de gevolgen voor de andere inwoners van Mesch.','Neem afscheid'),talking('portret-cafebewoonster','‘Vraag wat er achterbleef’','‘Een klasgenoot weet misschien welke spullen later werden gevonden. Leg die informatie naast jouw ontdekking.’','Sluit mijn reis af')],
 {'d-meubels':'Je hebt bekeken hoe de gewone caféfunctie verdrongen werd.','d-doel':'Je zag hoe een gebouw een andere functie kan krijgen.'})

# Eén gedeelde hoofdvraag, eigen onderzoeksvragen en betekenisvolle vertakkingen.
# Bescherm tegen typfouten in beeldnamen en voorkom dat oude, niet-gepubliceerde bestanden ontstaan.
for item in S.values():
 item['image']=item['image'].replace('../test-v50/beelden/../test-v50/beelden/','../test-v50/beelden/')
question='Hoe verliep de bevrijding van Mesch op 12 september 1944 en hoe beleefden verschillende mensen deze gebeurtenis?'
out='/* Mesch 1944 V51 — vier unieke onderzoekreizen, vijf keuzemomenten per reis. */\n'
for k,v in [('MAIN_QUESTION',question),('ROLES',roles),('SCENES',S),('HANDOFF',H)]:
 out+=f'const {k} = '+json.dumps(v,ensure_ascii=False,indent=2)+';\n'
(P/'story.js').write_text(out)
