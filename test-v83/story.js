/* Mesch 1944 V54 – vrije locatiekeuze en blijvende verhaalvertakking. */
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
    "image": "beelden/schoolwoning.webp",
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
    "image": "beelden/portret-meisje.webp",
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
    "image": "beelden/school-trap.webp",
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
    "image": "beelden/a-kier.webp",
    "title": "Wat vertelt geluid?",
    "body": "De deur staat op een kier. Wat kun je vanaf hier te weten komen?",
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
    "image": "beelden/a-avondraam.webp",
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
    "image": "beelden/school-eerste-contact.webp",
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
    "image": "beelden/school-raam.webp",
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
    "image": "beelden/schoolwoning.webp",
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
    "image": "beelden/school-kelder.webp",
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
    "image": "beelden/school-trap.webp",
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
    "image": "beelden/school-trap.webp",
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
    "image": "beelden/schoolwoning.webp",
    "title": "Gevel is geen plattegrond",
    "body": "Een foto van de schoolwoning zegt niet hoe alle binnenruimtes er in 1944 uitzagen.",
    "options": [
      {
        "label": "Ga terug naar het meisje",
        "to": "a-verbind-2"
      }
    ],
    "source": {
      "title": "Schoolfoto EV 7097",
      "text": "De referentiefoto toont het schoolcomplex. De opnamedatum is niet vastgesteld; de precieze toestand in september 1944 is daardoor niet bewezen.",
      "ref": "Projectregister ARCHIEFFOTOREGISTER_R9, A03 (EV 7097)",
      "link": false
    }
  },
  "a-keuze-2": {
    "id": "a-keuze-2",
    "role": 0,
    "image": "beelden/school-kelder.webp",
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
    "image": "beelden/portret-meisje.webp",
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
    "image": "beelden/schoolwoning-avond.webp",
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
    "image": "beelden/a-nacht.webp",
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
    ],
    "source": {
      "title": "De keldernacht",
      "text": "Volgens het historische verslag bracht het gezin van meester Warnier die nacht opnieuw in de kelder door. De precieze reden is niet vastgesteld. Dit is een parafrase, geen citaat.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    }
  },
  "a-3-2-onderzoek": {
    "id": "a-3-2-onderzoek",
    "role": 0,
    "image": "beelden/school-kelder.webp",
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
    "image": "beelden/schoolwoning-avond.webp",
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
    ],
    "source": {
      "title": "De keldernacht",
      "text": "Volgens het historische verslag bracht het gezin van meester Warnier die nacht opnieuw in de kelder door. De precieze reden is niet vastgesteld. Dit is een parafrase, geen citaat.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    }
  },
  "a-keuze-3": {
    "id": "a-keuze-3",
    "role": 0,
    "image": "beelden/portret-meisje-reactie.webp",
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
    "image": "beelden/schoolwoning-avond.webp",
    "title": "Het verhaal buiten het huis",
    "body": "Je hebt een brongegeven over het gezin. Wie kan een ander perspectief bieden?",
    "context": "Tijdsprong · verbeelde ontmoeting",
    "options": [
      {
        "label": "Kies waar je verder kijkt",
        "to": "a-keuze-4"
      }
    ]
  },
  "a-4-1-onderzoek": {
    "id": "a-4-1-onderzoek",
    "role": 2,
    "image": "beelden/portret-james.webp",
    "title": "‘Niet vanuit jullie huis’",
    "body": "‘Ik kan niet weten wat er bij jou thuis gebeurde.’ Dit gesprek is verzonnen, maar laat een verschil in perspectief zien.",
    "dialogue": true,
    "options": [
      {
        "label": "Bekijk de blik van buiten",
        "to": "a-4-1-ontdekking"
      }
    ],
    "reply": true
  },
  "a-4-1-ontdekking": {
    "id": "a-4-1-ontdekking",
    "role": 2,
    "image": "beelden/schoolwoning.webp",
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
    "role": 1,
    "image": "beelden/cafe-ingang.webp",
    "title": "Bij een ander huis",
    "body": "Je verlaat de schoolwoning en loopt naar het café. De afgebeelde ontmoeting is verbeeld; de cafébewoonster kent alleen haar eigen omgeving.",
    "options": [
      {
        "label": "Spreek haar",
        "to": "a-4-2-ontdekking"
      }
    ],
    "reply": true
  },
  "a-4-2-ontdekking": {
    "id": "a-4-2-ontdekking",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "‘Wat kon je bij jullie zien?’",
    "body": "‘Vanuit mijn deur zie ik iets anders dan vanuit jouw huis. Vertel eens: wat kun je echt uit een gevel of raam afleiden?’",
    "dialogue": true,
    "options": [
      {
        "label": "Vergelijk de gebouwen",
        "to": "a-ander-verbind-4"
      }
    ]
  },
  "a-keuze-4": {
    "id": "a-keuze-4",
    "role": 0,
    "image": "beelden/schoolwoning.webp",
    "title": "Waar ga je nu heen?",
    "body": "{handoff} Volg het gesprek met de Amerikaanse bezoeker bij de school, of ga naar de cafébewoonster om andere bewoners te begrijpen. Je vervolgt maar één van deze sporen.",
    "options": [
      {
        "label": "Praat met de Amerikaan bij de school",
        "to": "a-4-1-onderzoek"
      },
      {
        "label": "Loop naar de cafébewoonster",
        "to": "a-4-2-onderzoek"
      }
    ],
    "dialogue": false,
    "context": "Verbeelde vervolgkeuze",
    "place": "Schoolwoning"
  },
  "a-verbind-4": {
    "id": "a-verbind-4",
    "role": 2,
    "image": "beelden/meester-ontmoeting.webp",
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
    "image": "beelden/school-raam.webp",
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
    "image": "beelden/school-kelder.webp",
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
    "image": "beelden/schoolwoning-avond.webp",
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
    "image": "beelden/school-kelder.webp",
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
    "image": "beelden/school-eerste-contact.webp",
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
    "image": "beelden/schoolwoning.webp",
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
    "image": "beelden/dorpshart.webp",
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
    "image": "beelden/portret-james.webp",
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
    "image": "beelden/cafe-ingang.webp",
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
    "image": "beelden/portret-cafebewoonster.webp",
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
    "image": "beelden/b-schaar.webp",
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
    "image": "beelden/cafe-opruimen.webp",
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
    ],
    "source": {
      "title": "Scharen en verband",
      "text": "Het verslag vermeldt dat de caféfamilie na het vertrek onder meer scharen en verband aantrof. De exacte posities zijn niet bekend. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    }
  },
  "b-1-2-onderzoek": {
    "id": "b-1-2-onderzoek",
    "role": 1,
    "image": "beelden/b-verband.webp",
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
    "image": "beelden/cafe-opruimen.webp",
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
    ],
    "source": {
      "title": "Scharen en verband",
      "text": "Het verslag vermeldt dat de caféfamilie na het vertrek onder meer scharen en verband aantrof. De exacte posities zijn niet bekend. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    }
  },
  "b-keuze-1": {
    "id": "b-keuze-1",
    "role": 1,
    "image": "beelden/cafe-zorg-detail.webp",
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
    "image": "beelden/cafe-opruimen.webp",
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
    "image": "beelden/cafe-vloer.webp",
    "title": "Een bruikbare vloer",
    "body": "De vloer glanst nog van het schrobben. Kijk onder de tafels door. Waaraan zie je dat hier nog niemand kan aanschuiven?",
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
    "image": "beelden/b-kopje.webp",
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
    "image": "beelden/d-kast.webp",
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
    "image": "beelden/cafe-ruimte-herstel.webp",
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
    "image": "beelden/cafe-opruimen.webp",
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
    "image": "beelden/portret-cafebewoonster.webp",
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
    "image": "beelden/cafe-gewoon.webp",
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
    "image": "beelden/cafe-ingang.webp",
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
    "image": "beelden/cafe-ruimte-herstel.webp",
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
    "image": "beelden/cafe-gewoon.webp",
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
    ],
    "source": {
      "title": "Latere caféfoto",
      "text": "De referentiefoto ondersteunt de identiteit van Café Van Hoven, maar is van later datum. Het precieze uiterlijk in 1944 is niet bewezen.",
      "ref": "Projectregister ARCHIEFFOTOREGISTER_R9, A04",
      "link": false
    }
  },
  "b-keuze-3": {
    "id": "b-keuze-3",
    "role": 1,
    "image": "beelden/cafe-deur.webp",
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
    "image": "beelden/cafe-ingang.webp",
    "title": "Een stap naar buiten",
    "body": "Het opruimen is niet het hele verhaal van het dorp. Je kunt met een bezoeker praten of een ander huis bekijken.",
    "context": "Verbeelde ontmoeting",
    "options": [
      {
        "label": "Kies je volgende ontmoeting",
        "to": "b-keuze-4"
      }
    ]
  },
  "b-4-1-onderzoek": {
    "id": "b-4-1-onderzoek",
    "role": 2,
    "image": "beelden/portret-james.webp",
    "title": "‘Niet het hele verleden’",
    "body": "‘Je kunt iets zien dat veranderd is, maar je hebt het verhaal van de mensen nodig.’ James is een bedacht personage.",
    "dialogue": true,
    "options": [
      {
        "label": "Ga naar de deur",
        "to": "b-4-1-ontdekking"
      }
    ],
    "reply": true
  },
  "b-4-1-ontdekking": {
    "id": "b-4-1-ontdekking",
    "role": 2,
    "image": "beelden/cafe-deur.webp",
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
    "role": 0,
    "image": "beelden/schoolwoning.webp",
    "title": "Een andere voordeur",
    "body": "Je laat het café achter en gaat naar de schoolwoning. Van buiten is niet te zien wat bewoners tijdens de bezetting ervoeren.",
    "options": [
      {
        "label": "Praat met haar",
        "to": "b-4-2-ontdekking"
      }
    ],
    "reply": true
  },
  "b-4-2-ontdekking": {
    "id": "b-4-2-ontdekking",
    "role": 0,
    "image": "beelden/portret-meisje.webp",
    "title": "‘Hoe weet je of het weer gewoon wordt?’",
    "body": "‘Thuis zie ik andere spullen dan in een café. Maar aan spullen alleen zie je niet het hele verleden.’ Dit gesprek is verbeeld.",
    "dialogue": true,
    "options": [
      {
        "label": "Vergelijk de bronnotities",
        "to": "b-ander-verbind-4"
      }
    ]
  },
  "b-keuze-4": {
    "id": "b-keuze-4",
    "role": 1,
    "image": "beelden/cafe-ingang.webp",
    "title": "Wie kan iets aanvullen?",
    "body": "{handoff} Ga naar James op straat of vraag het meisje bij de schoolwoning wat iemand van buiten niet kan weten.",
    "options": [
      {
        "label": "Praat met James buiten het café",
        "to": "b-4-1-onderzoek"
      },
      {
        "label": "Loop naar het meisje bij de school",
        "to": "b-4-2-onderzoek"
      }
    ],
    "dialogue": false,
    "context": "Verbeelde vervolgkeuze",
    "place": "Café Van Hoven"
  },
  "b-verbind-4": {
    "id": "b-verbind-4",
    "role": 2,
    "image": "beelden/cafe-deur.webp",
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
    "image": "beelden/cafe-zorg-detail.webp",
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
    "image": "beelden/cafe-ruimte-herstel.webp",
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
    "image": "beelden/b-kopje.webp",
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
    "image": "beelden/cafe-ruimte-herstel.webp",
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
    "image": "beelden/cafe-opruimen.webp",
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
    "image": "beelden/cafe-ruimte-herstel.webp",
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
    "image": "beelden/dorpshart.webp",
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
    "image": "beelden/portret-james.webp",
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
    "image": "beelden/dorpsrand.webp",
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
    "image": "beelden/portret-james.webp",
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
    "image": "beelden/portret-james.webp",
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
    "image": "beelden/schoolwoning.webp",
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
    "image": "beelden/c-briefdicht.webp",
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
    "image": "beelden/meester-ontmoeting.webp",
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
    ],
    "source": {
      "title": "Luchtfoto 1944",
      "text": "De luchtfoto Moelingen–Mesch is in het register gedateerd op 1944; de exacte dag is niet vastgesteld. De foto helpt met velden, wegen en heggen, niet met individuele ontmoetingen.",
      "ref": "Projectregister ARCHIEFFOTOREGISTER_R9, A02",
      "link": false
    }
  },
  "c-keuze-1": {
    "id": "c-keuze-1",
    "role": 2,
    "image": "beelden/meester-ontmoeting.webp",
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
    "image": "beelden/school-eerste-contact.webp",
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
    "image": "beelden/inkt.webp",
    "title": "Het potje inkt",
    "body": "Kijk naar het potje op tafel. Volgens het verslag kreeg de soldaat inkt van de meester. Wat zou hij ervoor teruggeven?",
    "options": [
      {
        "label": "Ontdek wat de soldaat teruggaf",
        "to": "c-2-1-ontdekking"
      }
    ]
  },
  "c-2-1-ontdekking": {
    "id": "c-2-1-ontdekking",
    "role": 2,
    "image": "beelden/c-briefdicht.webp",
    "title": "Een uitwisseling",
    "body": "De soldaat gaf de meester sigaretten. Waarvoor hij de inkt gebruikte, vertelt het verslag niet.",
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
    "image": "beelden/ruil.webp",
    "title": "Een ruil in plaats van geld",
    "body": "Op tafel liggen sigaretten. Volgens het verslag gebruikte de soldaat ze om iets te krijgen van de meester. Wat had hij nodig?",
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
    "image": "beelden/meester-ontmoeting.webp",
    "title": "Een alledaags contact",
    "body": "De meester gaf hem inkt. De ruil staat in het verslag. Hoe de twee elkaar precies ontmoetten, heeft de schilder zich voorgesteld.",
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
    "image": "beelden/james-tafel.webp",
    "title": "Een ongewoon ruilmiddel",
    "body": "De meester en een Amerikaanse soldaat ruilen iets. Aan welke kant van de tafel wil je beginnen?",
    "options": [
      {
        "label": "Wat geeft de meester?",
        "to": "c-2-1-onderzoek"
      },
      {
        "label": "Wat heeft de soldaat bij zich?",
        "to": "c-2-2-onderzoek"
      }
    ]
  },
  "c-verbind-2": {
    "id": "c-verbind-2",
    "role": 2,
    "image": "beelden/portret-james-binnen.webp",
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
    "image": "beelden/brief.webp",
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
    "image": "beelden/meester-ontmoeting.webp",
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
    ],
    "source": {
      "title": "Een ruil met de meester",
      "text": "Het verslag beschrijft dat een Amerikaan sigaretten ruilde tegen inkt bij de meester. James is een samengesteld personage. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    }
  },
  "c-3-2-onderzoek": {
    "id": "c-3-2-onderzoek",
    "role": 2,
    "image": "beelden/portret-james.webp",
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
    "image": "beelden/brief.webp",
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
    ],
    "source": {
      "title": "Een ruil met de meester",
      "text": "Het verslag beschrijft dat een Amerikaan sigaretten ruilde tegen inkt bij de meester. James is een samengesteld personage. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    }
  },
  "c-keuze-3": {
    "id": "c-keuze-3",
    "role": 2,
    "image": "beelden/james-tafel.webp",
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
    "image": "beelden/schoolwoning.webp",
    "title": "Het contact gaat verder",
    "body": "Je weet iets over de uitwisseling. Wie helpt je het contact tussen inwoners en Amerikanen beter begrijpen?",
    "context": "Verbeelde ontmoeting",
    "options": [
      {
        "label": "Kies waar je verder onderzoekt",
        "to": "c-keuze-4"
      }
    ]
  },
  "c-4-1-onderzoek": {
    "id": "c-4-1-onderzoek",
    "role": 0,
    "image": "beelden/overnachting.webp",
    "title": "Een slaapplaats voor een gast",
    "body": "Het verslag vermeldt dat een Amerikaan bij de familie Warnier overnachtte. Het bed en de inrichting zijn verbeeld.",
    "options": [
      {
        "label": "Bekijk de woning bij avond",
        "to": "c-4-1-ontdekking"
      }
    ],
    "reply": true
  },
  "c-4-1-ontdekking": {
    "id": "c-4-1-ontdekking",
    "role": 0,
    "image": "beelden/schoolwoning-avond.webp",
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
    "role": 1,
    "image": "beelden/cafe-ingang.webp",
    "title": "Een ontmoeting bij het café",
    "body": "Je bezoekt een andere plek waar dorpsbewoners elkaar konden ontmoeten. Een werkelijk bezoek van James aan dit café is niet bewezen.",
    "options": [
      {
        "label": "Praat met haar",
        "to": "c-4-2-ontdekking"
      }
    ],
    "reply": true
  },
  "c-4-2-ontdekking": {
    "id": "c-4-2-ontdekking",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "‘Hoe spreek je elkaar?’",
    "body": "‘Soms wordt een onbekende een bekende doordat je elkaar iets vertelt of geeft.’ Dit gesprek is verbeeld.",
    "dialogue": true,
    "options": [
      {
        "label": "Onderzoek een historische aanwijzing",
        "to": "c-ander-verbind-4"
      }
    ]
  },
  "c-keuze-4": {
    "id": "c-keuze-4",
    "role": 2,
    "image": "beelden/meester-ontmoeting.webp",
    "title": "Twee ontmoetingen",
    "body": "{handoff} Ga naar het meisje bij de schoolwoning of praat met een cafébewoonster over contact tussen bewoners en bezoekers.",
    "options": [
      {
        "label": "Praat met het meisje bij de schoolwoning",
        "to": "c-4-1-onderzoek"
      },
      {
        "label": "Ga naar de cafébewoonster",
        "to": "c-4-2-onderzoek"
      }
    ],
    "dialogue": false,
    "context": "Verbeelde vervolgkeuze",
    "place": "Bij de school"
  },
  "c-verbind-4": {
    "id": "c-verbind-4",
    "role": 0,
    "image": "beelden/portret-meisje.webp",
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
    "image": "beelden/overnachting.webp",
    "title": "Een plek om te slapen",
    "body": "De overnachting bij de familie Warnier staat in het verslag.",
    "options": [
      {
        "label": "Vergelijk met het contact",
        "to": "c-5-1-ontdekking"
      }
    ],
    "source": {
      "title": "Overnachting bij Warnier",
      "text": "Het verslag vermeldt dat een Amerikaan bij de familie Warnier overnachtte. Het afgebeelde interieur en de persoon zijn niet geïdentificeerd. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    }
  },
  "c-5-1-ontdekking": {
    "id": "c-5-1-ontdekking",
    "role": 0,
    "image": "beelden/schoolwoning.webp",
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
    "image": "beelden/c-kaars.webp",
    "title": "Het licht tijdens een gesprek",
    "body": "Het verslag noemt een gesprek van de meester met een Amerikaan bij kaarslicht.",
    "options": [
      {
        "label": "Bekijk de verschillende contacten",
        "to": "c-5-2-ontdekking"
      }
    ],
    "source": {
      "title": "Het gesprek bij kaarslicht",
      "text": "Volgens het verslag sprak meester Warnier bij kaarslicht met een Amerikaan. Het is niet vastgesteld dat dit dezelfde man was als de gast of de Amerikaan die ruilde. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    }
  },
  "c-5-2-ontdekking": {
    "id": "c-5-2-ontdekking",
    "role": 0,
    "image": "beelden/meester-ontmoeting.webp",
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
    "image": "beelden/portret-meisje-reactie.webp",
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
    "image": "beelden/schoolwoning-avond.webp",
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
    "image": "beelden/dorpshart.webp",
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
    "image": "beelden/portret-meisje-reactie.webp",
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
    "image": "beelden/cafe-gewoon.webp",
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
    "image": "beelden/portret-duitse-soldaat.webp",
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
    "image": "beelden/d-stoelen.webp",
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
    "image": "beelden/cafe-bezetting.webp",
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
    "image": "beelden/b-kopje.webp",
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
    "image": "beelden/cafe-verzorging.webp",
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
    "image": "beelden/cafe-gewoon.webp",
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
    "image": "beelden/cafe-bezetting.webp",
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
    "image": "beelden/cafe-bedden.webp",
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
    "image": "beelden/cafe-verzorging.webp",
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
    "image": "beelden/cafe-zorg-detail.webp",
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
    "image": "beelden/cafe-bedden.webp",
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
    "image": "beelden/cafe-verzorging.webp",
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
    "image": "beelden/cafe-bedden.webp",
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
    "image": "beelden/cafe-bezetting.webp",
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
    "image": "beelden/cafe-verzorging.webp",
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
    "context": "Terugblik · bezetting",
    "source": {
      "title": "De ziekenhuisfunctie",
      "text": "In het verslag staat dat het Duitse leger Café Van Hoven tijdelijk als ziekenhuis gebruikte. De afgebeelde inrichting is niet als exacte inventaris gedocumenteerd. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    }
  },
  "d-3-2-onderzoek": {
    "id": "d-3-2-onderzoek",
    "role": 3,
    "image": "beelden/cafe-bedden.webp",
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
    "image": "beelden/cafe-gewoon.webp",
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
    "context": "Terugblik · bezetting",
    "source": {
      "title": "De ziekenhuisfunctie",
      "text": "In het verslag staat dat het Duitse leger Café Van Hoven tijdelijk als ziekenhuis gebruikte. De afgebeelde inrichting is niet als exacte inventaris gedocumenteerd. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    }
  },
  "d-keuze-3": {
    "id": "d-keuze-3",
    "role": 3,
    "image": "beelden/cafe-bedden.webp",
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
    "image": "beelden/cafe-deur.webp",
    "title": "Het vertrek en de vrijgekomen zaal",
    "body": "De terugblik op de bezetting eindigt. Na het vertrek kun je de verschillende gevolgen voor bewoners vergelijken.",
    "context": "Tijdsprong · na het vertrek",
    "options": [
      {
        "label": "Kies je volgende ontmoeting",
        "to": "d-keuze-4"
      }
    ]
  },
  "d-4-1-onderzoek": {
    "id": "d-4-1-onderzoek",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "‘Geen gewoon café’",
    "body": "‘Als je zaal anders gebruikt wordt, kun je er niet op dezelfde manier gasten ontvangen.’ Dit gesprek is verbeeld.",
    "dialogue": true,
    "options": [
      {
        "label": "Vergelijk de gewone ruimte",
        "to": "d-4-1-ontdekking"
      }
    ],
    "context": "Na het vertrek",
    "reply": true
  },
  "d-4-1-ontdekking": {
    "id": "d-4-1-ontdekking",
    "role": 1,
    "image": "beelden/cafe-gewoon.webp",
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
    "role": 0,
    "image": "beelden/schoolwoning.webp",
    "title": "Een schoolwoning, geen café",
    "body": "Je verlaat de cafézaal. Bij de schoolwoning begint een verbeelde ontmoeting na de terugblik.",
    "context": "Na de terugblik",
    "options": [
      {
        "label": "Praat met het meisje",
        "to": "d-4-2-ontdekking"
      }
    ],
    "reply": true
  },
  "d-4-2-ontdekking": {
    "id": "d-4-2-ontdekking",
    "role": 0,
    "image": "beelden/portret-meisje.webp",
    "title": "‘Gebouwen vertellen niet alles’",
    "body": "‘Dit is ons huis. Je kunt van buiten niet altijd zien wat er binnen gebeurde.’ De woorden zijn verbeeld.",
    "dialogue": true,
    "options": [
      {
        "label": "Onderzoek het verschil",
        "to": "d-ander-verbind-4"
      }
    ]
  },
  "d-keuze-4": {
    "id": "d-keuze-4",
    "role": 3,
    "image": "beelden/cafe-deur.webp",
    "title": "Na het vertrek: waar ga je heen?",
    "body": "{handoff} Praat met de cafébewoonster over de zaal, of ga naar de schoolwoning om te vergelijken wat gebouwen voor bewoners betekenen.",
    "options": [
      {
        "label": "Praat met de cafébewoonster",
        "to": "d-4-1-onderzoek"
      },
      {
        "label": "Loop naar het meisje bij de schoolwoning",
        "to": "d-4-2-onderzoek"
      }
    ],
    "context": "Tijdsprong · na het vertrek",
    "dialogue": false,
    "place": "Café Van Hoven"
  },
  "d-verbind-4": {
    "id": "d-verbind-4",
    "role": 1,
    "image": "beelden/cafe-ingang.webp",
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
    "image": "beelden/cafe-bezetting.webp",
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
    "image": "beelden/cafe-gewoon.webp",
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
    "image": "beelden/cafe-verzorging.webp",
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
    "image": "beelden/cafe-deur.webp",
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
    "image": "beelden/cafe-deur.webp",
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
    "image": "beelden/cafe-deur.webp",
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
    "image": "beelden/dorpshart.webp",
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
    "image": "beelden/portret-cafebewoonster.webp",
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
  },
  "a-ander-verbind-4": {
    "id": "a-ander-verbind-4",
    "role": 1,
    "image": "beelden/cafe-deur.webp",
    "title": "Buiten en binnen",
    "body": "De vrouw verwijst naar twee referentiefoto’s. Zij bewijzen niet hoe die dag in de huizen werd beleefd.",
    "options": [
      {
        "label": "Onderzoek één bron",
        "to": "a-ander-keuze-5"
      }
    ]
  },
  "a-ander-keuze-5": {
    "id": "a-ander-keuze-5",
    "role": 1,
    "image": "beelden/cafe-ingang.webp",
    "title": "Welke foto helpt je verder?",
    "body": "Kies de bronnotitie over de schoolfoto óf de latere caféfoto. In je logboek komt alleen de gekozen vergelijking.",
    "options": [
      {
        "label": "Onderzoek de schoolfoto EV 7097",
        "to": "a-ander-5-1-onderzoek"
      },
      {
        "label": "Onderzoek de latere caféfoto",
        "to": "a-ander-5-2-onderzoek"
      }
    ]
  },
  "a-ander-5-1-onderzoek": {
    "id": "a-ander-5-1-onderzoek",
    "role": 1,
    "image": "beelden/schoolwoning.webp",
    "title": "Bronnotitie: de schoolfoto",
    "body": "De schildering is mede gebaseerd op een foto van het schoolcomplex. Lees welke beperking die bron heeft.",
    "source": {
      "title": "Schoolfoto EV 7097",
      "text": "De referentiefoto toont het schoolcomplex. De opnamedatum is niet vastgesteld; de precieze toestand in september 1944 is daardoor niet bewezen.",
      "ref": "Projectregister ARCHIEFFOTOREGISTER_R9, A03 (EV 7097)",
      "link": false
    },
    "place": "Schoolwoning (vergelijking)",
    "options": [
      {
        "label": "Bekijk wat onzeker blijft",
        "to": "a-ander-5-1-ontdekking"
      }
    ]
  },
  "a-ander-5-1-ontdekking": {
    "id": "a-ander-5-1-ontdekking",
    "role": 1,
    "image": "beelden/school-raam.webp",
    "title": "Geen bewijs van wat binnen gebeurde",
    "body": "Van een foto van de buitenkant kun je niet afleiden wat een gezin die nacht voelde of waar alle ruimtes lagen.",
    "place": "Schoolwoning (vergelijking)",
    "options": [
      {
        "label": "Bewaar deze bronkritiek",
        "to": "a-ander-verbind-5",
        "clue": {
          "id": "a-bron-schoolfoto",
          "kind": "Bronkritiek",
          "text": "Schoolfoto EV 7097: datum onbekend; gevel bewijst geen beleving of interieur."
        }
      }
    ]
  },
  "a-ander-5-2-onderzoek": {
    "id": "a-ander-5-2-onderzoek",
    "role": 1,
    "image": "beelden/cafe-ingang.webp",
    "title": "Bronnotitie: de caféfoto",
    "body": "De referentiefoto helpt het café herkennen maar is van later. De plaat stelt het vroegere uiterlijk voor.",
    "source": {
      "title": "Latere caféfoto",
      "text": "De referentiefoto ondersteunt de identiteit van Café Van Hoven, maar is van later datum. Het precieze uiterlijk in 1944 is niet bewezen.",
      "ref": "Projectregister ARCHIEFFOTOREGISTER_R9, A04",
      "link": false
    },
    "options": [
      {
        "label": "Vergelijk de beperking",
        "to": "a-ander-5-2-ontdekking"
      }
    ]
  },
  "a-ander-5-2-ontdekking": {
    "id": "a-ander-5-2-ontdekking",
    "role": 1,
    "image": "beelden/cafe-deur.webp",
    "title": "Een andere tijd",
    "body": "Een later beeld vertelt niet wat een bewoner in september 1944 vanuit de deur kon zien.",
    "options": [
      {
        "label": "Bewaar deze bronkritiek",
        "to": "a-ander-verbind-5",
        "clue": {
          "id": "a-bron-cafefoto",
          "kind": "Bronkritiek",
          "text": "De latere caféfoto bewijst niet wat bewoners in 1944 konden zien."
        }
      }
    ]
  },
  "a-ander-verbind-5": {
    "id": "a-ander-verbind-5",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "Twee bewoners, twee verhalen",
    "body": "Je hebt een eigen vergelijking geleerd. Andere leerlingen kunnen het verleden van het café verder verklaren.",
    "dialogue": true,
    "options": [
      {
        "label": "Neem je logboek mee",
        "to": "a-ander-slot"
      }
    ]
  },
  "a-ander-slot": {
    "id": "a-ander-slot",
    "role": 1,
    "image": "beelden/dorpshart.webp",
    "title": "Het dorp als geheel",
    "body": "Je weet iets van schuilen en beperkt zicht. De andere verhalen ontbreken nog.",
    "place": "Dorpshart",
    "options": [
      {
        "label": "Neem afscheid",
        "to": "a-ander-afscheid"
      }
    ]
  },
  "a-ander-afscheid": {
    "id": "a-ander-afscheid",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "‘Vraag hoe anderen het beleefden’",
    "body": "‘Vertel je klasgenoten wat het gezin wist en wat de foto niet bewijst.’",
    "dialogue": true,
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ]
  },
  "b-ander-verbind-4": {
    "id": "b-ander-verbind-4",
    "role": 0,
    "image": "beelden/school-raam.webp",
    "title": "Een andere blik",
    "body": "Een schoolwoning is geen café. Toch zijn beide gebouwen meer dan hun buitenkant.",
    "options": [
      {
        "label": "Kies een spoor",
        "to": "b-ander-keuze-5"
      }
    ]
  },
  "b-ander-keuze-5": {
    "id": "b-ander-keuze-5",
    "role": 0,
    "image": "beelden/schoolwoning.webp",
    "title": "Welke informatie heb je nodig?",
    "body": "Kies of je de historische bron over de achtergebleven spullen opnieuw beoordeelt of de referentiefoto onderzoekt.",
    "options": [
      {
        "label": "Lees de bronnotitie over scharen en verband",
        "to": "b-ander-5-1-onderzoek"
      },
      {
        "label": "Bekijk de latere referentiefoto van het café",
        "to": "b-ander-5-2-onderzoek"
      }
    ]
  },
  "b-ander-5-1-onderzoek": {
    "id": "b-ander-5-1-onderzoek",
    "role": 0,
    "image": "beelden/cafe-zorg-detail.webp",
    "title": "Welke sporen zijn genoemd?",
    "body": "Bekijk de bronnotitie bij het afgebeelde verband. Kies wat werkelijk in het verslag staat.",
    "source": {
      "title": "Scharen en verband",
      "text": "Het verslag vermeldt dat de caféfamilie na het vertrek onder meer scharen en verband aantrof. De exacte posities zijn niet bekend. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    },
    "place": "Café (vergelijking)",
    "options": [
      {
        "label": "Vergelijk met het geschilderde café",
        "to": "b-ander-5-1-ontdekking"
      }
    ]
  },
  "b-ander-5-1-ontdekking": {
    "id": "b-ander-5-1-ontdekking",
    "role": 0,
    "image": "beelden/cafe-opruimen.webp",
    "title": "De herkomst van de sporen",
    "body": "De voorwerpen samen vormen een aanwijzing. De schildering bewijst niet wanneer of waar ieder voorwerp lag.",
    "place": "Café (vergelijking)",
    "options": [
      {
        "label": "Bewaar de beperking",
        "to": "b-ander-verbind-5",
        "clue": {
          "id": "b-contextspoor",
          "kind": "Bronkritiek",
          "text": "Scharen en verband zijn beschreven; hun exacte plaats in het café is niet bewezen."
        }
      }
    ]
  },
  "b-ander-5-2-onderzoek": {
    "id": "b-ander-5-2-onderzoek",
    "role": 0,
    "image": "beelden/cafe-ingang.webp",
    "title": "Een gevel als herkenningspunt",
    "body": "De bronnotitie helpt de plek herkennen. Ze zegt niet waarvoor de zaal op een bepaald moment diende.",
    "source": {
      "title": "Latere caféfoto",
      "text": "De referentiefoto ondersteunt de identiteit van Café Van Hoven, maar is van later datum. Het precieze uiterlijk in 1944 is niet bewezen.",
      "ref": "Projectregister ARCHIEFFOTOREGISTER_R9, A04",
      "link": false
    },
    "place": "Café (vergelijking)",
    "options": [
      {
        "label": "Bekijk het verschil",
        "to": "b-ander-5-2-ontdekking"
      }
    ]
  },
  "b-ander-5-2-ontdekking": {
    "id": "b-ander-5-2-ontdekking",
    "role": 0,
    "image": "beelden/cafe-ruimte-herstel.webp",
    "title": "Een functie is niet hetzelfde als een gevel",
    "body": "Zonder het verslag weet je niet waarom de zaal moest worden opgeruimd. Een afbeelding heeft grenzen.",
    "place": "Café (vergelijking)",
    "options": [
      {
        "label": "Bewaar deze beperking",
        "to": "b-ander-verbind-5",
        "clue": {
          "id": "b-gevelspoor",
          "kind": "Bronkritiek",
          "text": "De latere caféfoto kan de locatie helpen herkennen, niet het eerdere gebruik bewijzen."
        }
      }
    ]
  },
  "b-ander-verbind-5": {
    "id": "b-ander-verbind-5",
    "role": 0,
    "image": "beelden/portret-meisje-reactie.webp",
    "title": "Een verhaal dat nog niet af is",
    "body": "Je weet wat na het vertrek werd aangetroffen. Welke verklaring daarvoor kent een klasgenoot?",
    "dialogue": true,
    "options": [
      {
        "label": "Neem je logboek mee",
        "to": "b-ander-slot"
      }
    ]
  },
  "b-ander-slot": {
    "id": "b-ander-slot",
    "role": 0,
    "image": "beelden/dorpshart.webp",
    "title": "Een vraag over het dagelijks leven",
    "body": "Neem je sporen mee naar de klas. Het verhaal van de school en de cafézaal is nog niet compleet.",
    "place": "Dorpshart",
    "options": [
      {
        "label": "Neem afscheid",
        "to": "b-ander-afscheid"
      }
    ]
  },
  "b-ander-afscheid": {
    "id": "b-ander-afscheid",
    "role": 0,
    "image": "beelden/portret-meisje.webp",
    "title": "‘Vraag ook naar vroeger’",
    "body": "‘Misschien weet iemand waarom die spullen in het café lagen.’",
    "dialogue": true,
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ]
  },
  "c-ander-verbind-4": {
    "id": "c-ander-verbind-4",
    "role": 1,
    "image": "beelden/cafe-gewoon.webp",
    "title": "Meer dan een ontmoeting op straat",
    "body": "Een tafel is een plek waar mensen kunnen praten. Voor concrete historische gebeurtenissen heb je het verslag nodig.",
    "options": [
      {
        "label": "Kies welk bewijs je bekijkt",
        "to": "c-ander-keuze-5"
      }
    ]
  },
  "c-ander-keuze-5": {
    "id": "c-ander-keuze-5",
    "role": 1,
    "image": "beelden/james-tafel.webp",
    "title": "Een bron over contact",
    "body": "Je kiest één van twee bronnotities: de uitwisseling of het gesprek. Vraag straks andere leerlingen wat zij weten.",
    "place": "Verbeelde vergelijking",
    "options": [
      {
        "label": "Vergelijk de inktruil met de afgebeelde brief",
        "to": "c-ander-5-1-onderzoek"
      },
      {
        "label": "Onderzoek het beschreven gesprek bij kaarslicht",
        "to": "c-ander-5-2-onderzoek"
      }
    ]
  },
  "c-ander-5-1-onderzoek": {
    "id": "c-ander-5-1-onderzoek",
    "role": 1,
    "image": "beelden/brief.webp",
    "title": "Wat vertelt de ruil werkelijk?",
    "body": "De bron vermeldt inkt en sigaretten, niet de inhoud van een brief.",
    "source": {
      "title": "Een ruil met de meester",
      "text": "Het verslag beschrijft dat een Amerikaan sigaretten ruilde tegen inkt bij de meester. James is een samengesteld personage. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    },
    "place": "Brononderzoek",
    "options": [
      {
        "label": "Bekijk de beperking",
        "to": "c-ander-5-1-ontdekking"
      }
    ]
  },
  "c-ander-5-1-ontdekking": {
    "id": "c-ander-5-1-ontdekking",
    "role": 1,
    "image": "beelden/c-briefdicht.webp",
    "title": "Een onbekende brief",
    "body": "Zelfs met een ruilfeit weten we niet wat er werd geschreven. De gereconstrueerde brief is geen archiefdocument.",
    "place": "Brononderzoek",
    "options": [
      {
        "label": "Bewaar deze uitleg",
        "to": "c-ander-verbind-5",
        "clue": {
          "id": "c-briefgrens",
          "kind": "Bronkritiek",
          "text": "De inktruil is beschreven; de inhoud of schrijver van een brief is niet bewezen."
        }
      }
    ]
  },
  "c-ander-5-2-onderzoek": {
    "id": "c-ander-5-2-onderzoek",
    "role": 1,
    "image": "beelden/c-kaars.webp",
    "title": "Een gesprek bij kaarslicht",
    "body": "De bron vermeldt een gesprek met een Amerikaan. Een werkelijk gesprek met de cafébewoonster is niet bewezen.",
    "source": {
      "title": "Het gesprek bij kaarslicht",
      "text": "Volgens het verslag sprak meester Warnier bij kaarslicht met een Amerikaan. Het is niet vastgesteld dat dit dezelfde man was als de gast of de Amerikaan die ruilde. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    },
    "place": "Brononderzoek",
    "options": [
      {
        "label": "Bekijk wat onbekend blijft",
        "to": "c-ander-5-2-ontdekking"
      }
    ]
  },
  "c-ander-5-2-ontdekking": {
    "id": "c-ander-5-2-ontdekking",
    "role": 1,
    "image": "beelden/schoolwoning-avond.webp",
    "title": "De woning in de avond",
    "body": "De historische ontmoeting vond volgens het verslag bij de meester plaats. De afgebeelde woning en het licht zijn reconstructies.",
    "place": "Schoolwoning (bronvergelijking)",
    "options": [
      {
        "label": "Bewaar dit brongegeven",
        "to": "c-ander-verbind-5",
        "clue": {
          "id": "c-ander-kaars",
          "kind": "Brongegeven",
          "text": "De meester sprak bij kaarslicht met een Amerikaan; de exacte woorden zijn niet bewezen."
        }
      }
    ]
  },
  "c-ander-verbind-5": {
    "id": "c-ander-verbind-5",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "Contact krijgt betekenis",
    "body": "Je hebt drie aanwijzingen over ontmoeting, ruil en bronnen. De verhalen van gezinnen en het café heb je nog nodig.",
    "dialogue": true,
    "options": [
      {
        "label": "Neem je logboek mee",
        "to": "c-ander-slot"
      }
    ]
  },
  "c-ander-slot": {
    "id": "c-ander-slot",
    "role": 1,
    "image": "beelden/dorpshart.webp",
    "title": "Andere mensen, andere ervaringen",
    "body": "Naar iemand luisteren kan helpen een beeld van het verleden te vormen, maar het verslag vertelt wat er beschreven is.",
    "place": "Dorpshart",
    "options": [
      {
        "label": "Neem afscheid",
        "to": "c-ander-afscheid"
      }
    ]
  },
  "c-ander-afscheid": {
    "id": "c-ander-afscheid",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "‘Leg de verhalen naast elkaar’",
    "body": "‘Vertel de klas over jouw contact en vraag wat de anderen ontdekten.’",
    "dialogue": true,
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ]
  },
  "d-ander-verbind-4": {
    "id": "d-ander-verbind-4",
    "role": 0,
    "image": "beelden/schoolwoning.webp",
    "title": "Vergelijk twee plekken",
    "body": "Een schoolwoning en een café hebben verschillende functies. Je weet alleen van de eerdere ziekenhuisfunctie van Café Van Hoven.",
    "options": [
      {
        "label": "Kies een bron",
        "to": "d-ander-keuze-5"
      }
    ]
  },
  "d-ander-keuze-5": {
    "id": "d-ander-keuze-5",
    "role": 0,
    "image": "beelden/school-raam.webp",
    "title": "Welke bron vertelt iets over de functie?",
    "body": "Je kunt de schoolfoto onderzoeken of het verslag over de zaal vergelijken met de schildering.",
    "options": [
      {
        "label": "Onderzoek de schoolfoto EV 7097",
        "to": "d-ander-5-1-onderzoek"
      },
      {
        "label": "Onderzoek het verslag over de ziekenhuisfunctie",
        "to": "d-ander-5-2-onderzoek"
      }
    ]
  },
  "d-ander-5-1-onderzoek": {
    "id": "d-ander-5-1-onderzoek",
    "role": 0,
    "image": "beelden/schoolwoning.webp",
    "title": "Bronnotitie: de buitenkant",
    "body": "De foto helpt het gebouw herkennen, niet het gebruik van alle vertrekken op een bepaalde dag.",
    "source": {
      "title": "Schoolfoto EV 7097",
      "text": "De referentiefoto toont het schoolcomplex. De opnamedatum is niet vastgesteld; de precieze toestand in september 1944 is daardoor niet bewezen.",
      "ref": "Projectregister ARCHIEFFOTOREGISTER_R9, A03 (EV 7097)",
      "link": false
    },
    "options": [
      {
        "label": "Vergelijk met het café",
        "to": "d-ander-5-1-ontdekking"
      }
    ]
  },
  "d-ander-5-1-ontdekking": {
    "id": "d-ander-5-1-ontdekking",
    "role": 0,
    "image": "beelden/cafe-deur.webp",
    "title": "Een gebouw herkennen is niet genoeg",
    "body": "De gevel bewijst niet of een zaal voor zorg of als café gebruikt werd.",
    "place": "Café (vergelijking)",
    "options": [
      {
        "label": "Bewaar jouw vergelijking",
        "to": "d-ander-verbind-5",
        "clue": {
          "id": "d-schoolvergelijking",
          "kind": "Bronkritiek",
          "text": "Een gebouwfoto toont een buitenkant, niet de functie van iedere ruimte tijdens de bezetting."
        }
      }
    ]
  },
  "d-ander-5-2-onderzoek": {
    "id": "d-ander-5-2-onderzoek",
    "role": 0,
    "image": "beelden/cafe-bedden.webp",
    "title": "Bronnotitie: de functie van de zaal",
    "body": "Het verslag beschrijft het tijdelijke ziekenhuis. Het beddenplan op de plaat is verbeeld.",
    "source": {
      "title": "De ziekenhuisfunctie",
      "text": "In het verslag staat dat het Duitse leger Café Van Hoven tijdelijk als ziekenhuis gebruikte. De afgebeelde inrichting is niet als exacte inventaris gedocumenteerd. Parafrase.",
      "ref": "Stichting Eijsdens Verleden, De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85.",
      "link": true
    },
    "place": "Café (brononderzoek)",
    "options": [
      {
        "label": "Vergelijk met het gewone café",
        "to": "d-ander-5-2-ontdekking"
      }
    ]
  },
  "d-ander-5-2-ontdekking": {
    "id": "d-ander-5-2-ontdekking",
    "role": 0,
    "image": "beelden/cafe-gewoon.webp",
    "title": "Wat verandert in een gebouw?",
    "body": "De bron laat een verandering van functie zien. De reconstructie helpt bij het voorstellen, maar bewijst geen precieze inrichting.",
    "place": "Café (brononderzoek)",
    "options": [
      {
        "label": "Bewaar jouw vergelijking",
        "to": "d-ander-verbind-5",
        "clue": {
          "id": "d-bronfunctie",
          "kind": "Bronkritiek",
          "text": "De ziekenhuisfunctie is beschreven, maar het beddenplan en de inventaris zijn gereconstrueerd."
        }
      }
    ]
  },
  "d-ander-verbind-5": {
    "id": "d-ander-verbind-5",
    "role": 0,
    "image": "beelden/portret-meisje-reactie.webp",
    "title": "Een vraag over de bewoners",
    "body": "Je hebt de bezetting onderzocht. Wát later in de vrijgekomen cafézaal werd gevonden, is het onderzoek van een klasgenoot.",
    "dialogue": true,
    "options": [
      {
        "label": "Neem je logboek mee",
        "to": "d-ander-slot"
      }
    ]
  },
  "d-ander-slot": {
    "id": "d-ander-slot",
    "role": 0,
    "image": "beelden/dorpshart.webp",
    "title": "Terug in het dorp",
    "body": "Verbind de verandering van een gebouw met de ervaringen van bewoners.",
    "place": "Dorpshart",
    "options": [
      {
        "label": "Neem afscheid",
        "to": "d-ander-afscheid"
      }
    ]
  },
  "d-ander-afscheid": {
    "id": "d-ander-afscheid",
    "role": 0,
    "image": "beelden/portret-meisje.webp",
    "title": "‘Vraag wat er later gebeurde’",
    "body": "‘Misschien weet een klasgenoot wat de caféfamilie na het vertrek aantrof.’",
    "dialogue": true,
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ]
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
const APPROACHES = {
  "school": {
    "image": "beelden/schoolwoning.webp",
    "place": "Schoolwoning",
    "title": "Bij het hek van de schoolwoning",
    "body": "Een meisje kijkt vanuit de omgeving van de school op. Wil je haar verhaal volgen of eerst verder kijken?",
    "choices": [
      {
        "label": "Praat met het meisje",
        "role": 0
      }
    ]
  },
  "cafe": {
    "image": "beelden/cafe-ingang.webp",
    "place": "Café Van Hoven",
    "title": "Bij de cafédeur",
    "body": "Na het vertrek opent de cafébewoonster de deur. Je kunt haar verhaal volgen of terugkijken naar de tijd dat de zaal een andere functie had.",
    "choices": [
      {
        "label": "Praat met de cafébewoonster",
        "role": 1
      },
      {
        "label": "Kijk terug naar de bezetting",
        "approach": "past"
      }
    ]
  },
  "edge": {
    "image": "beelden/dorpsrand.webp",
    "place": "Dorpsrand",
    "title": "Aan de rand van Mesch",
    "body": "Je ziet een gereconstrueerde ontmoeting met een Amerikaan. Wil je onderzoeken hoe de inwoners en Amerikanen contact met elkaar maakten?",
    "choices": [
      {
        "label": "Ontmoet James",
        "role": 2
      }
    ]
  },
  "past": {
    "image": "beelden/cafe-bezetting.webp",
    "place": "Terugblik · bezetting",
    "title": "De cafézaal in de tijd vóór de bevrijding",
    "body": "Het café had tijdens de bezetting een andere functie. Volg het verhaal rond de samengestelde Duitse soldaat. De bezetting en de vrijgekomen zaal zijn verschillende momenten.",
    "choices": [
      {
        "label": "Onderzoek de eerdere functie",
        "role": 3
      }
    ],
    "back": "cafe"
  }
};

// Verbeelde gesprekken. De leerling kiest wat de tweede persoon te horen krijgt.
const talks73={
 'a-4-1':['Je haalt James in','‘Hé, je komt me achterna! Ik zag alleen de buitenkant van dat huis. Wat viel jou op?’',
 ['De ramen. Kon je ons zien?','james-tafel','Aan tafel met James','‘Vanaf de weg zag ik de ramen wel. Jou zag ik pas hier aan tafel. Kon jij mij van binnenuit herkennen?’'],
 ['De trap. We hoorden iemand lopen.','school-trap','Voetstappen','‘Ik was buiten. Ik kan je niet vertellen van wie die stappen waren. Kon je horen of ze dichterbij kwamen?’']],
 'a-4-2':['Bij de cafédeur','‘Je bleef bij mij. Die soldaat is de hoek al om. Wat wil je nog weten?’',
 ['Ik wil weten wat jij vanaf hier zag.','portret-cafebewoonster','Een stukje straat','‘De mensen vlak voor mijn deur. Van wie er binnen bij de school zat, wist ik niks. Jij wel?’'],
 ['Wat gebeurt er achter de deur?','venster','Aan de andere kant','‘We maken de zaal klaar voor onze gasten. Zag je vanaf de straat hoeveel werk er nog ligt?’']],
 'b-4-1':['James wacht buiten','‘Daar ben je. Van de straat leek het een gewoon café. Wat heb jij binnen gevonden?’',
 ['Kijk eens naar de ingang.','cafe-ingang','Een gewone ingang','‘Ik zou hier zo naar binnen lopen voor een kop koffie. Waaraan had ik moeten zien wat hier gebeurd is?’'],
 ['Er lagen scharen en verband.','b-verband','Wat achterbleef','‘Verband? Dan snap ik waarom je bleef kijken. Heeft iemand je verteld waarvoor de zaal is gebruikt?’']],
 'b-4-2':['Een stem bij de school','‘Ik zag je uit het café komen. Mag ik iets vragen? Kun je daar alweer gewoon naar binnen?’',
 ['Wat zou jij daar als eerste doen?','portret-meisje','Een vertrouwde plek','‘Kijken of ik op mijn oude plek kan zitten. Staan de tafels er al?’'],
 ['Er lagen nog spullen. Wat denk jij dat dit is?','b-schaar','Een schaar','‘Zo een hebben we thuis ook. Waarom keek je daar zo lang naar? Lag er nog iets bij?’']],
 'c-4-1':['Ze komt naar de deur','‘Dank je dat je wachtte. Ik wil je iets vertellen. Er bleef een Amerikaan bij ons slapen.’',
 ['Was dat de man die ik net sprak?','schoolwoning-avond','Een gast in huis','‘Je bedoelt James? Dat weet ik niet. Ik zei alleen dat er iemand bleef slapen.’'],
 ['En waar sliepen jullie zelf?','school-kelder','Een verdieping lager','‘Wij gingen weer naar de kelder. Gek hè, dat je naar onze gast vroeg en bijna vergat waar wij waren?’']],
 'c-4-2':['De vrouw maakt plaats','‘Fijn dat je komt helpen. Als er straks iemand binnenkomt die mijn taal niet spreekt, wat moet ik dan doen?’',
 ['Zeg eens wat je wilt vragen.','portret-cafebewoonster','De eerste woorden','‘Gewoon… of hij iets wil drinken. Maar als hij knikt, hoe weet ik dan of hij me begrepen heeft?’'],
 ['Laat het zien met een kopje.','kopje','Een gebaar','‘Dus ik houd dit omhoog en wacht even? Ja, dat durf ik wel. Wat zou jij doen als hij zijn hoofd schudt?’']],
 'd-4-1':['De vrouw stroopt haar mouwen op','‘Goed dat je er bent. Ik wil de zaal terug zoals die was. Waar beginnen we?’',
 ['Wijs aan waar de tafels stonden.','cafe-gewoon','De oude indeling','‘Daar, met ruimte om erlangs te lopen. In gedachten zie ik de vaste gasten alweer zitten.’'],
 ['Laat me zien wat er nog weg moet.','cafe-opruimen','Eerst opruimen','‘Zie je wat er nog ligt? Voor ik de eerste gast binnenlaat, wil ik dat alles hier schoon is.’']],
 'd-4-2':['Bij het schoolhuis','‘Je keek net bij het café naar binnen. Dacht je dat je bij ons ook alles vanaf de straat kon zien?’',
 ['Wat heb ik gemist?','portret-meisje','Uit het zicht','‘Ons! We zaten beneden. Als ik jou niet kon zien, kon jij mij dan wel zien?’'],
 ['Laat me kijken vanaf jouw kant.','school-raam','Van binnen naar buiten','‘Ga maar bij het raam staan. Nu zie je de straat. Maar kun je vanaf daar ook zien wat er beneden gebeurt?’']]
};
for(const [prefix,[title,body,...branches]] of Object.entries(talks73)){
 const ask=SCENES[prefix+'-onderzoek'],base=SCENES[prefix+'-ontdekking'];
 Object.assign(ask,{title,body,dialogue:true,context:'Verbeeld gesprek'});
 ask.options=branches.map(([label,pic,title,body],n)=>{
  const id=n?prefix+'-reactie':base.id;
  SCENES[id]={...base,id,title,body,context:'Verbeeld gesprek',dialogue:true,reply:true,image:'beelden/'+pic+'.webp',options:[{label:'Samen verder',to:base.options[0].to}]};
  return {label,to:id}
 })
}

// V78. Wissel overzicht, detail en gesprek af.
for(const [id,picture] of Object.entries({
 'a-keuze-2':'a-kier','a-verbind-3':'portret-meisje',
 'a-ander-5-2-onderzoek':'cafe-bevrijding',
 'b-verbind-1':'portret-cafebewoonster','b-keuze-2':'cafe-ruimte-herstel',
 'b-verbind-3':'portret-cafebewoonster','b-verbind-5':'cafe-ingang',
 'd-verbind-1':'d-kast','d-verbind-2':'portret-duitse-soldaat',
 'd-3-2-onderzoek':'d-stoelen','d-verbind-5':'cafe-ingang'
})) SCENES[id].image='beelden/'+picture+'.webp';

// V80 — per scène een vast beeld, ook na opnieuw openen.
for(const [id,pic] of Object.entries({
 "a-verbind-1": "stoep",
 "a-verbind-2": "a-kier",
 "a-verbind-3": "keuken",
 "a-2-1-ontdekking": "school-trap",
 "a-2-2-ontdekking": "stoep",
 "a-3-2-onderzoek": "portret-meisje",
 "a-3-2-ontdekking": "a-nacht",
 "a-4-1-reactie": "gang",
 "a-4-1-ontdekking": "schoolwoning",
 "a-5-1-onderzoek": "venster",
 "a-5-1-ontdekking": "luisteren",
 "a-5-2-onderzoek": "a-avondraam",
 "a-5-2-ontdekking": "luisteren",
 "a-verbind-5": "schoolwoning-avond",
 "a-ander-keuze-5": "dorpsrand",
 "a-ander-verbind-5": "drempel",
 "a-ander-5-1-ontdekking": "school-raam",
 "a-ander-5-2-ontdekking": "cafe-gewoon",
 "b-verbind-1": "sorteren",
 "b-verbind-3": "drempel",
 "b-keuze-2": "borstel",
 "b-2-2-ontdekking": "servies",
 "b-3-2-onderzoek": "tafel",
 "b-3-1-ontdekking": "langs-de-huizen",
 "b-4-1-ontdekking": "cafe-deur",
 "b-5-1-onderzoek": "wasbekken",
 "b-5-2-onderzoek": "toog",
 "b-verbind-5": "cafe-ruimte-herstel",
 "b-ander-5-1-ontdekking": "vertrek",
 "b-ander-5-2-ontdekking": "toog",
 "b-ander-keuze-5": "stoep",
 "c-keuze-1": "gebaar",
 "c-1-2-onderzoek": "schets",
 "c-1-2-ontdekking": "aan-de-weg",
 "c-2-2-ontdekking": "uitwisseling",
 "c-keuze-3": "briefpapier",
 "c-3-1-ontdekking": "uitwisseling",
 "c-3-2-onderzoek": "portret-james-binnen",
 "c-verbind-3": "stoep",
 "c-4-1-onderzoek": "keuken",
 "c-5-1-ontdekking": "schoolwoning",
 "c-5-2-ontdekking": "aan-de-weg",
 "c-ander-verbind-5": "toog",
 "c-ander-keuze-5": "gebaar",
 "c-ander-5-1-ontdekking": "c-kaars",
 "d-keuze-1": "toog",
 "d-1-2-ontdekking": "water",
 "d-2-1-onderzoek": "doorgang",
 "d-2-1-ontdekking": "linnen",
 "d-2-2-ontdekking": "linnen",
 "d-keuze-3": "doorgang",
 "d-3-1-ontdekking": "cafe-zorg-detail",
 "d-3-2-ontdekking": "servies",
 "d-verbind-3": "vertrek",
 "d-4-1-ontdekking": "tafel",
 "d-4-2-onderzoek": "stoep",
 "d-verbind-4": "dorpsstraat",
 "d-keuze-5": "langs-de-huizen",
 "d-5-1-ontdekking": "cafe-gewoon",
 "d-5-2-onderzoek": "linnen",
 "d-verbind-5": "cafe-ruimte-herstel",
 "d-ander-5-2-onderzoek": "water",
 "d-ander-5-2-ontdekking": "toog",
 "a-keuze-5": "bij-de-muur",
 "a-ander-5-1-onderzoek": "schoolwoning-avond",
 "a-verbind-4": "schets",
 "b-keuze-5": "vertrek",
 "b-ander-5-1-onderzoek": "wasbekken",
 "c-4-2-ontdekking": "drempel",
 "c-1-1-onderzoek": "bij-de-muur",
 "d-5-1-onderzoek": "cafe-bezetting",
 "d-1-1-ontdekking": "cafe-bezetting",
 "d-4-1-reactie": "borstel",
 "d-3-2-onderzoek": "b-verband",
 "a-afscheid": "portret-james-binnen",
 "a-1-1-ontdekking": "kelderlicht",
 "a-slot": "dorpsstraat",
 "b-5-1-ontdekking": "linnen",
 "b-5-2-ontdekking": "cafe-gewoon",
 "b-afscheid": "portret-james-binnen",
 "b-verbind-4": "drempel",
 "d-slot": "uit-de-menigte",
 "d-ander-slot": "langs-de-huizen",
 "d-4-1-onderzoek": "drempel",
 "d-verbind-1": "portret-duitse-soldaat",
 "d-welcome": "portret-duitse-soldaat",
 "d-verbind-2": "wasbekken",
 "d-3-1-onderzoek": "d-kast",
 "a-ander-slot": "dorpsstraat",
 "a-2-2-onderzoek": "school-trap",
 "a-keuze-2": "gang",
 "a-1-2-ontdekking": "aan-de-weg",
 "a-4-2-reactie": "cafe-ruimte-herstel",
 "c-4-2-reactie": "b-kopje"
})) SCENES[id].image="beelden/"+pic+".webp";
Object.assign(APPROACHES.school,{image:'beelden/stoep.webp',title:'Bij het raam van de schoolwoning',body:'Een meisje tuurt naar de straat. Loop je naar het hek om haar verhaal te horen?'});
APPROACHES.cafe.image='beelden/drempel.webp';
APPROACHES.edge.image='beelden/aan-de-weg.webp';
APPROACHES.past.image='beelden/cafe-bedden.webp';
SCENES["d-keuze-4"].image="beelden/dorpsstraat.webp";
for(const [id,pic] of Object.entries({
 "a-1-1-onderzoek": "treden",
 "a-2-1-onderzoek": "dekens",
 "a-3-1-onderzoek": "avonddeur",
 "a-ander-keuze-5": "muurhaak",
 "a-ander-afscheid": "toog",
 "a-ander-5-2-onderzoek": "cafe-bezetting",
 "a-verbind-4": "briefpapier",
 "b-1-1-ontdekking": "opbergen",
 "b-1-2-ontdekking": "cafe-verzorging",
 "b-verbind-2": "cafe-bezetting",
 "b-keuze-3": "d-stoelen",
 "b-verbind-4": "drempel",
 "b-ander-slot": "schoolwoning-avond",
 "b-ander-afscheid": "gang",
 "b-5-2-ontdekking": "muurhaak",
 "c-4-1-reactie": "treden",
 "c-4-1-ontdekking": "avonddeur",
 "c-5-1-ontdekking": "school-raam",
 "c-5-2-ontdekking": "gang",
 "c-afscheid": "dekens",
 "c-slot": "dorpsstraat",
 "c-ander-slot": "dorpsstraat",
 "c-ander-keuze-5": "buitenbank",
 "c-ander-5-1-onderzoek": "vouw",
 "c-3-2-onderzoek": "portret-james-afscheid",
 "c-3-1-ontdekking": "portret-james-afscheid",
 "d-verbind-1": "muurhaak",
 "d-keuze-3": "opbergen",
 "d-5-1-ontdekking": "buitenbank",
 "d-5-2-onderzoek": "linnen",
 "d-5-2-ontdekking": "buitenbank",
 "d-ander-5-1-ontdekking": "buitenbank",
 "d-ander-verbind-4": "gang",
 "d-ander-keuze-5": "schoolwoning-avond",
 "d-ander-5-2-ontdekking": "tafel",
 "d-ander-afscheid": "avonddeur",
 "a-2-2-ontdekking": "stoep",
 "a-verbind-5": "schoolwoning-avond",
 "a-4-1-reactie": "portret-james-afscheid",
 "a-4-1-ontdekking": "james-tafel",
 "a-5-2-onderzoek": "a-avondraam",
 "d-1-2-ontdekking": "bedrand",
 "b-slot": "dorpsstraat",
 "b-verbind-3": "buitenbank",
 "d-1-1-ontdekking": "bedrand",
 "d-2-1-ontdekking": "water",
 "d-2-2-ontdekking": "water",
 "d-5-1-onderzoek": "cafe-bezetting",
 "d-ander-5-2-onderzoek": "linnen",
 "a-3-2-onderzoek": "portret-meisje-afscheid",
 "a-verbind-1": "buitenbank",
 "d-4-2-reactie": "school-raam",
 "d-3-1-ontdekking": "b-verband"
})) SCENES[id].image="beelden/"+pic+".webp";

// V82 – elke onderzoeksroute heeft een eigen reeks van dertig beelden.
for(const [id,pic] of Object.entries({
 "a-verbind-1": "hek",
 "a-3-1-onderzoek": "lamp",
 "a-3-2-onderzoek": "zijkant",
 "a-5-1-onderzoek": "a-avondraam",
 "a-5-2-onderzoek": "schoolwoning-avond",
 "a-verbind-5": "portret-meisje-afscheid",
 "a-ander-5-1-ontdekking": "a-avondraam",
 "a-ander-verbind-4": "dorpel",
 "b-4-1-ontdekking": "dorpel",
 "b-ander-5-2-onderzoek": "dorpel",
 "b-4-1-reactie": "sporen",
 "b-4-2-reactie": "sporen",
 "b-ander-verbind-5": "zijkant",
 "c-4-1-ontdekking": "lamp",
 "c-2-1-ontdekking": "uitwisseling",
 "c-2-1-onderzoek": "inktvinger",
 "c-2-2-onderzoek": "ruiltafel",
 "d-ander-afscheid": "lamp",
 "d-ander-verbind-5": "zijkant",
 "d-1-1-onderzoek": "bankje",
 "d-3-2-ontdekking": "sporen",
 "d-keuze-2": "zorgpad",
 "c-ander-5-1-ontdekking": "post",
 "c-keuze-5": "zijkant",
 "a-4-2-reactie": "cafe-deur",
 "a-ander-keuze-5": "cafe-ruimte-herstel",
 "a-ander-afscheid": "muurhaak",
 "a-verbind-4": "post",
 "b-1-2-ontdekking": "cafe-verzorging",
 "b-1-1-ontdekking": "cafe-zorg-detail",
 "b-keuze-1": "opbergen",
 "a-1-2-onderzoek": "gordijn",
 "a-4-1-reactie": "briefpapier",
 "c-2-2-ontdekking": "uitwisseling"
})) SCENES[id].image='beelden/'+pic+'.webp';
Object.assign(APPROACHES.cafe,{image:'beelden/cafe-deur.webp',title:'Net over de drempel',body:'De vrouw kijkt op van haar werk. Achter haar schuiven mensen met stoelen. Vraag je haar wat ze doet of kijk je eerst terug naar de bezetting?'});
SCENES['c-1-2-ontdekking'].image='beelden/schoolwoning.webp';
APPROACHES.past.image='beelden/cafe-zorg-detail.webp';
SCENES['d-2-2-onderzoek'].image='beelden/sporen.webp';
SCENES['d-3-2-ontdekking'].image='beelden/d-kast.webp';
