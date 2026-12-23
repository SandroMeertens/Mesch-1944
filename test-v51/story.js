/* Mesch 1944 V51 — vier unieke onderzoekreizen, vijf keuzemomenten per reis. */
const MAIN_QUESTION = "Hoe verliep de bevrijding van Mesch op 12 september 1944 en hoe beleefden verschillende mensen deze gebeurtenis?";
const ROLES = [
  {
    "name": "Het meisje",
    "where": "Schoolwoning",
    "theme": "Schuilen en onzekerheid",
    "question": "Waarom betekende de bevrijding voor een gezin niet meteen dat alle onzekerheid voorbij was?"
  },
  {
    "name": "De cafébewoonster",
    "where": "Café Van Hoven",
    "theme": "Sporen en herstel",
    "question": "Hoe vertellen achtergebleven spullen en de herstellende cafézaal iets over het dagelijks leven?"
  },
  {
    "name": "James",
    "where": "Bij de school",
    "theme": "Ontmoeting en gastvrijheid",
    "question": "Wat vertellen de ontmoetingen en uitwisseling over het contact tussen inwoners en Amerikanen?"
  },
  {
    "name": "De Duitse soldaat",
    "where": "Café Van Hoven",
    "theme": "Bezetting en veranderd gebruik",
    "question": "Hoe veranderde de bezetting het gebruik van een gewoon gebouw, en wat bleef daarvan onzeker?"
  }
];
const SCENES = {
  "a-intro": {
    "id": "a-intro",
    "role": 0,
    "image": "../test-v50/beelden/schoolwoning.webp",
    "title": "Een huis bij de school",
    "body": "Bij de schoolwoning ontmoet je een meisje. De gebeurtenissen op straat zijn voor haar maar gedeeltelijk zichtbaar.",
    "hotspots": [
      {
        "option": 0,
        "x": 30,
        "y": 64,
        "label": "Bij het hek",
        "icon": "talk"
      }
    ],
    "options": [
      {
        "label": "Ga naar het meisje",
        "to": "a-welcome"
      }
    ]
  },
  "a-welcome": {
    "id": "a-welcome",
    "role": 0,
    "image": "../test-v50/beelden/portret-meisje.webp",
    "title": "‘Blijf even bij mij’",
    "body": "‘Ik kan niet alles zien. Wil jij met me uitzoeken wat we vanuit het huis kunnen weten?’",
    "dialogue": true,
    "options": [
      {
        "label": "Ga met haar mee",
        "to": "a-keuze-1"
      }
    ]
  },
  "a-1-1-onderzoek": {
    "id": "a-1-1-onderzoek",
    "role": 0,
    "image": "../test-v50/beelden/school-trap.webp",
    "title": "Geluiden boven",
    "body": "Je hoort nagebootste stappen. Er is geen stem waarmee je iemand kunt herkennen.",
    "sound": "steps",
    "options": [
      {
        "label": "Luister nog eens",
        "to": "a-1-1-ontdekking"
      }
    ]
  },
  "a-1-1-ontdekking": {
    "id": "a-1-1-ontdekking",
    "role": 0,
    "image": "../test-v36/a-kier.webp",
    "title": "Wat vertelt geluid?",
    "body": "Schrijf niet op wie er buiten loopt. Een geluid vertelt alleen dát er iets te horen was.",
    "options": [
      {
        "label": "Bewaar mijn waarneming",
        "to": "a-verbind-1",
        "clue": {
          "id": "a-geluid",
          "kind": "Waarneming",
          "text": "Geluid in de reconstructie: identiteit is niet vast te stellen."
        }
      }
    ]
  },
  "a-1-2-onderzoek": {
    "id": "a-1-2-onderzoek",
    "role": 0,
    "image": "../test-v37/a-avondraam.webp",
    "title": "Een smal uitzicht",
    "body": "Buiten zie je maar een deel van de straat. Wat achter de huizen gebeurt, blijft buiten beeld.",
    "options": [
      {
        "label": "Bekijk de straat",
        "to": "a-1-2-ontdekking"
      }
    ]
  },
  "a-1-2-ontdekking": {
    "id": "a-1-2-ontdekking",
    "role": 0,
    "image": "../test-v50/beelden/school-eerste-contact.webp",
    "title": "Een stukje van het dorp",
    "body": "Een reconstructie toont een gekozen moment. Wat buiten beeld blijft, kan belangrijk zijn.",
    "options": [
      {
        "label": "Bewaar mijn waarneming",
        "to": "a-verbind-1",
        "clue": {
          "id": "a-uitzicht",
          "kind": "Waarneming",
          "text": "Een raam geeft beperkt zicht; een reconstructie toont niet alles."
        }
      }
    ]
  },
  "a-keuze-1": {
    "id": "a-keuze-1",
    "role": 0,
    "image": "../test-v50/beelden/school-raam.webp",
    "title": "Twee manieren om te kijken",
    "body": "Het meisje wil weten wat er buiten gebeurt. Kies eerst een plek vanwaar je iets kunt onderzoeken.",
    "hotspots": [
      {
        "option": 1,
        "x": 41,
        "y": 37,
        "label": "Raam",
        "icon": "search"
      }
    ],
    "options": [
      {
        "label": "Luister bij de donkere trap",
        "to": "a-1-1-onderzoek"
      },
      {
        "label": "Kijk vanuit het raam",
        "to": "a-1-2-onderzoek"
      }
    ]
  },
  "a-verbind-1": {
    "id": "a-verbind-1",
    "role": 0,
    "image": "../test-v50/beelden/schoolwoning.webp",
    "title": "Wat je van buiten niet ziet",
    "body": "De schoolwoning en de straat bieden verschillende gezichtspunten. Je gaat terug naar het meisje.",
    "options": [
      {
        "label": "Onderzoek het huis",
        "to": "a-keuze-2"
      }
    ]
  },
  "a-2-1-onderzoek": {
    "id": "a-2-1-onderzoek",
    "role": 0,
    "image": "../test-v50/beelden/school-kelder.webp",
    "title": "Vlak bij elkaar",
    "body": "De schilder heeft het gezin dicht bij elkaar afgebeeld. De precieze opstelling is niet bekend.",
    "options": [
      {
        "label": "Vergelijk met het huis",
        "to": "a-2-1-ontdekking"
      }
    ]
  },
  "a-2-1-ontdekking": {
    "id": "a-2-1-ontdekking",
    "role": 0,
    "image": "../test-v50/beelden/school-trap.webp",
    "title": "Onder en boven",
    "body": "Een kelder beperkt het zicht op buiten. Het verslag en de schildering vertellen verschillende dingen.",
    "options": [
      {
        "label": "Ga terug naar het meisje",
        "to": "a-verbind-2"
      }
    ]
  },
  "a-2-2-onderzoek": {
    "id": "a-2-2-onderzoek",
    "role": 0,
    "image": "../test-v50/beelden/school-trap.webp",
    "title": "De geschilderde trap",
    "body": "De exacte trap, deur en inrichting van het huis zijn niet bewezen.",
    "options": [
      {
        "label": "Bekijk de buitenkant",
        "to": "a-2-2-ontdekking"
      }
    ]
  },
  "a-2-2-ontdekking": {
    "id": "a-2-2-ontdekking",
    "role": 0,
    "image": "../test-v50/beelden/schoolwoning.webp",
    "title": "Gevel is geen plattegrond",
    "body": "Een foto van de schoolwoning zegt niet hoe alle binnenruimtes er in 1944 uitzagen.",
    "options": [
      {
        "label": "Ga terug naar het meisje",
        "to": "a-verbind-2"
      }
    ]
  },
  "a-keuze-2": {
    "id": "a-keuze-2",
    "role": 0,
    "image": "../test-v50/beelden/school-kelder.webp",
    "title": "Beneden bij de familie",
    "body": "Je onderzoekt waarom de kelder een andere plek is dan de straat. Wat helpt je het verschil begrijpen?",
    "options": [
      {
        "label": "Bekijk waar mensen bij elkaar zitten",
        "to": "a-2-1-onderzoek"
      },
      {
        "label": "Onderzoek of de trap echt zo was",
        "to": "a-2-2-onderzoek"
      }
    ]
  },
  "a-verbind-2": {
    "id": "a-verbind-2",
    "role": 0,
    "image": "../test-v50/beelden/portret-meisje.webp",
    "title": "‘We weten maar een stukje’",
    "body": "‘Vanuit dit huis zie je niet het hele dorp. Wat er later gebeurde, lees je in het verslag.’",
    "dialogue": true,
    "options": [
      {
        "label": "Volg het verhaal verder",
        "to": "a-keuze-3"
      }
    ]
  },
  "a-3-1-onderzoek": {
    "id": "a-3-1-onderzoek",
    "role": 0,
    "image": "../test-v44/schoolwoning-avond.webp",
    "title": "Het wordt donker",
    "body": "De schoolwoning is hier bij avond verbeeld. De tijdsprong brengt je naar de nacht na de bevrijding.",
    "context": "Tijdsprong · nacht",
    "options": [
      {
        "label": "Kijk naar beneden",
        "to": "a-3-1-ontdekking"
      }
    ]
  },
  "a-3-1-ontdekking": {
    "id": "a-3-1-ontdekking",
    "role": 0,
    "image": "../test-v36/a-nacht.webp",
    "title": "Opnieuw in de kelder",
    "body": "Het gezin van meester Warnier bracht de nacht opnieuw in de kelder door.",
    "options": [
      {
        "label": "Noteer het brongegeven",
        "to": "a-verbind-3",
        "clue": {
          "id": "a-nacht",
          "kind": "Brongegeven",
          "text": "Het gezin Warnier bracht die nacht opnieuw in de kelder door."
        }
      }
    ]
  },
  "a-3-2-onderzoek": {
    "id": "a-3-2-onderzoek",
    "role": 0,
    "image": "../test-v50/beelden/school-kelder.webp",
    "title": "Een vraag zonder antwoord",
    "body": "Het verslag vermeldt de nacht in de kelder, maar verklaart de precieze reden niet.",
    "options": [
      {
        "label": "Bekijk wat ontbreekt",
        "to": "a-3-2-ontdekking"
      }
    ]
  },
  "a-3-2-ontdekking": {
    "id": "a-3-2-ontdekking",
    "role": 0,
    "image": "../test-v44/schoolwoning-avond.webp",
    "title": "Geen reden verzinnen",
    "body": "Een donker geschilderd huis bewijst geen angst. Wel staat in het verslag dat het gezin opnieuw beneden bleef.",
    "options": [
      {
        "label": "Noteer wat zeker is",
        "to": "a-verbind-3",
        "clue": {
          "id": "a-nacht-onzeker",
          "kind": "Brongegeven",
          "text": "Het gezin bleef opnieuw in de kelder; de precieze reden is niet zeker."
        }
      }
    ]
  },
  "a-keuze-3": {
    "id": "a-keuze-3",
    "role": 0,
    "image": "../test-v50/beelden/portret-meisje-reactie.webp",
    "title": "Later op dezelfde dag",
    "body": "De gebeurtenissen veranderen. Toch vertelt het verslag iets opvallends over de nacht. Hoe wil je dat onderzoeken?",
    "options": [
      {
        "label": "Volg het gezin naar de nacht",
        "to": "a-3-1-onderzoek"
      },
      {
        "label": "Onderzoek waarom het gezin beneden bleef",
        "to": "a-3-2-onderzoek"
      }
    ]
  },
  "a-verbind-3": {
    "id": "a-verbind-3",
    "role": 0,
    "image": "../test-v44/schoolwoning-avond.webp",
    "title": "Na de bevrijding",
    "body": "Je hebt een brongegeven over het gezin. Vergelijk dat met het gezichtspunt van iemand die niet bij hen woonde.",
    "context": "Tijdsprong · verbeelde ontmoeting",
    "options": [
      {
        "label": "Ontmoet James",
        "to": "a-keuze-4"
      }
    ]
  },
  "a-4-1-onderzoek": {
    "id": "a-4-1-onderzoek",
    "role": 2,
    "image": "../test-v50/beelden/james-tafel.webp",
    "title": "‘Niet vanuit jullie huis’",
    "body": "‘Ik kan niet weten wat er bij jou thuis gebeurde.’ Dit gesprek is verzonnen, maar laat een verschil in perspectief zien.",
    "dialogue": true,
    "options": [
      {
        "label": "Bekijk de blik van buiten",
        "to": "a-4-1-ontdekking"
      }
    ]
  },
  "a-4-1-ontdekking": {
    "id": "a-4-1-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/schoolwoning.webp",
    "title": "Buiten het huis",
    "body": "Dezelfde woning kan door een bewoner heel anders worden ervaren dan door een bezoeker.",
    "options": [
      {
        "label": "Ga met James verder",
        "to": "a-verbind-4"
      }
    ]
  },
  "a-4-2-onderzoek": {
    "id": "a-4-2-onderzoek",
    "role": 2,
    "image": "../test-v50/beelden/portret-james.webp",
    "title": "‘Vraag het ook thuis’",
    "body": "‘Vraag de mensen zelf wat zij hebben meegemaakt.’ Zo’n vraag is nuttig, ook al is James een bedacht personage.",
    "dialogue": true,
    "options": [
      {
        "label": "Bekijk het dorp",
        "to": "a-4-2-ontdekking"
      }
    ]
  },
  "a-4-2-ontdekking": {
    "id": "a-4-2-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/dorpshart.webp",
    "title": "Niet één verhaal",
    "body": "Een dorpsplein toont een moment. Alle huizen hebben hun eigen geschiedenis.",
    "options": [
      {
        "label": "Ga met James verder",
        "to": "a-verbind-4"
      }
    ]
  },
  "a-keuze-4": {
    "id": "a-keuze-4",
    "role": 2,
    "image": "../test-v50/beelden/portret-james.webp",
    "title": "Een ander gezichtspunt",
    "body": "{handoff} Je ontmoet James, een samengesteld Amerikaans personage. Welke vraag stel je hem in dit verbeelde gesprek?",
    "options": [
      {
        "label": "Kun jij alles zien wat wij zien?",
        "to": "a-4-1-onderzoek"
      },
      {
        "label": "Wat weten wij nog niet van elkaar?",
        "to": "a-4-2-onderzoek"
      }
    ]
  },
  "a-verbind-4": {
    "id": "a-verbind-4",
    "role": 2,
    "image": "../test-v50/beelden/meester-ontmoeting.webp",
    "title": "Twee verschillende blikken",
    "body": "De meester en de Amerikanen hadden contact, maar de precieze afgebeelde ontmoeting is verbeeld.",
    "options": [
      {
        "label": "Trek een voorlopige conclusie",
        "to": "a-keuze-5"
      }
    ]
  },
  "a-5-1-onderzoek": {
    "id": "a-5-1-onderzoek",
    "role": 2,
    "image": "../test-v50/beelden/school-raam.webp",
    "title": "Onvolledig zicht",
    "body": "Een gezin kan maar een deel van de gebeurtenissen waarnemen.",
    "options": [
      {
        "label": "Vergelijk met de nacht",
        "to": "a-5-1-ontdekking"
      }
    ]
  },
  "a-5-1-ontdekking": {
    "id": "a-5-1-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/school-kelder.webp",
    "title": "Ook daarna onzekerheid",
    "body": "Het opnieuw schuilen laat zien dat het verhaal van die dag niet ophoudt bij het eerste contact.",
    "options": [
      {
        "label": "Bewaar mijn conclusie",
        "to": "a-verbind-5",
        "clue": {
          "id": "a-beleving",
          "kind": "Interpretatie",
          "text": "Bevrijding en ervaren veiligheid zijn niet automatisch hetzelfde."
        }
      }
    ]
  },
  "a-5-2-onderzoek": {
    "id": "a-5-2-onderzoek",
    "role": 2,
    "image": "../test-v44/schoolwoning-avond.webp",
    "title": "Het verbeelde huis",
    "body": "Het geschilderde licht is geen bewijs voor hoe iemand zich voelde.",
    "options": [
      {
        "label": "Vergelijk met het verslag",
        "to": "a-5-2-ontdekking"
      }
    ]
  },
  "a-5-2-ontdekking": {
    "id": "a-5-2-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/school-kelder.webp",
    "title": "Een feit, geen gedachte",
    "body": "Het verslag noemt de kelder; het precieze gevoel van een gezinslid kennen we niet.",
    "options": [
      {
        "label": "Bewaar mijn conclusie",
        "to": "a-verbind-5",
        "clue": {
          "id": "a-bron",
          "kind": "Bronkritiek",
          "text": "Het verslag noemt de keldernacht; gevoelens zijn niet bewezen."
        }
      }
    ]
  },
  "a-keuze-5": {
    "id": "a-keuze-5",
    "role": 2,
    "image": "../test-v50/beelden/school-eerste-contact.webp",
    "title": "Wat neem je mee?",
    "body": "Je legt je waarnemingen naast het verslag. Welke verklaring helpt de klas de bevrijding beter te begrijpen?",
    "options": [
      {
        "label": "Bevrijd zijn is niet hetzelfde als alles weten",
        "to": "a-5-1-onderzoek"
      },
      {
        "label": "Een bron en een schildering zeggen iets anders",
        "to": "a-5-2-onderzoek"
      }
    ]
  },
  "a-verbind-5": {
    "id": "a-verbind-5",
    "role": 2,
    "image": "../test-v50/beelden/schoolwoning.webp",
    "title": "Het verhaal van dit huis",
    "body": "Je hebt drie aanwijzingen over schuilen, waarnemen en onzekerheid. Andere leerlingen weten wat er elders gebeurde.",
    "options": [
      {
        "label": "Ga terug naar de straat",
        "to": "a-slot"
      }
    ]
  },
  "a-slot": {
    "id": "a-slot",
    "role": 2,
    "image": "../test-v50/beelden/dorpshart.webp",
    "title": "Eén deel van de dag",
    "body": "Het dorp vertelt meer verhalen dan die van de schoolwoning. Neem jouw deel mee; vul de rest niet zelf in.",
    "options": [
      {
        "label": "Neem afscheid",
        "to": "a-afscheid"
      }
    ]
  },
  "a-afscheid": {
    "id": "a-afscheid",
    "role": 2,
    "image": "../test-v50/beelden/portret-james.webp",
    "title": "‘Ask the others’",
    "body": "‘Vraag de anderen wat zij over het café en het contact met inwoners ontdekten.’",
    "dialogue": true,
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ]
  },
  "b-intro": {
    "id": "b-intro",
    "role": 1,
    "image": "../test-v50/beelden/cafe-ingang.webp",
    "title": "De deur van het café",
    "body": "Na het vertrek ontdekt de caféfamilie een zaal die niet meer hetzelfde is. Een cafébewoonster vraagt of je wilt helpen kijken.",
    "options": [
      {
        "label": "Loop naar binnen",
        "to": "b-welcome"
      }
    ]
  },
  "b-welcome": {
    "id": "b-welcome",
    "role": 1,
    "image": "../test-v50/beelden/portret-cafebewoonster.webp",
    "title": "‘Wat is hier achtergebleven?’",
    "body": "‘Van vroeger ken je een café met stoelen en tafels. Nu liggen er andere spullen. Help je me uitzoeken wat ze betekenen?’",
    "dialogue": true,
    "options": [
      {
        "label": "Onderzoek de zaal",
        "to": "b-keuze-1"
      }
    ]
  },
  "b-1-1-onderzoek": {
    "id": "b-1-1-onderzoek",
    "role": 1,
    "image": "../test-v36/b-schaar.webp",
    "title": "Meer dan een schaar",
    "body": "Een schaar is niet bijzonder in een huishouden. Op zichzelf bewijst hij geen bijzondere functie.",
    "options": [
      {
        "label": "Vergelijk met het verband",
        "to": "b-1-1-ontdekking"
      }
    ]
  },
  "b-1-1-ontdekking": {
    "id": "b-1-1-ontdekking",
    "role": 1,
    "image": "../test-v50/beelden/cafe-opruimen.webp",
    "title": "Voorwerpen samen",
    "body": "Scharen én verband worden genoemd in het verslag over wat na het vertrek achterbleef.",
    "options": [
      {
        "label": "Noteer het spoor",
        "to": "b-verbind-1",
        "clue": {
          "id": "b-schaar",
          "kind": "Brongegeven",
          "text": "De caféfamilie trof na het vertrek onder meer scharen en verband aan."
        }
      }
    ]
  },
  "b-1-2-onderzoek": {
    "id": "b-1-2-onderzoek",
    "role": 1,
    "image": "../test-v36/b-verband.webp",
    "title": "Rollen verband",
    "body": "Verband past bij zorg, maar de afbeelding alleen toont geen bewezen inventaris.",
    "options": [
      {
        "label": "Vergelijk met de bron",
        "to": "b-1-2-ontdekking"
      }
    ]
  },
  "b-1-2-ontdekking": {
    "id": "b-1-2-ontdekking",
    "role": 1,
    "image": "../test-v50/beelden/cafe-opruimen.webp",
    "title": "Een achtergebleven spoor",
    "body": "Het verslag noemt ook verband en scharen in de vrijgekomen zaal.",
    "options": [
      {
        "label": "Noteer het spoor",
        "to": "b-verbind-1",
        "clue": {
          "id": "b-verband",
          "kind": "Brongegeven",
          "text": "Verband en scharen werden aangetroffen; het verslag helpt ze duiden."
        }
      }
    ]
  },
  "b-keuze-1": {
    "id": "b-keuze-1",
    "role": 1,
    "image": "../test-v50/beelden/cafe-zorg-detail.webp",
    "title": "Een tafel vol sporen",
    "body": "Je bekijkt voorwerpen in een verbeelde scène. De bron vermeldt scharen en verband. Wat onderzoek je?",
    "options": [
      {
        "label": "Begin bij de schaar",
        "to": "b-1-1-onderzoek"
      },
      {
        "label": "Begin bij het verband",
        "to": "b-1-2-onderzoek"
      }
    ]
  },
  "b-verbind-1": {
    "id": "b-verbind-1",
    "role": 1,
    "image": "../test-v50/beelden/cafe-opruimen.webp",
    "title": "Van sporen naar vragen",
    "body": "Je hebt geleerd dat spullen pas betekenis krijgen door hun samenhang en een bron.",
    "options": [
      {
        "label": "Onderzoek het herstel",
        "to": "b-keuze-2"
      }
    ]
  },
  "b-2-1-onderzoek": {
    "id": "b-2-1-onderzoek",
    "role": 1,
    "image": "../test-v50/beelden/cafe-ruimte-herstel.webp",
    "title": "Een bruikbare vloer",
    "body": "Op de verbouwing is geen exacte plattegrond gebaseerd. De schilder toont hoe ruimte opnieuw bruikbaar kan worden.",
    "options": [
      {
        "label": "Zoek een plaats voor de tafel",
        "to": "b-2-1-ontdekking"
      }
    ]
  },
  "b-2-1-ontdekking": {
    "id": "b-2-1-ontdekking",
    "role": 1,
    "image": "../test-v36/b-kopje.webp",
    "title": "Vergelijk met het gewone café",
    "body": "Een tafel geeft bezoekers een plek voor een gesprek. Het herstel gaat ook over mensen kunnen ontvangen.",
    "options": [
      {
        "label": "Ga naar de bewoonster",
        "to": "b-verbind-2"
      }
    ]
  },
  "b-2-2-onderzoek": {
    "id": "b-2-2-onderzoek",
    "role": 1,
    "image": "../test-v36/d-kast.webp",
    "title": "Bij elkaar leggen",
    "body": "Stel je voor dat iemand de gewone spullen scheidt van de achtergebleven materialen. De handeling is verbeeld.",
    "options": [
      {
        "label": "Bekijk de kast",
        "to": "b-2-2-ontdekking"
      }
    ]
  },
  "b-2-2-ontdekking": {
    "id": "b-2-2-ontdekking",
    "role": 1,
    "image": "../test-v50/beelden/cafe-ruimte-herstel.webp",
    "title": "Gewone spullen terug",
    "body": "Meubels en servies helpen een gebruiksruimte herstellen. De precieze inventaris van 1944 kennen we niet.",
    "options": [
      {
        "label": "Ga naar de bewoonster",
        "to": "b-verbind-2"
      }
    ]
  },
  "b-keuze-2": {
    "id": "b-keuze-2",
    "role": 1,
    "image": "../test-v50/beelden/cafe-opruimen.webp",
    "title": "Wat moet er eerst gebeuren?",
    "body": "De zaal kan niet zomaar weer als ontmoetingsplek dienen. Kies welk herstel je onderzoekt.",
    "options": [
      {
        "label": "Maak plaats voor de tafels",
        "to": "b-2-1-onderzoek"
      },
      {
        "label": "Sorteer wat nog bruikbaar is",
        "to": "b-2-2-onderzoek"
      }
    ]
  },
  "b-verbind-2": {
    "id": "b-verbind-2",
    "role": 1,
    "image": "../test-v50/beelden/portret-cafebewoonster.webp",
    "title": "‘We willen de zaal terug’",
    "body": "‘Kijk ook naar waarvoor een café bedoeld is. Het gaat niet alleen om wat er ligt.’",
    "dialogue": true,
    "options": [
      {
        "label": "Onderzoek de functie",
        "to": "b-keuze-3"
      }
    ]
  },
  "b-3-1-onderzoek": {
    "id": "b-3-1-onderzoek",
    "role": 1,
    "image": "../test-v50/beelden/cafe-gewoon.webp",
    "title": "Een plek voor een gesprek",
    "body": "Een café is niet alleen een ruimte voor consumpties, maar ook een plek waar buren elkaar treffen.",
    "options": [
      {
        "label": "Bekijk de deur",
        "to": "b-3-1-ontdekking"
      }
    ]
  },
  "b-3-1-ontdekking": {
    "id": "b-3-1-ontdekking",
    "role": 1,
    "image": "../test-v50/beelden/cafe-ingang.webp",
    "title": "Naar buiten en naar binnen",
    "body": "Een open deur kan in een schildering het hervatten van het gewone gebruik verbeelden.",
    "options": [
      {
        "label": "Bewaar mijn inzicht",
        "to": "b-verbind-3",
        "clue": {
          "id": "b-ontmoeten",
          "kind": "Interpretatie",
          "text": "Herstel van het café betekent ook ruimte voor ontmoeting terugkrijgen."
        }
      }
    ]
  },
  "b-3-2-onderzoek": {
    "id": "b-3-2-onderzoek",
    "role": 1,
    "image": "../test-v50/beelden/cafe-ruimte-herstel.webp",
    "title": "De opstelling van de zaal",
    "body": "De precieze volgorde van opruimen en de plaats van elk meubel zijn niet aangetoond.",
    "options": [
      {
        "label": "Vergelijk het gewone café",
        "to": "b-3-2-ontdekking"
      }
    ]
  },
  "b-3-2-ontdekking": {
    "id": "b-3-2-ontdekking",
    "role": 1,
    "image": "../test-v50/beelden/cafe-gewoon.webp",
    "title": "De functie blijft herkenbaar",
    "body": "De geschiedenis van het gebouw is bekend, maar de schildering vult de details in.",
    "options": [
      {
        "label": "Bewaar mijn inzicht",
        "to": "b-verbind-3",
        "clue": {
          "id": "b-inventaris",
          "kind": "Bronkritiek",
          "text": "De precieze opruimhandelingen en café-inventaris zijn niet bewezen."
        }
      }
    ]
  },
  "b-keuze-3": {
    "id": "b-keuze-3",
    "role": 1,
    "image": "../test-v50/beelden/cafe-deur.webp",
    "title": "Herstellen is niet alleen opruimen",
    "body": "De zaal krijgt zijn vroegere functie terug. Welke betekenis wil je onderzoeken?",
    "options": [
      {
        "label": "Wat kan er met bezoekers veranderen?",
        "to": "b-3-1-onderzoek"
      },
      {
        "label": "Welke details weten we niet?",
        "to": "b-3-2-onderzoek"
      }
    ]
  },
  "b-verbind-3": {
    "id": "b-verbind-3",
    "role": 1,
    "image": "../test-v50/beelden/cafe-ingang.webp",
    "title": "Een stap naar buiten",
    "body": "Het opruimen is niet het hele verhaal van het dorp. Je ontmoet een denkbeeldige Amerikaanse bezoeker.",
    "context": "Verbeelde ontmoeting",
    "options": [
      {
        "label": "Praat met James",
        "to": "b-keuze-4"
      }
    ]
  },
  "b-4-1-onderzoek": {
    "id": "b-4-1-onderzoek",
    "role": 2,
    "image": "../test-v50/beelden/portret-james.webp",
    "title": "‘Niet het hele verleden’",
    "body": "‘Je kunt iets zien dat veranderd is, maar je hebt het verhaal van de mensen nodig.’ James is een bedacht personage.",
    "dialogue": true,
    "options": [
      {
        "label": "Ga naar de deur",
        "to": "b-4-1-ontdekking"
      }
    ]
  },
  "b-4-1-ontdekking": {
    "id": "b-4-1-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/cafe-deur.webp",
    "title": "Een door bewoners verteld verhaal",
    "body": "Het eerdere gebruik van de zaal kan niet uit de deur alleen worden afgelezen.",
    "options": [
      {
        "label": "Ga mee naar de straat",
        "to": "b-verbind-4"
      }
    ]
  },
  "b-4-2-onderzoek": {
    "id": "b-4-2-onderzoek",
    "role": 2,
    "image": "../test-v50/beelden/james-tafel.webp",
    "title": "‘Een plek om elkaar te spreken’",
    "body": "In dit denkbeeldige gesprek vergelijkt James een ontmoetingsplek met een gebouw dat alleen een andere functie heeft.",
    "dialogue": true,
    "options": [
      {
        "label": "Bekijk het plein",
        "to": "b-4-2-ontdekking"
      }
    ]
  },
  "b-4-2-ontdekking": {
    "id": "b-4-2-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/dorpshart.webp",
    "title": "Het dorp als ontmoetingsplek",
    "body": "Ook buiten het café komen mensen elkaar tegen. De afgebeelde personen zijn niet geïdentificeerd.",
    "options": [
      {
        "label": "Ga terug naar het café",
        "to": "b-verbind-4"
      }
    ]
  },
  "b-keuze-4": {
    "id": "b-keuze-4",
    "role": 2,
    "image": "../test-v50/beelden/portret-james.webp",
    "title": "Een bezoeker op straat",
    "body": "{handoff} In een verbeelde ontmoeting buiten het café kijkt James mee naar het dorpsleven. Wat vraag je hem?",
    "options": [
      {
        "label": "Wat kun je aan een lege zaal aflezen?",
        "to": "b-4-1-onderzoek"
      },
      {
        "label": "Waarom zijn gewone plekken belangrijk?",
        "to": "b-4-2-onderzoek"
      }
    ]
  },
  "b-verbind-4": {
    "id": "b-verbind-4",
    "role": 2,
    "image": "../test-v50/beelden/cafe-deur.webp",
    "title": "Terug bij de deur",
    "body": "De bewoners kennen het verhaal van hun café. Een andere bezoeker heeft andere informatie.",
    "options": [
      {
        "label": "Kies jouw bewijskaart",
        "to": "b-keuze-5"
      }
    ]
  },
  "b-5-1-onderzoek": {
    "id": "b-5-1-onderzoek",
    "role": 2,
    "image": "../test-v50/beelden/cafe-zorg-detail.webp",
    "title": "Van voorwerp naar vraag",
    "body": "Een bron helpt verklaren waarom onverwachte spullen in een café kunnen achterblijven.",
    "options": [
      {
        "label": "Kijk naar de herstelde zaal",
        "to": "b-5-1-ontdekking"
      }
    ]
  },
  "b-5-1-ontdekking": {
    "id": "b-5-1-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/cafe-ruimte-herstel.webp",
    "title": "Van vraag naar herstel",
    "body": "Je weet wat er na het vertrek gevonden werd, maar vraag iemand anders waarvoor de ruimte eerder werd gebruikt.",
    "options": [
      {
        "label": "Bewaar de vraag",
        "to": "b-verbind-5",
        "clue": {
          "id": "b-sporen",
          "kind": "Onderzoeksvraag",
          "text": "Wat verklaart de combinatie van scharen en verband in het café?"
        }
      }
    ]
  },
  "b-5-2-onderzoek": {
    "id": "b-5-2-onderzoek",
    "role": 2,
    "image": "../test-v36/b-kopje.webp",
    "title": "De gewone functie",
    "body": "Een stoel, tafel en kopje horen bij het dagelijks leven.",
    "options": [
      {
        "label": "Kijk naar het verschil",
        "to": "b-5-2-ontdekking"
      }
    ]
  },
  "b-5-2-ontdekking": {
    "id": "b-5-2-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/cafe-ruimte-herstel.webp",
    "title": "Weer ruimte maken",
    "body": "Herstel vraagt om meer dan alleen een bevrijding op straat. Het dagelijks leven moet weer vorm krijgen.",
    "options": [
      {
        "label": "Bewaar mijn conclusie",
        "to": "b-verbind-5",
        "clue": {
          "id": "b-herstel",
          "kind": "Interpretatie",
          "text": "Het dagelijks gebruik van een gebouw herstellen is een eigen deel van bevrijding."
        }
      }
    ]
  },
  "b-keuze-5": {
    "id": "b-keuze-5",
    "role": 2,
    "image": "../test-v50/beelden/cafe-opruimen.webp",
    "title": "Maak jouw bewijskaart",
    "body": "Kies het verband dat je wilt leggen tussen de sporen en het herstel.",
    "options": [
      {
        "label": "Sporen vertellen iets over vroeger",
        "to": "b-5-1-onderzoek"
      },
      {
        "label": "Gewone voorwerpen vertellen iets over verandering",
        "to": "b-5-2-onderzoek"
      }
    ]
  },
  "b-verbind-5": {
    "id": "b-verbind-5",
    "role": 2,
    "image": "../test-v50/beelden/cafe-ruimte-herstel.webp",
    "title": "Herstel in beeld",
    "body": "Je hebt drie aanwijzingen over de tijd ná het vertrek. Je klasgenoten kunnen de eerdere situatie verklaren.",
    "options": [
      {
        "label": "Neem je logboek mee",
        "to": "b-slot"
      }
    ]
  },
  "b-slot": {
    "id": "b-slot",
    "role": 2,
    "image": "../test-v50/beelden/dorpshart.webp",
    "title": "De geschiedenis van een gebouw",
    "body": "Deze geschiedenis helpt je straks uitleggen wat er na de bevrijding nog moest veranderen.",
    "options": [
      {
        "label": "Neem afscheid",
        "to": "b-afscheid"
      }
    ]
  },
  "b-afscheid": {
    "id": "b-afscheid",
    "role": 2,
    "image": "../test-v50/beelden/portret-james.webp",
    "title": "‘Part of the story’",
    "body": "‘Vertel de anderen over jouw sporen. Vraag ook waarom die daar achterbleven.’",
    "dialogue": true,
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ]
  },
  "c-intro": {
    "id": "c-intro",
    "role": 2,
    "image": "../test-v50/beelden/dorpsrand.webp",
    "title": "Aan de rand van Mesch",
    "body": "Je kijkt naar een verbeelde ontmoeting tussen inwoners en Amerikaanse bevrijders. Je gaat achterhalen hoe mensen contact met elkaar maakten.",
    "options": [
      {
        "label": "Volg het verhaal tot bij de school",
        "to": "c-welcome"
      }
    ]
  },
  "c-welcome": {
    "id": "c-welcome",
    "role": 2,
    "image": "../test-v50/beelden/portret-james.webp",
    "title": "‘Hello! I’m James’",
    "body": "James is een samengesteld Amerikaans personage, geen geïdentificeerde soldaat. ‘Can you help me understand?’",
    "dialogue": true,
    "options": [
      {
        "label": "Onderzoek het contact",
        "to": "c-keuze-1"
      }
    ]
  },
  "c-1-1-onderzoek": {
    "id": "c-1-1-onderzoek",
    "role": 2,
    "image": "../test-v50/beelden/portret-james.webp",
    "title": "‘School? Teacher?’",
    "body": "Je probeert eenvoudige woorden. De dialoog is bedacht; woorden kunnen een manier zijn om contact te leggen.",
    "dialogue": true,
    "options": [
      {
        "label": "Bekijk de schoolwoning",
        "to": "c-1-1-ontdekking"
      }
    ]
  },
  "c-1-1-ontdekking": {
    "id": "c-1-1-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/schoolwoning.webp",
    "title": "Een herkenbare bestemming",
    "body": "Een herkenbaar gebouw kan helpen om een gesprek over het dorp te voeren.",
    "options": [
      {
        "label": "Noteer hoe contact mogelijk is",
        "to": "c-verbind-1",
        "clue": {
          "id": "c-woorden",
          "kind": "Interpretatie",
          "text": "Eenvoudige woorden kunnen taalverschillen overbruggen; het gesprek is verbeeld."
        }
      }
    ]
  },
  "c-1-2-onderzoek": {
    "id": "c-1-2-onderzoek",
    "role": 2,
    "image": "../test-v36/c-briefdicht.webp",
    "title": "Een plaats op papier",
    "body": "Stel je voor dat iemand met papier iets duidelijk maakt. De specifieke handeling is niet vastgelegd.",
    "options": [
      {
        "label": "Vergelijk met een ontmoeting",
        "to": "c-1-2-ontdekking"
      }
    ]
  },
  "c-1-2-ontdekking": {
    "id": "c-1-2-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/meester-ontmoeting.webp",
    "title": "Niet alles is taal",
    "body": "Ook tekeningen of gebaren kunnen iets overbrengen. De precieze kennismaking is verbeeld.",
    "options": [
      {
        "label": "Noteer hoe contact mogelijk is",
        "to": "c-verbind-1",
        "clue": {
          "id": "c-gebaar",
          "kind": "Interpretatie",
          "text": "Een tekening of gebaar kan helpen; de exacte kennismaking is niet bewezen."
        }
      }
    ]
  },
  "c-keuze-1": {
    "id": "c-keuze-1",
    "role": 2,
    "image": "../test-v50/beelden/meester-ontmoeting.webp",
    "title": "Elkaar leren begrijpen",
    "body": "Je onderzoekt het eerste contact, zonder te doen alsof de precieze gebaren of woorden zijn vastgelegd.",
    "options": [
      {
        "label": "Probeer een paar woorden",
        "to": "c-1-1-onderzoek"
      },
      {
        "label": "Gebruik papier en een tekening",
        "to": "c-1-2-onderzoek"
      }
    ]
  },
  "c-verbind-1": {
    "id": "c-verbind-1",
    "role": 2,
    "image": "../test-v50/beelden/school-eerste-contact.webp",
    "title": "Bij de school",
    "body": "De verbeelde kennismaking is niet hetzelfde als een letterlijk verslag. Ga nu op zoek naar een concreet brongegeven.",
    "options": [
      {
        "label": "Onderzoek de uitwisseling",
        "to": "c-keuze-2"
      }
    ]
  },
  "c-2-1-onderzoek": {
    "id": "c-2-1-onderzoek",
    "role": 2,
    "image": "../test-v35/brief.webp",
    "title": "Het potje inkt",
    "body": "Inkt maakt schrijven mogelijk. De bron noemt een Amerikaan die bij de meester inkt kreeg.",
    "options": [
      {
        "label": "Zoek wat er tegenover stond",
        "to": "c-2-1-ontdekking"
      }
    ]
  },
  "c-2-1-ontdekking": {
    "id": "c-2-1-ontdekking",
    "role": 2,
    "image": "../test-v36/c-briefdicht.webp",
    "title": "Een uitwisseling",
    "body": "De Amerikaan ruilde sigaretten voor inkt. Dat is een concreet beschreven contact.",
    "options": [
      {
        "label": "Ga verder",
        "to": "c-verbind-2"
      }
    ]
  },
  "c-2-2-onderzoek": {
    "id": "c-2-2-onderzoek",
    "role": 2,
    "image": "../test-v35/brief.webp",
    "title": "Een ruil in plaats van geld",
    "body": "Het verslag noemt sigaretten als ruilmiddel. We weten niet wat de Amerikaan later opschreef.",
    "options": [
      {
        "label": "Bekijk de andere kant",
        "to": "c-2-2-ontdekking"
      }
    ]
  },
  "c-2-2-ontdekking": {
    "id": "c-2-2-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/meester-ontmoeting.webp",
    "title": "Een alledaags contact",
    "body": "De ruil van sigaretten voor inkt is beschreven. De ontmoeting op deze plaat is gereconstrueerd.",
    "options": [
      {
        "label": "Ga verder",
        "to": "c-verbind-2"
      }
    ]
  },
  "c-keuze-2": {
    "id": "c-keuze-2",
    "role": 2,
    "image": "../test-v50/beelden/james-tafel.webp",
    "title": "Een ongewoon ruilmiddel",
    "body": "In het verslag is een uitwisseling met de meester beschreven. Welke kant van deze ruil wil je onderzoeken?",
    "options": [
      {
        "label": "Kijk naar wat de meester kon geven",
        "to": "c-2-1-onderzoek"
      },
      {
        "label": "Onderzoek wat de Amerikaan mee had",
        "to": "c-2-2-onderzoek"
      }
    ]
  },
  "c-verbind-2": {
    "id": "c-verbind-2",
    "role": 2,
    "image": "../test-v50/beelden/portret-james.webp",
    "title": "‘Something to share’",
    "body": "Een voorwerp kan helpen een historische ontmoeting te begrijpen, ook als het gesprek niet is vastgelegd.",
    "dialogue": true,
    "options": [
      {
        "label": "Kies je bronnotitie",
        "to": "c-keuze-3"
      }
    ]
  },
  "c-3-1-onderzoek": {
    "id": "c-3-1-onderzoek",
    "role": 2,
    "image": "../test-v35/brief.webp",
    "title": "Inkt is concreet",
    "body": "De ruil laat zien dat contact tussen een inwoner en een Amerikaan niet alleen militair was.",
    "options": [
      {
        "label": "Maak de bronnotitie",
        "to": "c-3-1-ontdekking"
      }
    ]
  },
  "c-3-1-ontdekking": {
    "id": "c-3-1-ontdekking",
    "role": 2,
    "image": "../test-v50/beelden/meester-ontmoeting.webp",
    "title": "Wat werd er geruild?",
    "body": "Een Amerikaan ruilde sigaretten tegen inkt bij de meester. De naam James is niet bewezen.",
    "options": [
      {
        "label": "Bewaar de ruil",
        "to": "c-verbind-3",
        "clue": {
          "id": "c-ruil",
          "kind": "Brongegeven",
          "text": "Een Amerikaan ruilde sigaretten voor inkt bij de meester."
        }
      }
    ]
  },
  "c-3-2-onderzoek": {
    "id": "c-3-2-onderzoek",
    "role": 2,
    "image": "../test-v50/beelden/portret-james.webp",
    "title": "Niet ieder gezicht is bekend",
    "body": "James is een bedacht personage. De Amerikaan uit het verslag is niet met dit portret geïdentificeerd.",
    "options": [
      {
        "label": "Vergelijk met de bron",
        "to": "c-3-2-ontdekking"
      }
    ]
  },
  "c-3-2-ontdekking": {
    "id": "c-3-2-ontdekking",
    "role": 2,
    "image": "../test-v35/brief.webp",
    "title": "Het feit blijft staan",
    "body": "Ook zonder een bewezen identiteit blijft de beschreven ruil van sigaretten voor inkt een brongegeven.",
    "options": [
      {
        "label": "Bewaar de beperking",
        "to": "c-verbind-3",
        "clue": {
          "id": "c-identiteit",
          "kind": "Brongegeven",
          "text": "De inktruil is beschreven; James is niet als de ruilende Amerikaan bewezen."
        }
      }
    ]
  },
  "c-keuze-3": {
    "id": "c-keuze-3",
    "role": 2,
    "image": "../test-v50/beelden/james-tafel.webp",
    "title": "Wat bewijst de ruil?",
    "body": "Kies welke informatie je uit dit beschreven contact wilt bewaren.",
    "options": [
      {
        "label": "Noteer de voorwerpen in het verslag",
        "to": "c-3-1-onderzoek"
      },
      {
        "label": "Onderzoek of de Amerikaan een naam had",
        "to": "c-3-2-onderzoek"
      }
    ]
  },
  "c-verbind-3": {
    "id": "c-verbind-3",
    "role": 2,
    "image": "../test-v50/beelden/schoolwoning.webp",
    "title": "Van straat naar huis",
    "body": "Je weet iets van de uitwisseling. De bron beschrijft ook contact in de woning.",
    "context": "Verbeelde ontmoeting",
    "options": [
      {
        "label": "Ontmoet het meisje",
        "to": "c-keuze-4"
      }
    ]
  },
  "c-4-1-onderzoek": {
    "id": "c-4-1-onderzoek",
    "role": 0,
    "image": "../test-v50/beelden/overnachting.webp",
    "title": "Een slaapplaats voor een gast",
    "body": "Het verslag vermeldt dat een Amerikaan bij de familie Warnier overnachtte. Het bed en de inrichting zijn verbeeld.",
    "options": [
      {
        "label": "Bekijk de woning bij avond",
        "to": "c-4-1-ontdekking"
      }
    ]
  },
  "c-4-1-ontdekking": {
    "id": "c-4-1-ontdekking",
    "role": 0,
    "image": "../test-v44/schoolwoning-avond.webp",
    "title": "De woning bij nacht",
    "body": "Een slaapplaats geven is een ander soort contact dan een ontmoeting op straat.",
    "options": [
      {
        "label": "Ga terug naar het meisje",
        "to": "c-verbind-4"
      }
    ]
  },
  "c-4-2-onderzoek": {
    "id": "c-4-2-onderzoek",
    "role": 0,
    "image": "../test-v36/c-kaars.webp",
    "title": "Licht achter het raam",
    "body": "De meester sprak bij kaarslicht met een Amerikaan, volgens het verslag. De plaat stelt het licht voor.",
    "options": [
      {
        "label": "Bekijk de verbeelde tafel",
        "to": "c-4-2-ontdekking"
      }
    ]
  },
  "c-4-2-ontdekking": {
    "id": "c-4-2-ontdekking",
    "role": 0,
    "image": "../test-v50/beelden/james-tafel.webp",
    "title": "Een gesprek in huis",
    "body": "De inhoud en precieze omstandigheden van het gesprek zijn niet als dialoog bewezen.",
    "options": [
      {
        "label": "Ga terug naar het meisje",
        "to": "c-verbind-4"
      }
    ]
  },
  "c-keuze-4": {
    "id": "c-keuze-4",
    "role": 0,
    "image": "../test-v50/beelden/portret-meisje.webp",
    "title": "Een gast in een huis",
    "body": "{handoff} Bij de schoolwoning ontmoet je het meisje in een verbeelde scène. Wat wil je nu weten over contact in huis?",
    "options": [
      {
        "label": "Onderzoek de overnachting",
        "to": "c-4-1-onderzoek"
      },
      {
        "label": "Onderzoek het gesprek bij kaarslicht",
        "to": "c-4-2-onderzoek"
      }
    ]
  },
  "c-verbind-4": {
    "id": "c-verbind-4",
    "role": 0,
    "image": "../test-v50/beelden/portret-meisje.webp",
    "title": "‘Vraag ook naar wat thuis gebeurde’",
    "body": "‘Je weet iets van de bezoekers. Maar mijn gezin beleefde die dag op een andere manier.’",
    "dialogue": true,
    "options": [
      {
        "label": "Kies een spoor over de gast",
        "to": "c-keuze-5"
      }
    ]
  },
  "c-5-1-onderzoek": {
    "id": "c-5-1-onderzoek",
    "role": 0,
    "image": "../test-v50/beelden/overnachting.webp",
    "title": "Een plek om te slapen",
    "body": "De overnachting bij de familie Warnier staat in het verslag.",
    "options": [
      {
        "label": "Vergelijk met het contact",
        "to": "c-5-1-ontdekking"
      }
    ]
  },
  "c-5-1-ontdekking": {
    "id": "c-5-1-ontdekking",
    "role": 0,
    "image": "../test-v50/beelden/schoolwoning.webp",
    "title": "Een huis tussen de gebeurtenissen",
    "body": "Niet alle contacten speelden zich op straat af. Je weet nog niet wat het gezin zelf meemaakte.",
    "options": [
      {
        "label": "Bewaar de bronnotitie",
        "to": "c-verbind-5",
        "clue": {
          "id": "c-gast",
          "kind": "Brongegeven",
          "text": "Een Amerikaan overnachtte bij de familie Warnier."
        }
      }
    ]
  },
  "c-5-2-onderzoek": {
    "id": "c-5-2-onderzoek",
    "role": 0,
    "image": "../test-v36/c-kaars.webp",
    "title": "Het licht tijdens een gesprek",
    "body": "Het verslag noemt een gesprek van de meester met een Amerikaan bij kaarslicht.",
    "options": [
      {
        "label": "Bekijk de verschillende contacten",
        "to": "c-5-2-ontdekking"
      }
    ]
  },
  "c-5-2-ontdekking": {
    "id": "c-5-2-ontdekking",
    "role": 0,
    "image": "../test-v50/beelden/meester-ontmoeting.webp",
    "title": "Niet één en dezelfde man",
    "body": "Het is niet aangetoond dat de gast, gesprekspartner en ruilende Amerikaan dezelfde man waren.",
    "options": [
      {
        "label": "Bewaar de bronnotitie",
        "to": "c-verbind-5",
        "clue": {
          "id": "c-kaars",
          "kind": "Brongegeven",
          "text": "De meester sprak bij kaarslicht met een Amerikaan; identiteit niet zeker."
        }
      }
    ]
  },
  "c-keuze-5": {
    "id": "c-keuze-5",
    "role": 0,
    "image": "../test-v50/beelden/portret-meisje-reactie.webp",
    "title": "Wat vertelt gastvrijheid?",
    "body": "Je hebt gezien dat contact verschillende vormen kon aannemen. Kies het spoor waarmee je de klas verder helpt.",
    "options": [
      {
        "label": "Een Amerikaan kon bij de familie overnachten",
        "to": "c-5-1-onderzoek"
      },
      {
        "label": "Het gesprek bij kaarslicht is beschreven",
        "to": "c-5-2-onderzoek"
      }
    ]
  },
  "c-verbind-5": {
    "id": "c-verbind-5",
    "role": 0,
    "image": "../test-v44/schoolwoning-avond.webp",
    "title": "Contact bij de schoolwoning",
    "body": "Je hebt drie aanwijzingen over ontmoeting, ruil en gastvrijheid. De gezinsroute en caféverhalen blijven voor de klas open.",
    "options": [
      {
        "label": "Ga terug naar buiten",
        "to": "c-slot"
      }
    ]
  },
  "c-slot": {
    "id": "c-slot",
    "role": 0,
    "image": "../test-v50/beelden/dorpshart.webp",
    "title": "Niet alleen een militair verhaal",
    "body": "Ook woorden, voorwerpen en gastvrijheid brengen de gebeurtenissen dichterbij.",
    "options": [
      {
        "label": "Neem afscheid",
        "to": "c-afscheid"
      }
    ]
  },
  "c-afscheid": {
    "id": "c-afscheid",
    "role": 0,
    "image": "../test-v50/beelden/portret-meisje-reactie.webp",
    "title": "‘Wat zagen de anderen?’",
    "body": "‘Vraag je klasgenoten wat het gezin en de caféfamilie meemaakten. Dan wordt jouw verhaal groter.’",
    "dialogue": true,
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ]
  },
  "d-intro": {
    "id": "d-intro",
    "role": 3,
    "image": "../test-v50/beelden/cafe-gewoon.webp",
    "title": "Vóór de bevrijding",
    "body": "Je kijkt terug op de bezetting. Café Van Hoven was een gewone dorpsruimte die tijdelijk voor een andere functie werd gebruikt.",
    "context": "Terugblik · bezetting",
    "options": [
      {
        "label": "Stap de terugblik binnen",
        "to": "d-welcome"
      }
    ]
  },
  "d-welcome": {
    "id": "d-welcome",
    "role": 3,
    "image": "../test-v50/beelden/portret-duitse-soldaat.webp",
    "title": "Een onbekende soldaat",
    "body": "De afgebeelde Duitse soldaat is een samengesteld personage. Onderzoek de zaal, niet zijn verzonnen gedachten of persoonlijke geschiedenis.",
    "context": "Terugblik · bezetting",
    "options": [
      {
        "label": "Bekijk het gebouw",
        "to": "d-keuze-1"
      }
    ]
  },
  "d-1-1-onderzoek": {
    "id": "d-1-1-onderzoek",
    "role": 3,
    "image": "../test-v36/d-stoelen.webp",
    "title": "Tafel en stoelen",
    "body": "Meubilair past bij de oorspronkelijke functie, maar deze exacte inventaris is niet bewezen.",
    "options": [
      {
        "label": "Vergelijk de ruimte",
        "to": "d-1-1-ontdekking"
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-1-1-ontdekking": {
    "id": "d-1-1-ontdekking",
    "role": 3,
    "image": "../test-v44/cafe-bezetting.webp",
    "title": "Een andere functie",
    "body": "Het eerdere gewone gebruik werd tijdens de bezetting onderbroken.",
    "options": [
      {
        "label": "Noteer de vergelijking",
        "to": "d-verbind-1",
        "clue": {
          "id": "d-meubels",
          "kind": "Interpretatie",
          "text": "De verandering van de zaal verdrong het gewone gebruik van het café."
        }
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-1-2-onderzoek": {
    "id": "d-1-2-onderzoek",
    "role": 3,
    "image": "../test-v36/b-kopje.webp",
    "title": "Gewone caféspullen",
    "body": "Servies en een bar verwijzen naar de functie van een café, niet naar een bewezen plattegrond.",
    "options": [
      {
        "label": "Kijk in de andere zaal",
        "to": "d-1-2-ontdekking"
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-1-2-ontdekking": {
    "id": "d-1-2-ontdekking",
    "role": 3,
    "image": "../test-v50/beelden/cafe-verzorging.webp",
    "title": "Niet hetzelfde gebruik",
    "body": "Zorg en gewoon cafégebruik zijn verschillende functies. Het café werd tijdelijk anders gebruikt.",
    "options": [
      {
        "label": "Noteer de vergelijking",
        "to": "d-verbind-1",
        "clue": {
          "id": "d-doel",
          "kind": "Interpretatie",
          "text": "Een gebouw kan tijdens bezetting een andere functie krijgen."
        }
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-keuze-1": {
    "id": "d-keuze-1",
    "role": 3,
    "image": "../test-v50/beelden/cafe-gewoon.webp",
    "title": "Wat is de oorspronkelijke functie?",
    "body": "Je vergelijkt het gewone café met de veranderde zaal. Welk onderdeel volg je?",
    "options": [
      {
        "label": "Onderzoek waar bezoekers zaten",
        "to": "d-1-1-onderzoek"
      },
      {
        "label": "Onderzoek de bar en het servies",
        "to": "d-1-2-onderzoek"
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-verbind-1": {
    "id": "d-verbind-1",
    "role": 3,
    "image": "../test-v44/cafe-bezetting.webp",
    "title": "De zaal in een andere rol",
    "body": "Je hebt het gewone gebruik met de veranderde functie vergeleken. Onderzoek nu hoe de zorgfunctie zichtbaar gemaakt wordt.",
    "context": "Terugblik · bezetting",
    "options": [
      {
        "label": "Bekijk de zorgzaal",
        "to": "d-keuze-2"
      }
    ]
  },
  "d-2-1-onderzoek": {
    "id": "d-2-1-onderzoek",
    "role": 3,
    "image": "../test-v50/beelden/cafe-bedden.webp",
    "title": "Een verbeelde zorgzaal",
    "body": "Bedden en verzorgingsplekken zijn hier een artistieke invulling van de beschreven functie.",
    "options": [
      {
        "label": "Vergelijk de omgeving",
        "to": "d-2-1-ontdekking"
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-2-1-ontdekking": {
    "id": "d-2-1-ontdekking",
    "role": 3,
    "image": "../test-v50/beelden/cafe-verzorging.webp",
    "title": "De functie is veranderd",
    "body": "In plaats van bezoekers te ontvangen, wordt de zaal in de terugblik gebruikt voor zorg.",
    "options": [
      {
        "label": "Ga verder met het verslag",
        "to": "d-verbind-2"
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-2-2-onderzoek": {
    "id": "d-2-2-onderzoek",
    "role": 3,
    "image": "../test-v50/beelden/cafe-zorg-detail.webp",
    "title": "Voorwerpen bij verzorging",
    "body": "Een schaar kan ook gewoon gereedschap zijn; verband kan bij verzorging passen. Deze plaat is geen inventarisfoto.",
    "options": [
      {
        "label": "Bekijk hoe de zaal wordt gebruikt",
        "to": "d-2-2-ontdekking"
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-2-2-ontdekking": {
    "id": "d-2-2-ontdekking",
    "role": 3,
    "image": "../test-v50/beelden/cafe-bedden.webp",
    "title": "De zaal als zorgplek",
    "body": "Het gebruik als tijdelijk ziekenhuis helpt de voorwerpen in een context te plaatsen, zonder hun exacte locatie te bewijzen.",
    "options": [
      {
        "label": "Ga verder met het verslag",
        "to": "d-verbind-2"
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-keuze-2": {
    "id": "d-keuze-2",
    "role": 3,
    "image": "../test-v50/beelden/cafe-verzorging.webp",
    "title": "Een zaal voor verzorging",
    "body": "Het verslag noemt een tijdelijke ziekenhuisfunctie. Welke vergelijking helpt je dat te begrijpen?",
    "options": [
      {
        "label": "Bekijk de ruimte als geheel",
        "to": "d-2-1-onderzoek"
      },
      {
        "label": "Onderzoek de verzorgingsvoorwerpen",
        "to": "d-2-2-onderzoek"
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-verbind-2": {
    "id": "d-verbind-2",
    "role": 3,
    "image": "../test-v50/beelden/cafe-bedden.webp",
    "title": "Van schildering naar verslag",
    "body": "Je hebt een indruk van de ruimte, maar de bron geeft het historische feit.",
    "context": "Terugblik · bezetting",
    "options": [
      {
        "label": "Onderzoek wat vaststaat",
        "to": "d-keuze-3"
      }
    ]
  },
  "d-3-1-onderzoek": {
    "id": "d-3-1-onderzoek",
    "role": 3,
    "image": "../test-v44/cafe-bezetting.webp",
    "title": "De functie in het verslag",
    "body": "Het gebruik van Café Van Hoven als tijdelijk ziekenhuis door het Duitse leger wordt beschreven.",
    "options": [
      {
        "label": "Vergelijk met de reconstructie",
        "to": "d-3-1-ontdekking"
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-3-1-ontdekking": {
    "id": "d-3-1-ontdekking",
    "role": 3,
    "image": "../test-v50/beelden/cafe-verzorging.webp",
    "title": "Geen foto van de zorgzaal",
    "body": "De schildering is gemaakt om die functie zichtbaar te maken, niet om personen of inrichting te identificeren.",
    "options": [
      {
        "label": "Bewaar het brongegeven",
        "to": "d-verbind-3",
        "clue": {
          "id": "d-ziekenhuis",
          "kind": "Brongegeven",
          "text": "Het Duitse leger gebruikte Café Van Hoven als tijdelijk ziekenhuis."
        }
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-3-2-onderzoek": {
    "id": "d-3-2-onderzoek",
    "role": 3,
    "image": "../test-v50/beelden/cafe-bedden.webp",
    "title": "Een verschil in zekerheid",
    "body": "De functie is beschreven; de precieze bedden, inventaris en personen zijn niet aangetoond.",
    "options": [
      {
        "label": "Maak de vergelijking af",
        "to": "d-3-2-ontdekking"
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-3-2-ontdekking": {
    "id": "d-3-2-ontdekking",
    "role": 3,
    "image": "../test-v50/beelden/cafe-gewoon.webp",
    "title": "Wat we wél weten",
    "body": "De gewone caféfunctie werd vervangen door een tijdelijke ziekenhuisfunctie van het Duitse leger.",
    "options": [
      {
        "label": "Bewaar het brongegeven",
        "to": "d-verbind-3",
        "clue": {
          "id": "d-onzeker",
          "kind": "Brongegeven",
          "text": "Gebruik als Duits tijdelijk ziekenhuis is beschreven; inrichting onzeker."
        }
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-keuze-3": {
    "id": "d-keuze-3",
    "role": 3,
    "image": "../test-v50/beelden/cafe-bedden.webp",
    "title": "Een bron over het gebouw",
    "body": "Het verslag geeft informatie over de functie. Welke uitspraak wil je in jouw logboek bewaren?",
    "options": [
      {
        "label": "Het Duitse leger gebruikte het café als ziekenhuis",
        "to": "d-3-1-onderzoek"
      },
      {
        "label": "De functie is bekend, de inrichting niet",
        "to": "d-3-2-onderzoek"
      }
    ],
    "context": "Terugblik · bezetting"
  },
  "d-verbind-3": {
    "id": "d-verbind-3",
    "role": 3,
    "image": "../test-v50/beelden/cafe-deur.webp",
    "title": "Het vertrek en de vrijgekomen zaal",
    "body": "De terugblik eindigt. Je ontmoet de cafébewoonster in een denkbeeldig gesprek over de gevolgen voor bewoners.",
    "context": "Tijdsprong · na het vertrek",
    "options": [
      {
        "label": "Praat met haar",
        "to": "d-keuze-4"
      }
    ]
  },
  "d-4-1-onderzoek": {
    "id": "d-4-1-onderzoek",
    "role": 1,
    "image": "../test-v50/beelden/portret-cafebewoonster.webp",
    "title": "‘Geen gewoon café’",
    "body": "‘Als je zaal anders gebruikt wordt, kun je er niet op dezelfde manier gasten ontvangen.’ Dit gesprek is verbeeld.",
    "dialogue": true,
    "options": [
      {
        "label": "Vergelijk de gewone ruimte",
        "to": "d-4-1-ontdekking"
      }
    ],
    "context": "Na het vertrek"
  },
  "d-4-1-ontdekking": {
    "id": "d-4-1-ontdekking",
    "role": 1,
    "image": "../test-v50/beelden/cafe-gewoon.webp",
    "title": "De bewoners en hun ruimte",
    "body": "Een gebouw krijgt zijn betekenis mede door de mensen die er wonen en werken.",
    "options": [
      {
        "label": "Ga verder",
        "to": "d-verbind-4"
      }
    ],
    "context": "Na het vertrek"
  },
  "d-4-2-onderzoek": {
    "id": "d-4-2-onderzoek",
    "role": 1,
    "image": "../test-v50/beelden/cafe-ingang.webp",
    "title": "De gevel als spoor",
    "body": "De latere referentiefoto helpt het café herkennen. Ze bewijst niet de exacte gevel van september 1944.",
    "options": [
      {
        "label": "Vergelijk met de schildering",
        "to": "d-4-2-ontdekking"
      }
    ],
    "context": "Na het vertrek"
  },
  "d-4-2-ontdekking": {
    "id": "d-4-2-ontdekking",
    "role": 1,
    "image": "../test-v50/beelden/cafe-deur.webp",
    "title": "Buiten zegt niet alles over binnen",
    "body": "Aan één gevel kun je niet afleiden welke functie de zaal tijdens de bezetting had.",
    "options": [
      {
        "label": "Ga verder",
        "to": "d-verbind-4"
      }
    ],
    "context": "Na het vertrek"
  },
  "d-keuze-4": {
    "id": "d-keuze-4",
    "role": 1,
    "image": "../test-v50/beelden/portret-cafebewoonster.webp",
    "title": "De andere kant van het gebouw",
    "body": "{handoff} In een verbeeld gesprek vertelt de cafébewoonster over het verschil tussen de bezetting en later. Welke vraag stel je?",
    "options": [
      {
        "label": "Wat betekende een andere functie voor bewoners?",
        "to": "d-4-1-onderzoek"
      },
      {
        "label": "Wat kunnen we van de gevel leren?",
        "to": "d-4-2-onderzoek"
      }
    ],
    "context": "Na het vertrek"
  },
  "d-verbind-4": {
    "id": "d-verbind-4",
    "role": 1,
    "image": "../test-v50/beelden/cafe-ingang.webp",
    "title": "Eén gebouw, verschillende tijden",
    "body": "De bezetting, het andere gebruik en het latere herstel zijn geen gelijktijdige gebeurtenissen.",
    "options": [
      {
        "label": "Kies je conclusie",
        "to": "d-keuze-5"
      }
    ],
    "context": "Na het vertrek"
  },
  "d-5-1-onderzoek": {
    "id": "d-5-1-onderzoek",
    "role": 1,
    "image": "../test-v44/cafe-bezetting.webp",
    "title": "Tijdens de bezetting",
    "body": "Het gewone cafégebruik was onderbroken door de ziekenhuisfunctie.",
    "options": [
      {
        "label": "Vergelijk met de gewone functie",
        "to": "d-5-1-ontdekking"
      }
    ],
    "context": "Na het vertrek"
  },
  "d-5-1-ontdekking": {
    "id": "d-5-1-ontdekking",
    "role": 1,
    "image": "../test-v50/beelden/cafe-gewoon.webp",
    "title": "Meer dan een gebouw",
    "body": "De verandering van functie laat zien hoe de bezetting ook het dagelijks leven raakte.",
    "options": [
      {
        "label": "Bewaar mijn conclusie",
        "to": "d-verbind-5",
        "clue": {
          "id": "d-gevolg",
          "kind": "Interpretatie",
          "text": "Bezetting beïnvloedde het gebruik van gebouwen en het dagelijks leven."
        }
      }
    ],
    "context": "Na het vertrek"
  },
  "d-5-2-onderzoek": {
    "id": "d-5-2-onderzoek",
    "role": 1,
    "image": "../test-v50/beelden/cafe-verzorging.webp",
    "title": "Vóór het vertrek",
    "body": "Deze gereconstrueerde zaal hoort bij de tijd van de tijdelijke zorgfunctie.",
    "options": [
      {
        "label": "Bekijk de overgang",
        "to": "d-5-2-ontdekking"
      }
    ],
    "context": "Na het vertrek"
  },
  "d-5-2-ontdekking": {
    "id": "d-5-2-ontdekking",
    "role": 1,
    "image": "../test-v50/beelden/cafe-deur.webp",
    "title": "Na het vertrek",
    "body": "De terugkeer naar de caféfunctie is een later verhaal. Vraag een klasgenoot welk spoor toen werd gevonden.",
    "options": [
      {
        "label": "Bewaar mijn tijdlijn",
        "to": "d-verbind-5",
        "clue": {
          "id": "d-tijd",
          "kind": "Chronologie",
          "text": "Het ziekenhuisgebruik ging vooraf aan het opruimen van de vrijgekomen zaal."
        }
      }
    ],
    "context": "Na het vertrek"
  },
  "d-keuze-5": {
    "id": "d-keuze-5",
    "role": 1,
    "image": "../test-v50/beelden/cafe-deur.webp",
    "title": "Van bezetting naar bevrijding",
    "body": "Je staat bij de overgang naar de vrijgekomen ruimte. Wat is het belangrijkste onderscheid voor jouw bijdrage?",
    "options": [
      {
        "label": "Een nieuwe functie had gevolgen voor bewoners",
        "to": "d-5-1-onderzoek"
      },
      {
        "label": "Twee momenten zijn niet hetzelfde",
        "to": "d-5-2-onderzoek"
      }
    ],
    "context": "Na het vertrek"
  },
  "d-verbind-5": {
    "id": "d-verbind-5",
    "role": 1,
    "image": "../test-v50/beelden/cafe-deur.webp",
    "title": "Een vraag voor de klas",
    "body": "Jouw drie aanwijzingen gaan over de eerdere functie. Laat een ander vertellen wat na het vertrek in de zaal werd aangetroffen.",
    "options": [
      {
        "label": "Verlaat de terugblik",
        "to": "d-slot"
      }
    ],
    "context": "Na het vertrek"
  },
  "d-slot": {
    "id": "d-slot",
    "role": 1,
    "image": "../test-v50/beelden/dorpshart.webp",
    "title": "Een ander deel van de geschiedenis",
    "body": "Verbind de verandering in het café met de gevolgen voor de andere inwoners van Mesch.",
    "options": [
      {
        "label": "Neem afscheid",
        "to": "d-afscheid"
      }
    ],
    "context": "Na het vertrek"
  },
  "d-afscheid": {
    "id": "d-afscheid",
    "role": 1,
    "image": "../test-v50/beelden/portret-cafebewoonster.webp",
    "title": "‘Vraag wat er achterbleef’",
    "body": "‘Een klasgenoot weet misschien welke spullen later werden gevonden. Leg die informatie naast jouw ontdekking.’",
    "dialogue": true,
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ],
    "context": "Na het vertrek"
  }
};
const HANDOFF = {
  "a-keuze-4": {
    "a-geluid": "Je noteerde dat geluid alleen niet vertelt wie er loopt.",
    "a-uitzicht": "Je noteerde dat een raam maar beperkt zicht geeft."
  },
  "b-keuze-4": {
    "b-schaar": "Je hebt onderzocht waarom scharen samen met verband een spoor vormen.",
    "b-verband": "Je hebt het verband aan het verslag gekoppeld."
  },
  "c-keuze-4": {
    "c-woorden": "Je koos eenvoudige woorden om te begrijpen hoe contact mogelijk kon zijn.",
    "c-gebaar": "Je onderzocht hoe een tekening of gebaar kan helpen."
  },
  "d-keuze-4": {
    "d-meubels": "Je hebt bekeken hoe de gewone caféfunctie verdrongen werd.",
    "d-doel": "Je zag hoe een gebouw een andere functie kan krijgen."
  }
};
