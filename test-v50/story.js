/* Mesch 1944 V50 — continuïteit van de cafézaal, V44 verhaallogica behouden. */
const ROLES = [
  {
    "name": "Het meisje",
    "where": "Schoolwoning",
    "image": "beelden/portret-meisje.webp",
    "pair": 2,
    "question": "Wat heeft een klasgenoot ontdekt over de Amerikaanse gast of het contact met de meester?"
  },
  {
    "name": "De cafébewoonster",
    "where": "Café Van Hoven",
    "image": "beelden/portret-cafebewoonster.webp",
    "pair": 3,
    "question": "Wat weet een klasgenoot over de eerdere functie van de cafézaal?"
  },
  {
    "name": "James",
    "where": "Bij de school",
    "image": "beelden/portret-james.webp",
    "pair": 0,
    "question": "Wat heeft een klasgenoot ontdekt over het gezin van de meester?"
  },
  {
    "name": "De Duitse soldaat",
    "where": "De cafézaal",
    "image": "beelden/portret-duitse-soldaat.webp",
    "pair": 1,
    "question": "Welke aanwijzing vond een klasgenoot in het café nadat de zaal weer vrijkwam?"
  }
];
const SCENES = {
  "a-intro": {
    "id": "a-intro",
    "role": 0,
    "image": "beelden/schoolwoning.webp",
    "title": "Bij de schoolwoning",
    "body": "Bij het hek van de schoolwoning kijkt een meisje op. ‘Kom maar dichterbij.’",
    "options": [
      {
        "label": "Loop naar het meisje",
        "to": "a-talk"
      }
    ],
    "hotspots": [
      {
        "option": 0,
        "x": 30,
        "y": 64,
        "label": "Naar het meisje",
        "icon": "talk"
      }
    ]
  },
  "a-talk": {
    "id": "a-talk",
    "role": 0,
    "image": "beelden/portret-meisje.webp",
    "title": "‘Hoor jij dat ook?’",
    "body": "‘Kom maar dichterbij. Als je stil bent, hoor je soms wat er boven gebeurt. Maar ik kan niet door de muren kijken. Wat zou jij willen weten?’",
    "options": [
      {
        "label": "Waarom blijven jullie bij elkaar?",
        "to": "a-talk-antwoord-1"
      },
      {
        "label": "Wat kun je vanuit het huis horen?",
        "to": "a-talk-antwoord-2"
      }
    ],
    "dialogue": true
  },
  "a-cross": {
    "id": "a-cross",
    "role": 0,
    "image": "beelden/school-raam.webp",
    "title": "Bij het raam",
    "body": "‘Kijk, vanuit dit raam zie je een stukje straat. Of zullen we bij de trap luisteren?’",
    "options": [
      {
        "label": "Luister bij de trap",
        "to": "a-stairs"
      },
      {
        "label": "Kijk naar buiten",
        "to": "a-street"
      }
    ],
    "hotspots": [
      {
        "option": 1,
        "x": 41,
        "y": 37,
        "label": "Raam",
        "icon": "search"
      }
    ]
  },
  "a-stairs": {
    "id": "a-stairs",
    "role": 0,
    "image": "beelden/school-trap.webp",
    "title": "Licht bij de trap",
    "body": "De trap is donker. Boven klinkt gekraak. Je ziet een smalle lichtstreep, maar geen gezicht.",
    "options": [
      {
        "label": "Blijf dicht bij de familie",
        "to": "a-cover"
      }
    ],
    "sound": "steps"
  },
  "a-cover": {
    "id": "a-cover",
    "role": 0,
    "image": "beelden/school-kelder.webp",
    "title": "Onder de deken",
    "body": "‘Hoor jij iemand? Hoe kunnen we meer te weten komen zonder te gokken wie het is?’",
    "options": [
      {
        "label": "Ik hoor alleen voetstappen.",
        "to": "a-stair-end",
        "clue": {
          "id": "a-audio",
          "kind": "Waarneming",
          "text": "Ik hoorde voetstappen; het geluid vertelt niet wie er loopt."
        }
      },
      {
        "label": "Ik wil kijken of er licht door de deur valt.",
        "to": "a-stair-end-anders",
        "clue": {
          "id": "a-light",
          "kind": "Waarneming in de reconstructie",
          "text": "Een lichtstreep bij de trap toont geen gezicht; je kunt er geen identiteit uit afleiden."
        }
      }
    ]
  },
  "a-stair-end": {
    "id": "a-stair-end",
    "role": 0,
    "image": "../test-v36/a-kier.webp",
    "title": "Een streep licht",
    "body": "‘Precies. Aan het geluid alleen weten we nog niet wie er loopt.’ Door de kier zie je een beetje licht, maar geen gezicht.",
    "options": [
      {
        "label": "Ga met het meisje mee",
        "to": "a-return"
      }
    ]
  },
  "a-street": {
    "id": "a-street",
    "role": 0,
    "image": "beelden/school-eerste-contact.webp",
    "title": "De straat komt in beeld",
    "body": "Buiten staan mensen bij elkaar. Op deze verbeelde plaat kun je iets van hun houding en omgeving zien. Dat is meer dan alleen een geluid.",
    "options": [
      {
        "label": "Kijk naar de mensen",
        "to": "a-neighbors"
      }
    ]
  },
  "a-neighbors": {
    "id": "a-neighbors",
    "role": 0,
    "image": "beelden/dorpshart.webp",
    "title": "Mensen op straat",
    "body": "‘Er staan mensen op straat. Wat wil je over hen weten?’",
    "options": [
      {
        "label": "Ik tel wie er buiten staat.",
        "to": "a-view-end",
        "clue": {
          "id": "a-view",
          "kind": "Waarneming",
          "text": "Ik zag mensen op straat; hun gedachten en gevoelens zijn niet zeker."
        }
      },
      {
        "label": "Ik wil weten of de mensen blij zijn.",
        "to": "a-view-end-anders",
        "clue": {
          "id": "a-feeling",
          "kind": "Interpretatie",
          "text": "Een houding of gezicht in een reconstructie is geen bewijs voor iemands gevoelens."
        }
      }
    ]
  },
  "a-view-end": {
    "id": "a-view-end",
    "role": 0,
    "image": "../test-v37/a-avondraam.webp",
    "title": "Van binnen naar buiten",
    "body": "‘Je kunt zien dat er mensen buiten staan. Maar niet alles wat er met hen gebeurt, zie je vanuit dit raam.’",
    "options": [
      {
        "label": "Ga terug naar haar",
        "to": "a-return"
      }
    ]
  },
  "a-return": {
    "id": "a-return",
    "role": 0,
    "image": "beelden/portret-meisje-reactie.webp",
    "title": "Een nieuwe vraag",
    "body": "‘Later bleven we die nacht opnieuw in de kelder. Waarom precies, weten we niet. Wil je uitzoeken hoe de meester de Amerikanen ontmoette?’",
    "options": [
      {
        "label": "Kijk naar de kelder",
        "to": "a-night"
      }
    ],
    "dialogue": true
  },
  "a-night": {
    "id": "a-night",
    "role": 0,
    "image": "../test-v36/a-nacht.webp",
    "title": "Beneden",
    "body": "Het gezin van meester Warnier bracht de nacht opnieuw in de kelder door. Waarom precies staat niet vast.",
    "options": [
      {
        "label": "Zoek uit hoe de ontmoeting verliep",
        "to": "ac-path",
        "clue": {
          "id": "a-family",
          "kind": "Brongegeven",
          "text": "Het gezin van meester Warnier bracht die nacht opnieuw in de kelder door. De reden staat niet vast."
        }
      }
    ]
  },
  "ac-path": {
    "id": "ac-path",
    "role": 2,
    "image": "beelden/dorpsrand.webp",
    "title": "Naar de boomgaard",
    "body": "Je kijkt terug op het contact met de Amerikanen. Bij de school staat een Amerikaanse soldaat. Hij kijkt op als je dichterbij komt.",
    "options": [
      {
        "label": "Praat met James",
        "to": "ac-talk"
      }
    ],
    "context": "Terugblik op het contact"
  },
  "ac-talk": {
    "id": "ac-talk",
    "role": 2,
    "image": "beelden/portret-james.webp",
    "title": "‘Hi! Begrijp je me?’",
    "body": "{handoff} ‘Hoe zou jij contact maken als je niet dezelfde taal spreekt?’",
    "options": [
      {
        "label": "Ik probeer met mijn handen iets duidelijk te maken.",
        "to": "ac-talk-reactie-1"
      },
      {
        "label": "Ik wil iets zien dat mensen uitwisselden.",
        "to": "ac-talk-reactie-2"
      }
    ],
    "dialogue": true,
    "context": "Terugblik op het contact"
  },
  "ac-hand": {
    "id": "ac-hand",
    "role": 2,
    "image": "beelden/dorpshart.webp",
    "title": "Een handdruk",
    "body": "Een gebaar kan helpen om iemand welkom te heten. De precieze handdruk op deze plaat is verzonnen.",
    "options": [
      {
        "label": "Ga verder",
        "to": "ac-next",
        "clue": {
          "id": "ac-gesture",
          "kind": "Interpretatie",
          "text": "Een gebaar kan mensen helpen elkaar te begrijpen; deze handdruk is een reconstructie."
        }
      }
    ],
    "context": "Terugblik op het contact"
  },
  "ac-ink": {
    "id": "ac-ink",
    "role": 2,
    "image": "../test-v35/brief.webp",
    "title": "Inkt en papier",
    "body": "In het verslag staat dat een Amerikaan inkt ruilde tegen sigaretten bij de meester. Er is geen bewijs dat James deze man was.",
    "options": [
      {
        "label": "Ga verder",
        "to": "ac-next",
        "clue": {
          "id": "ac-ink",
          "kind": "Brongegeven",
          "text": "Een Amerikaan ruilde sigaretten voor inkt bij de meester; James is bedacht."
        }
      }
    ],
    "context": "Terugblik op het contact"
  },
  "ac-next": {
    "id": "ac-next",
    "role": 2,
    "image": "beelden/meester-ontmoeting.webp",
    "title": "Een ontmoeting bij de heg",
    "body": "De meester schreef over contact met Amerikanen. Veel details van de ontmoeting zijn niet bekend. Je kent nu twee perspectieven, maar nog niet het hele verhaal.",
    "options": [
      {
        "label": "Neem afscheid",
        "to": "ac-end"
      }
    ],
    "context": "Terugblik op het contact"
  },
  "ac-end": {
    "id": "ac-end",
    "role": 2,
    "image": "beelden/portret-james.webp",
    "title": "‘Vertel me wat anderen zagen’",
    "body": "‘You have a part of the story.’ James wijst terug naar de huizen. ‘Vraag ook wat de andere kinderen hebben ontdekt.’",
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ],
    "dialogue": true,
    "context": "Terugblik op het contact"
  },
  "b-intro": {
    "id": "b-intro",
    "role": 1,
    "image": "beelden/cafe-ingang.webp",
    "title": "Café Van Hoven",
    "body": "De vrouw bij Café Van Hoven houdt de deur open en praat met een buurvrouw. ‘Kom eens kijken. Zo zag onze zaal er vroeger niet uit.’",
    "options": [
      {
        "label": "Loop naar binnen",
        "to": "b-talk"
      }
    ]
  },
  "b-talk": {
    "id": "b-talk",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "‘Kijk eens wat hier ligt…’",
    "body": "‘Vroeger kwamen mensen hier voor een praatje. Nu is de zaal anders dan ik haar ken. Wil je eerst horen wat er met de spullen gebeurde, of wil je weten hoe we weer konden beginnen?’",
    "options": [
      {
        "label": "Wat troffen jullie aan?",
        "to": "b-talk-antwoord-1"
      },
      {
        "label": "Hoe konden jullie weer beginnen?",
        "to": "b-talk-antwoord-2"
      }
    ],
    "dialogue": true
  },
  "b-choice": {
    "id": "b-choice",
    "role": 1,
    "image": "beelden/cafe-deur.webp",
    "title": "De deur gaat open",
    "body": "‘Kijk rond. Wat valt je het eerst op? Onderzoek de spullen op tafel of kijk naar de zaal achterin.’",
    "options": [
      {
        "label": "Onderzoek de spullen op tafel",
        "to": "b-band"
      },
      {
        "label": "Kijk naar de hele zaal",
        "to": "b-room"
      }
    ],
    "hotspots": [
      {
        "option": 0,
        "x": 48,
        "y": 66,
        "label": "Spullen op tafel",
        "icon": "search"
      },
      {
        "option": 1,
        "x": 53,
        "y": 40,
        "label": "De zaal",
        "icon": "search"
      }
    ]
  },
  "b-band": {
    "id": "b-band",
    "role": 1,
    "image": "../test-v36/b-verband.webp",
    "title": "Een rol verband",
    "body": "Verband is een alledaags voorwerp, maar rollen ervan in een café kunnen wijzen op verzorging.",
    "options": [
      {
        "label": "Bekijk het volgende spoor",
        "to": "b-scissors"
      }
    ],
    "hotspots": [
      {
        "option": 0,
        "x": 28,
        "y": 58,
        "label": "Verband",
        "icon": "search"
      }
    ]
  },
  "b-scissors": {
    "id": "b-scissors",
    "role": 1,
    "image": "../test-v36/b-schaar.webp",
    "title": "Een schaar",
    "body": "‘Een schaar alleen kan van alles betekenen. Waar wil je naar kijken?’",
    "options": [
      {
        "label": "Ik onderzoek de schaar en het verband samen.",
        "to": "b-clean-a",
        "clue": {
          "id": "b-objects",
          "kind": "Brongegeven",
          "text": "Na het vertrek vond de caféfamilie onder meer scharen en verband; dat past bij verzorging."
        }
      },
      {
        "label": "Ik kijk vooral naar het verband.",
        "to": "b-clean-a-anders",
        "clue": {
          "id": "b-bandage",
          "kind": "Brongegeven",
          "text": "De caféfamilie trof na het vertrek ook verband aan; de bron helpt het voorwerp te duiden."
        }
      }
    ],
    "hotspots": [
      {
        "option": 0,
        "x": 25,
        "y": 59,
        "label": "Schaar en verband",
        "icon": "search"
      },
      {
        "option": 1,
        "x": 38,
        "y": 43,
        "label": "Verband",
        "icon": "search"
      }
    ]
  },
  "b-clean-a": {
    "id": "b-clean-a",
    "role": 1,
    "image": "beelden/cafe-opruimen.webp",
    "title": "Schoonmaken",
    "body": "‘Scharen én verband, dat past bij verzorging. Maar laten we ook kijken wat er met de rest van de zaal gebeurde.’",
    "options": [
      {
        "label": "Ga naar de bewoonster",
        "to": "b-return"
      }
    ]
  },
  "b-room": {
    "id": "b-room",
    "role": 1,
    "image": "beelden/cafe-ruimte-herstel.webp",
    "title": "Een andere zaal",
    "body": "Vergelijk de ruimte met een gewoon café. Op deze reconstructie is de inrichting veranderd. Kijk welke plek voor gasten ontbreekt.",
    "options": [
      {
        "label": "Bekijk de meubels",
        "to": "b-chair"
      }
    ]
  },
  "b-chair": {
    "id": "b-chair",
    "role": 1,
    "image": "../test-v36/d-stoelen.webp",
    "title": "Stoelen aan de kant",
    "body": "‘Wat zou je het meest missen als je deze zaal niet meer als café kon gebruiken?’",
    "options": [
      {
        "label": "Ik kijk waar de bezoekers konden zitten.",
        "to": "b-clean-b",
        "clue": {
          "id": "b-space",
          "kind": "Interpretatie",
          "text": "De veranderde inrichting laat zien dat het dagelijks gebruik van het café onderbroken was."
        }
      },
      {
        "label": "Ik zoek naar de vertrouwde spullen.",
        "to": "b-clean-b-anders",
        "clue": {
          "id": "b-belongings",
          "kind": "Interpretatie",
          "text": "Het gewone gebruik van de zaal werd onderbroken; de precieze opstelling van de meubels is niet bekend."
        }
      }
    ],
    "hotspots": [
      {
        "option": 0,
        "x": 34,
        "y": 54,
        "label": "Stoelen",
        "icon": "search"
      },
      {
        "option": 1,
        "x": 56,
        "y": 23,
        "label": "Servies",
        "icon": "search"
      }
    ]
  },
  "b-clean-b": {
    "id": "b-clean-b",
    "role": 1,
    "image": "beelden/cafe-opruimen.webp",
    "title": "Ruimte voor bezoekers",
    "body": "‘Ja, ruimte om mensen te ontvangen.’ Op de geschilderde reconstructie zie je hoe de zaal weer bruikbaar gemaakt kon worden.",
    "options": [
      {
        "label": "Ga terug",
        "to": "b-return"
      }
    ]
  },
  "b-return": {
    "id": "b-return",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "‘Waarom stond alles anders?’",
    "body": "‘Je hebt gezien wat er met onze zaal gebeurde. Maar hoe zag het eruit in de tijd dat de zaal als zorgplek werd gebruikt? Laten we terugkijken.’",
    "options": [
      {
        "label": "Kijk nog één keer op tafel",
        "to": "b-cup"
      }
    ],
    "dialogue": true
  },
  "b-cup": {
    "id": "b-cup",
    "role": 1,
    "image": "../test-v36/b-kopje.webp",
    "title": "Een gewone cafétafel",
    "body": "Een kopje herinnert aan het gewone leven. Na de bezetting wilden bewoners hun ruimte weer gebruiken. Tik op het kopje om terug te kijken naar de eerdere situatie.",
    "options": [
      {
        "label": "Bekijk de eerdere situatie",
        "to": "bd-path",
        "clue": {
          "id": "b-recovery",
          "kind": "Context",
          "text": "Na het vertrek begon de caféfamilie aan het opruimen en herstellen van haar vertrouwde ruimte."
        }
      }
    ],
    "hotspots": [
      {
        "option": 0,
        "x": 20,
        "y": 72,
        "label": "Kopje: eerdere situatie",
        "icon": "search"
      }
    ]
  },
  "bd-path": {
    "id": "bd-path",
    "role": 3,
    "image": "beelden/cafe-gewoon.webp",
    "title": "Een terugblik: de cafézaal",
    "body": "Je kijkt terug naar de gewone cafézaal. De bewoners gebruikten de ruimte eerder als café. Tijdens de bezetting veranderde de functie: het werd tijdelijk een plek voor verzorging.",
    "options": [
      {
        "label": "Kijk de zaal in",
        "to": "bd-talk"
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "bd-talk": {
    "id": "bd-talk",
    "role": 3,
    "image": "beelden/portret-duitse-soldaat.webp",
    "title": "De zaal kreeg een andere functie",
    "body": "{handoff} De afgebeelde soldaat is een samengesteld personage. Welke sporen van het vroegere gebruik kun je vinden?",
    "options": [
      {
        "label": "Ik wil de plek voor verzorging zien.",
        "to": "bd-talk-reactie-1"
      },
      {
        "label": "Ik wil weten wat er met de gewone spullen gebeurde.",
        "to": "bd-talk-reactie-2"
      }
    ],
    "dialogue": true,
    "context": "Verbeelde terugblik"
  },
  "bd-care": {
    "id": "bd-care",
    "role": 3,
    "image": "beelden/cafe-zorg-detail.webp",
    "title": "Een plek voor verzorging",
    "body": "De zaal diende als tijdelijk ziekenhuis. De specifieke afgebeelde voorwerpen en personen zijn verbeeld.",
    "options": [
      {
        "label": "Ga verder",
        "to": "bd-next",
        "clue": {
          "id": "bd-care",
          "kind": "Brongegeven",
          "text": "Het Duitse leger gebruikte café Van Hoven als tijdelijk ziekenhuis."
        }
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "bd-cabinet": {
    "id": "bd-cabinet",
    "role": 3,
    "image": "../test-v36/d-kast.webp",
    "title": "Spullen die moesten wijken",
    "body": "De gewone functie van het café kon niet tegelijk blijven bestaan. Je ziet een verbeelde inrichting, niet de exacte inventaris.",
    "options": [
      {
        "label": "Ga verder",
        "to": "bd-next",
        "clue": {
          "id": "bd-ordinary",
          "kind": "Interpretatie",
          "text": "De inrichting geeft een mogelijke indruk van hoe verzorging het gewone gebruik van de zaal verdrong."
        }
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "bd-next": {
    "id": "bd-next",
    "role": 3,
    "image": "beelden/cafe-verzorging.webp",
    "title": "De zaal in een andere rol",
    "body": "Het tijdelijke gebruik als ziekenhuis en het latere opruimen horen bij dezelfde geschiedenis, maar niet bij hetzelfde moment. De personen en handelingen op deze plaat zijn verbeeld.",
    "options": [
      {
        "label": "Rond de terugblik af",
        "to": "bd-end"
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "bd-end": {
    "id": "bd-end",
    "role": 1,
    "image": "beelden/cafe-bevrijding.webp",
    "title": "Weer buiten",
    "body": "Je staat weer buiten. De cafézaal heeft een geschiedenis die je aan de andere kinderen kunt vertellen.",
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
    "title": "Tussen de fruitbomen",
    "body": "Tussen de fruitbomen staat een Amerikaanse soldaat. Hij groet je en wijst naar de huizen.",
    "options": [
      {
        "label": "Groet hem",
        "to": "c-talk"
      }
    ]
  },
  "c-talk": {
    "id": "c-talk",
    "role": 2,
    "image": "beelden/portret-james.webp",
    "title": "‘Hello!’",
    "body": "‘Hello! I’m James.’ Hij wijst naar de huizen. ‘School?’ Hoe zou je hem helpen als jullie niet dezelfde taal spreken?",
    "options": [
      {
        "label": "Ik wijs waar de school is.",
        "to": "c-talk-antwoord-1"
      },
      {
        "label": "Ik probeer het woord school te zeggen.",
        "to": "c-talk-antwoord-2"
      }
    ],
    "dialogue": true
  },
  "c-choice": {
    "id": "c-choice",
    "role": 2,
    "image": "beelden/opmars-straat.webp",
    "title": "Een onbekend dorp",
    "body": "De bewoners kennen het dorp; een nieuwkomer niet. Welke aanwijzing wil je volgen?",
    "options": [
      {
        "label": "Bekijk contact met de meester",
        "to": "c-hand"
      },
      {
        "label": "Onderzoek gastvrijheid in de schoolwoning",
        "to": "c-night"
      }
    ]
  },
  "c-hand": {
    "id": "c-hand",
    "role": 2,
    "image": "beelden/dorpshart.webp",
    "title": "Welkom",
    "body": "Met gebaren kun je soms toch iets duidelijk maken. De handdruk op deze plaat is verbeeld.",
    "options": [
      {
        "label": "Bekijk wat de meester gaf",
        "to": "c-ink"
      }
    ]
  },
  "c-ink": {
    "id": "c-ink",
    "role": 2,
    "image": "../test-v35/brief.webp",
    "title": "Een potje inkt",
    "body": "Het verslag beschrijft dat een Amerikaan inkt kreeg. James wijst naar papier. ‘Letter?’ Wat wil je onderzoeken?",
    "options": [
      {
        "label": "Ik onderzoek wat er geruild werd.",
        "to": "c-letter",
        "clue": {
          "id": "c-trade",
          "kind": "Brongegeven",
          "text": "Een Amerikaan ruilde sigaretten voor inkt bij de meester."
        }
      },
      {
        "label": "Ik kijk of de brief iets vertelt over de schrijver.",
        "to": "c-letter-anders",
        "clue": {
          "id": "c-letter-unknown",
          "kind": "Bronkritiek",
          "text": "Er is een inktruil beschreven, maar geen bewijs voor de inhoud of schrijver van de afgebeelde brief."
        }
      }
    ],
    "hotspots": [
      {
        "option": 0,
        "x": 14,
        "y": 48,
        "label": "Inktpot",
        "icon": "search"
      },
      {
        "option": 1,
        "x": 46,
        "y": 76,
        "label": "Brief",
        "icon": "search"
      }
    ]
  },
  "c-letter": {
    "id": "c-letter",
    "role": 2,
    "image": "../test-v36/c-briefdicht.webp",
    "title": "Een brief voor thuis",
    "body": "Uit het verslag weten we dat een Amerikaan sigaretten ruilde tegen inkt. Of hij hiermee een brief schreef, weten we niet.",
    "options": [
      {
        "label": "Praat verder met James",
        "to": "c-return"
      }
    ]
  },
  "c-night": {
    "id": "c-night",
    "role": 2,
    "image": "beelden/overnachting.webp",
    "title": "Een bed voor een gast",
    "body": "Het verslag zegt dat een Amerikaan bij de familie Warnier overnachtte. Het afgebeelde bed is een reconstructie.",
    "options": [
      {
        "label": "Kijk naar de schoolwoning",
        "to": "c-candle"
      }
    ]
  },
  "c-candle": {
    "id": "c-candle",
    "role": 2,
    "image": "../test-v36/c-kaars.webp",
    "title": "Bij kaarslicht",
    "body": "De meester sprak bij kaarslicht met een Amerikaan. Wat wil je over het bezoek weten?",
    "options": [
      {
        "label": "Ik vraag waar de gast kon overnachten.",
        "to": "c-house",
        "clue": {
          "id": "c-guest",
          "kind": "Brongegeven",
          "text": "Een Amerikaan overnachtte bij de familie Warnier; het is niet bewezen dat de verschillende beschreven mannen dezelfde waren."
        }
      },
      {
        "label": "Ik onderzoek het gesprek bij kaarslicht.",
        "to": "c-house-anders",
        "clue": {
          "id": "c-candle-talk",
          "kind": "Brongegeven",
          "text": "Meester Warnier sprak bij kaarslicht met een Amerikaan; de identiteit van de verschillende beschreven mannen is onzeker."
        }
      }
    ],
    "hotspots": [
      {
        "option": 1,
        "x": 30.5,
        "y": 72,
        "label": "Kaarslicht",
        "icon": "search"
      }
    ]
  },
  "c-house": {
    "id": "c-house",
    "role": 2,
    "image": "../test-v44/schoolwoning-avond.webp",
    "title": "Een huis voor een gast",
    "body": "Een Amerikaan overnachtte bij de familie Warnier. Dat weten we uit het verslag; wat je achter de verlichte ramen ziet, is verbeeld.",
    "options": [
      {
        "label": "Praat verder met James",
        "to": "c-return"
      }
    ]
  },
  "c-return": {
    "id": "c-return",
    "role": 2,
    "image": "beelden/portret-james.webp",
    "title": "‘Wat weet jij over het gezin?’",
    "body": "‘You’ve seen a part of it.’ James wijst naar de schoolwoning. ‘Vraag het meisje eens wat zij kon waarnemen. Misschien weet zij iets wat wij niet weten.’",
    "options": [
      {
        "label": "Ga naar de meester",
        "to": "c-master"
      }
    ],
    "dialogue": true
  },
  "c-master": {
    "id": "c-master",
    "role": 2,
    "image": "beelden/meester-ontmoeting.webp",
    "title": "De meester en de bewoners",
    "body": "Meester Warnier beschreef het contact met Amerikanen. Zijn verslag is een historisch brongegeven; de scène is verbeeld.",
    "options": [
      {
        "label": "Volg het verhaal van het gezin",
        "to": "ca-path",
        "clue": {
          "id": "c-contact",
          "kind": "Brongegeven",
          "text": "Meester Warnier beschreef contact met Amerikanen in zijn verslag."
        }
      }
    ]
  },
  "ca-path": {
    "id": "ca-path",
    "role": 0,
    "image": "beelden/school-raam.webp",
    "title": "Bij het raam van de schoolwoning",
    "body": "Bij het raam zie je een meisje. Als je aanklopt, kijkt ze op.",
    "options": [
      {
        "label": "Praat met haar",
        "to": "ca-talk"
      }
    ],
    "hotspots": [
      {
        "option": 0,
        "x": 17,
        "y": 55,
        "label": "Praat met haar",
        "icon": "talk"
      }
    ]
  },
  "ca-talk": {
    "id": "ca-talk",
    "role": 0,
    "image": "beelden/portret-meisje.webp",
    "title": "‘Ik wist niet alles’",
    "body": "{handoff} ‘Ik kon niet alles zien of horen. Welke aanwijzing zou jij bij mij zoeken?’",
    "options": [
      {
        "label": "Ik luister liever eerst.",
        "to": "ca-talk-reactie-1"
      },
      {
        "label": "Ik wil zien wat er buiten gebeurt.",
        "to": "ca-talk-reactie-2"
      }
    ],
    "dialogue": true
  },
  "ca-stair": {
    "id": "ca-stair",
    "role": 0,
    "image": "beelden/school-trap.webp",
    "title": "Voetstappen",
    "body": "Het geluid vertelt dat er beweging is, niet wie er loopt.",
    "options": [
      {
        "label": "Ga verder",
        "to": "ca-next",
        "clue": {
          "id": "ca-sound",
          "kind": "Waarneming",
          "text": "Voetstappen alleen zijn geen bewijs van iemands identiteit."
        }
      }
    ],
    "sound": "steps"
  },
  "ca-view": {
    "id": "ca-view",
    "role": 0,
    "image": "beelden/school-eerste-contact.webp",
    "title": "Het zicht op straat",
    "body": "Op een reconstructie kun je mensen zien, maar niet met zekerheid hun motieven of gevoelens kennen.",
    "options": [
      {
        "label": "Ga verder",
        "to": "ca-next",
        "clue": {
          "id": "ca-view",
          "kind": "Waarneming",
          "text": "Je kunt alleen beschrijven wat zichtbaar is, niet zeker weten wat mensen denken."
        }
      }
    ]
  },
  "ca-next": {
    "id": "ca-next",
    "role": 0,
    "image": "beelden/school-kelder.webp",
    "title": "Bij de familie",
    "body": "De kelder geeft je een ander perspectief dan de straat. De precieze indeling van dit huis is niet bewezen.",
    "options": [
      {
        "label": "Neem afscheid",
        "to": "ca-end"
      }
    ]
  },
  "ca-end": {
    "id": "ca-end",
    "role": 0,
    "image": "beelden/portret-meisje-reactie.webp",
    "title": "‘Vraag het ook aan iemand anders’",
    "body": "‘Ik weet niet wat er in de andere huizen gebeurde. Misschien hebben jouw klasgenoten daar iets over ontdekt?’",
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ],
    "dialogue": true
  },
  "d-intro": {
    "id": "d-intro",
    "role": 3,
    "image": "../test-v44/cafe-bezetting.webp",
    "title": "Café Van Hoven tijdens de bezetting",
    "body": "Je kijkt terug naar de bezetting. Café Van Hoven kreeg een andere functie. Loop naar de zaal en ontdek wat daar veranderde.",
    "options": [
      {
        "label": "Kijk naar binnen",
        "to": "d-talk"
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "d-talk": {
    "id": "d-talk",
    "role": 3,
    "image": "beelden/portret-duitse-soldaat.webp",
    "title": "Het café tijdens de bezetting",
    "body": "De terugblik toont een zaal die niet meer gewoon als café wordt gebruikt. Wat wil je onderzoeken?",
    "options": [
      {
        "label": "Waarvoor werd de zaal gebruikt?",
        "to": "d-talk-antwoord-1"
      },
      {
        "label": "Wat veranderde er voor de bewoners?",
        "to": "d-talk-antwoord-2"
      }
    ],
    "dialogue": false,
    "context": "Verbeelde terugblik"
  },
  "d-choice": {
    "id": "d-choice",
    "role": 3,
    "image": "beelden/cafe-gewoon.webp",
    "title": "Een dorpscafé",
    "body": "Stel je voor hoe de ruimte eerder als café werd gebruikt. Wil je begrijpen wat er met de gewone meubels gebeurde, of waarvoor de zaal daarna diende?",
    "options": [
      {
        "label": "Bekijk de meubels",
        "to": "d-chair"
      },
      {
        "label": "Bekijk de verzorgingsruimte",
        "to": "d-care"
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "d-chair": {
    "id": "d-chair",
    "role": 3,
    "image": "../test-v36/d-stoelen.webp",
    "title": "Stoelen moesten wijken",
    "body": "De stoelen laten zien dat het normale gebruik van de zaal veranderde.",
    "options": [
      {
        "label": "Bekijk de andere spullen",
        "to": "d-cabinet"
      }
    ],
    "context": "Verbeelde terugblik",
    "hotspots": [
      {
        "option": 0,
        "x": 57,
        "y": 23,
        "label": "Andere spullen",
        "icon": "search"
      }
    ]
  },
  "d-cabinet": {
    "id": "d-cabinet",
    "role": 3,
    "image": "../test-v36/d-kast.webp",
    "title": "Een andere inrichting",
    "body": "De zaal ziet er anders uit dan een gewoon café. Welke vraag stel je bij de meubels?",
    "options": [
      {
        "label": "Ik kijk wat er met het gewone gebruik veranderde.",
        "to": "d-furniture",
        "clue": {
          "id": "d-space",
          "kind": "Interpretatie",
          "text": "De verbeelde meubels tonen hoe het gewone cafégebruik mogelijk werd onderbroken."
        }
      },
      {
        "label": "Ik onderzoek of de meubels precies zo stonden.",
        "to": "d-furniture-anders",
        "clue": {
          "id": "d-inventory",
          "kind": "Bronkritiek",
          "text": "De exacte inventaris en opstelling van het café in 1944 zijn niet bewezen."
        }
      }
    ],
    "context": "Verbeelde terugblik",
    "hotspots": [
      {
        "option": 0,
        "x": 45,
        "y": 23,
        "label": "Servies",
        "icon": "search"
      },
      {
        "option": 1,
        "x": 43,
        "y": 65,
        "label": "Kast",
        "icon": "search"
      }
    ]
  },
  "d-furniture": {
    "id": "d-furniture",
    "role": 3,
    "image": "beelden/cafe-verzorging.webp",
    "title": "Een andere functie",
    "body": "De zorgfunctie is beschreven. Wie hier precies hielp of verzorgd werd en hoe de ruimte was ingericht, is op deze plaat verbeeld.",
    "options": [
      {
        "label": "Kijk naar het hele verhaal",
        "to": "d-return"
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "d-care": {
    "id": "d-care",
    "role": 3,
    "image": "beelden/cafe-zorg-detail.webp",
    "title": "Verzorging",
    "body": "Een plek voor gewonden werd onderdeel van de zaal. Het gebruik als ziekenhuis is beschreven, de illustratie is verbeeld.",
    "options": [
      {
        "label": "Bekijk het verschil",
        "to": "d-beds"
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "d-beds": {
    "id": "d-beds",
    "role": 3,
    "image": "beelden/cafe-bedden.webp",
    "title": "Een zaal voor verzorging",
    "body": "Op de plaat zie je een verbeelde zorgplek. Welke informatie wil je meenemen?",
    "options": [
      {
        "label": "Ik zoek uit waarvoor het café werd gebruikt.",
        "to": "d-care-end",
        "clue": {
          "id": "d-hospital",
          "kind": "Brongegeven",
          "text": "Het Duitse leger gebruikte de cafézaal als tijdelijk ziekenhuis."
        }
      },
      {
        "label": "Ik bekijk welke details van de zorgplek onzeker zijn.",
        "to": "d-care-end-anders",
        "clue": {
          "id": "d-layout",
          "kind": "Bronkritiek",
          "text": "Het gebruik als tijdelijk ziekenhuis is bekend, maar de precieze inrichting en personen op de plaat zijn niet bewezen."
        }
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "d-care-end": {
    "id": "d-care-end",
    "role": 3,
    "image": "beelden/cafe-ruimte-herstel.webp",
    "title": "Geen gewoon café meer",
    "body": "Het historische verslag vertelt dat het Duitse leger café Van Hoven als tijdelijk ziekenhuis gebruikte.",
    "options": [
      {
        "label": "Volg dat verhaal",
        "to": "d-return"
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "d-return": {
    "id": "d-return",
    "role": 3,
    "image": "beelden/portret-duitse-soldaat-reactie.webp",
    "title": "De gevolgen voor het dorp",
    "body": "De terugblik loopt ten einde. Later krijgen de bewoners hun café terug. Kijk met de cafébewoonster wat de geschiedenis van die zaal haar gezin betekende.",
    "options": [
      {
        "label": "Verlaat de terugblik",
        "to": "d-out"
      }
    ],
    "dialogue": false,
    "context": "Verbeelde terugblik"
  },
  "d-out": {
    "id": "d-out",
    "role": 3,
    "image": "beelden/cafe-bevrijding.webp",
    "title": "De bewoners en hun dorp",
    "body": "Een gebouw is meer dan muren: bewoners gebruiken het voor hun dagelijkse leven. Tijdens de bezetting was dat gebruik onderbroken.",
    "options": [
      {
        "label": "Zoek de cafébewoonster op",
        "to": "db-path",
        "clue": {
          "id": "d-context",
          "kind": "Context",
          "text": "De bezetting had gevolgen voor het gewone gebruik van gebouwen en voor bewoners."
        }
      }
    ]
  },
  "db-path": {
    "id": "db-path",
    "role": 1,
    "image": "beelden/cafe-deur.webp",
    "title": "De deur gaat weer open",
    "body": "Na het vertrek gaat de cafédeur weer open. De bewoonster kijkt naar de zaal en draait zich naar je toe.",
    "options": [
      {
        "label": "Praat met de bewoonster",
        "to": "db-talk"
      }
    ],
    "context": "Later, na de bezetting",
    "hotspots": [
      {
        "option": 0,
        "x": 23,
        "y": 52,
        "label": "Praat met haar",
        "icon": "talk"
      }
    ]
  },
  "db-talk": {
    "id": "db-talk",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "‘De zaal was óns café’",
    "body": "{handoff} ‘Wil je weten wat we aantroffen, of hoe het café weer bruikbaar werd?’",
    "options": [
      {
        "label": "Ik zoek een voorwerp dat achterbleef.",
        "to": "db-talk-reactie-1"
      },
      {
        "label": "Ik wil zien hoe het weer een café kon worden.",
        "to": "db-talk-reactie-2"
      }
    ],
    "dialogue": true
  },
  "db-scissors": {
    "id": "db-scissors",
    "role": 1,
    "image": "../test-v36/b-schaar.webp",
    "title": "Achtergebleven spullen",
    "body": "Scharen en verband werden door de caféfamilie aangetroffen. Ze passen bij de eerdere zorgfunctie.",
    "options": [
      {
        "label": "Ga verder",
        "to": "db-next",
        "clue": {
          "id": "db-objects",
          "kind": "Brongegeven",
          "text": "De caféfamilie vond na het vertrek onder meer scharen en verband."
        }
      }
    ],
    "hotspots": [
      {
        "option": 0,
        "x": 26,
        "y": 56,
        "label": "Bekijk de schaar",
        "icon": "search"
      }
    ]
  },
  "db-rebuild": {
    "id": "db-rebuild",
    "role": 1,
    "image": "beelden/cafe-opruimen.webp",
    "title": "Weer opruimen",
    "body": "Na het vertrek moest de familie de ruimte weer bruikbaar maken. De getekende handelingen zijn niet exact gedocumenteerd.",
    "options": [
      {
        "label": "Ga verder",
        "to": "db-next",
        "clue": {
          "id": "db-recovery",
          "kind": "Context",
          "text": "De caféfamilie kon na het vertrek beginnen met het herstellen van het gewone gebruik van haar café."
        }
      }
    ]
  },
  "db-next": {
    "id": "db-next",
    "role": 1,
    "image": "../test-v36/b-kopje.webp",
    "title": "Een kopje op tafel",
    "body": "Een gewoon kopje staat symbool voor een café dat weer een ontmoetingsplek kan zijn.",
    "options": [
      {
        "label": "Neem afscheid",
        "to": "db-end"
      }
    ]
  },
  "db-end": {
    "id": "db-end",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "‘Vertel wat jij zag’",
    "body": "‘Bedankt dat je met me meekeek. Misschien weten de andere kinderen nog iets wat wij niet hebben gezien.’",
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ],
    "dialogue": true
  },
  "a-talk-antwoord-1": {
    "id": "a-talk-antwoord-1",
    "role": 0,
    "image": "beelden/portret-meisje-reactie.webp",
    "title": "‘Bij elkaar’",
    "body": "‘Fijn dat je dat vraagt. Als je dicht bij iemand zit, hoef je niet alleen te luisteren. Zullen we samen naar het raam gaan?’",
    "options": [
      {
        "label": "Ja, ik blijf bij je.",
        "to": "a-cross"
      }
    ],
    "dialogue": true,
    "reply": true
  },
  "a-talk-antwoord-2": {
    "id": "a-talk-antwoord-2",
    "role": 0,
    "image": "beelden/school-trap.webp",
    "title": "Bij de trap",
    "body": "‘Soms kraakt er iets, maar ik weet niet meteen wat het is. Durf jij alleen op te schrijven wat je echt hoort?’",
    "options": [
      {
        "label": "Ja, we proberen het.",
        "to": "a-cross"
      }
    ],
    "dialogue": true,
    "reply": true
  },
  "b-talk-antwoord-1": {
    "id": "b-talk-antwoord-1",
    "role": 1,
    "image": "../test-v36/b-kopje.webp",
    "title": "Wat er achterbleef",
    "body": "‘Scharen en verband, die lagen er. Maar één ding zegt niet altijd genoeg. Wil je samen kijken waar het bij zou kunnen horen?’",
    "options": [
      {
        "label": "Ja, ik kijk mee.",
        "to": "b-choice"
      }
    ],
    "dialogue": true,
    "reply": true
  },
  "b-talk-antwoord-2": {
    "id": "b-talk-antwoord-2",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "‘Weer een café’",
    "body": "‘Een tafel, een stoel, een kopje. Zo gewoon, maar nu voelt de zaal anders. Wat denk jij dat hier nodig is om weer gasten te ontvangen?’",
    "options": [
      {
        "label": "Laten we de zaal bekijken.",
        "to": "b-choice"
      }
    ],
    "dialogue": true,
    "reply": true
  },
  "c-talk-antwoord-1": {
    "id": "c-talk-antwoord-1",
    "role": 2,
    "image": "beelden/dorpshart.webp",
    "title": "Een gebaar",
    "body": "James volgt je hand. ‘School! Thank you.’ Hij wijst naar het dorp. ‘Teacher?’ Misschien lukt het om elkaar te begrijpen met gebaren.",
    "options": [
      {
        "label": "Ik kijk samen met je.",
        "to": "c-choice"
      }
    ],
    "dialogue": true,
    "reply": true
  },
  "c-talk-antwoord-2": {
    "id": "c-talk-antwoord-2",
    "role": 2,
    "image": "beelden/portret-james.webp",
    "title": "‘School?’",
    "body": "‘School!’ James herhaalt het woord. ‘Teacher?’ Hij wacht even en wijst naar de huizen. Misschien lukt het met een paar woorden.",
    "options": [
      {
        "label": "Ik help je verder.",
        "to": "c-choice"
      }
    ],
    "dialogue": true,
    "reply": true
  },
  "d-talk-antwoord-1": {
    "id": "d-talk-antwoord-1",
    "role": 3,
    "image": "beelden/cafe-zorg-detail.webp",
    "title": "Een zaal voor zorg",
    "body": "Volgens het verslag werd de zaal gebruikt als tijdelijk ziekenhuis. Kijk eens naar de voorwerpen op de plaat. Welke daarvan passen eerder bij verzorging dan bij een café?",
    "options": [
      {
        "label": "Ik ga het bekijken.",
        "to": "d-choice"
      }
    ],
    "dialogue": false,
    "context": "Verbeelde terugblik",
    "reply": true
  },
  "d-talk-antwoord-2": {
    "id": "d-talk-antwoord-2",
    "role": 3,
    "image": "../test-v36/d-stoelen.webp",
    "title": "Het gewone café",
    "body": "De functie van de zaal veranderde tijdens de bezetting. Hoe herken je nog dat hier eerder een café was? Bekijk de schildering.",
    "options": [
      {
        "label": "Ik kijk naar de meubels.",
        "to": "d-choice"
      }
    ],
    "dialogue": false,
    "context": "Verbeelde terugblik",
    "reply": true
  },
  "a-stair-end-anders": {
    "id": "a-stair-end-anders",
    "role": 0,
    "image": "beelden/school-trap.webp",
    "title": "Bij de drempel",
    "body": "Je kijkt naar de smalle lichtstreep. ‘We weten nu iets over het licht, maar nog niet wie er boven is.’",
    "options": [
      {
        "label": "Ga met het meisje mee",
        "to": "a-return"
      }
    ],
    "dialogue": true
  },
  "a-view-end-anders": {
    "id": "a-view-end-anders",
    "role": 0,
    "image": "beelden/portret-meisje-reactie.webp",
    "title": "Een vraag bij het raam",
    "body": "‘Misschien zijn ze opgelucht, misschien ook nog bang. Zolang we het niet vragen, weten we het niet zeker.’",
    "options": [
      {
        "label": "Ga terug naar haar",
        "to": "a-return"
      }
    ],
    "dialogue": true
  },
  "b-clean-a-anders": {
    "id": "b-clean-a-anders",
    "role": 1,
    "image": "../test-v36/b-verband.webp",
    "title": "Spoor van verzorging",
    "body": "‘Er lagen rollen verband. Dat vond de familie na het vertrek. Eén voorwerp vertelt weinig; het verslag helpt om het te plaatsen.’",
    "options": [
      {
        "label": "Ga naar de bewoonster",
        "to": "b-return"
      }
    ],
    "dialogue": true
  },
  "b-clean-b-anders": {
    "id": "b-clean-b-anders",
    "role": 1,
    "image": "../test-v36/d-kast.webp",
    "title": "De gewone spullen",
    "body": "‘Een kast en stoelen horen bij het dagelijkse gebruik. We weten niet precies waar elk meubel vroeger stond.’",
    "options": [
      {
        "label": "Ga terug",
        "to": "b-return"
      }
    ],
    "dialogue": true
  },
  "c-letter-anders": {
    "id": "c-letter-anders",
    "role": 2,
    "image": "../test-v35/brief.webp",
    "title": "Een onbekende brief",
    "body": "De brief is een verbeelde mogelijkheid. Uit de ruil kunnen we niet afleiden wat er in een brief stond of wie hem zou hebben geschreven.",
    "options": [
      {
        "label": "Praat verder met James",
        "to": "c-return"
      }
    ],
    "dialogue": false
  },
  "c-house-anders": {
    "id": "c-house-anders",
    "role": 2,
    "image": "../test-v36/c-kaars.webp",
    "title": "Het gesprek bij kaarslicht",
    "body": "De meester beschreef zijn gesprek bij kaarslicht. Het is niet bewezen dat de verschillende Amerikanen uit het verslag dezelfde persoon waren.",
    "options": [
      {
        "label": "Praat verder met James",
        "to": "c-return"
      }
    ],
    "dialogue": false
  },
  "d-furniture-anders": {
    "id": "d-furniture-anders",
    "role": 3,
    "image": "../test-v36/d-stoelen.webp",
    "title": "Een onzekere plattegrond",
    "body": "De geschilderde stoelen zijn een artistieke invulling. Zonder foto of plattegrond uit die tijd weten we niet precies hoe de zaal was ingericht.",
    "options": [
      {
        "label": "Kijk naar het hele verhaal",
        "to": "d-return"
      }
    ],
    "dialogue": false,
    "context": "Verbeelde terugblik"
  },
  "d-care-end-anders": {
    "id": "d-care-end-anders",
    "role": 3,
    "image": "beelden/cafe-zorg-detail.webp",
    "title": "De verbeelde zorgplek",
    "body": "De functie als ziekenhuis is gedocumenteerd. De bedden, voorwerpen en mensen in deze schildering zijn niet als exacte historische details aangetoond.",
    "options": [
      {
        "label": "Volg dat verhaal",
        "to": "d-return"
      }
    ],
    "dialogue": false,
    "context": "Verbeelde terugblik"
  },
  "ac-talk-reactie-1": {
    "id": "ac-talk-reactie-1",
    "role": 2,
    "image": "beelden/portret-james.webp",
    "title": "James",
    "body": "‘Yes, show me!’ James steekt zijn hand uit. ‘Een gebaar kan ook een vraag zijn. Wat zou jij willen dat iemand begreep?’",
    "options": [
      {
        "label": "Bekijk de handdruk",
        "to": "ac-hand"
      }
    ],
    "dialogue": true,
    "reply": true,
    "context": "Terugblik op het contact"
  },
  "ac-talk-reactie-2": {
    "id": "ac-talk-reactie-2",
    "role": 2,
    "image": "beelden/james-tafel.webp",
    "title": "James",
    "body": "‘Something to share?’ James kijkt naar het papier op tafel. ‘Kijk eens naar wat mensen elkaar kunnen geven, ook zonder veel woorden.’",
    "options": [
      {
        "label": "Bekijk de inkt",
        "to": "ac-ink"
      }
    ],
    "dialogue": true,
    "reply": true,
    "context": "Terugblik op het contact"
  },
  "ca-talk-reactie-1": {
    "id": "ca-talk-reactie-1",
    "role": 0,
    "image": "beelden/portret-meisje-reactie.webp",
    "title": "Het meisje",
    "body": "‘Dan doen we even zachtjes. Hoor je iets? Vertel straks alleen wat je echt hebt gehoord.’",
    "options": [
      {
        "label": "Ga naar de trap",
        "to": "ca-stair"
      }
    ],
    "dialogue": true,
    "reply": true
  },
  "ca-talk-reactie-2": {
    "id": "ca-talk-reactie-2",
    "role": 0,
    "image": "beelden/school-raam.webp",
    "title": "Het meisje",
    "body": "‘Kom naast me staan. Door het raam kun je een stukje straat zien. Zou je ook meteen weten wat die mensen denken?’",
    "options": [
      {
        "label": "Kijk door het raam",
        "to": "ca-view"
      }
    ],
    "dialogue": true,
    "reply": true
  },
  "bd-talk-reactie-1": {
    "id": "bd-talk-reactie-1",
    "role": 3,
    "image": "beelden/cafe-bedden.webp",
    "title": "De cafézaal",
    "body": "De terugblik toont een verbeelde zorgplek. Een tijdelijk ziekenhuis in een café is historisch beschreven; de schildering vult de inrichting in.",
    "options": [
      {
        "label": "Bekijk de zorgplek",
        "to": "bd-care"
      }
    ],
    "dialogue": false,
    "reply": true,
    "context": "Verbeelde terugblik"
  },
  "bd-talk-reactie-2": {
    "id": "bd-talk-reactie-2",
    "role": 3,
    "image": "beelden/cafe-gewoon.webp",
    "title": "De cafézaal",
    "body": "De terugblik toont hoe een gebouw een andere functie kan krijgen. Vergelijk het gewone servies met de verbeelde zorgplek.",
    "options": [
      {
        "label": "Bekijk het servies",
        "to": "bd-cabinet"
      }
    ],
    "dialogue": false,
    "reply": true,
    "context": "Verbeelde terugblik"
  },
  "db-talk-reactie-1": {
    "id": "db-talk-reactie-1",
    "role": 1,
    "image": "beelden/portret-cafebewoonster.webp",
    "title": "De cafébewoonster",
    "body": "‘Kijk dan goed naar wat er op tafel ligt. Een schaar kan ook in een gewoon huis liggen. Wat zou het anders maken als er verband naast ligt?’",
    "options": [
      {
        "label": "Bekijk de schaar",
        "to": "db-scissors"
      }
    ],
    "dialogue": true,
    "reply": true
  },
  "db-talk-reactie-2": {
    "id": "db-talk-reactie-2",
    "role": 1,
    "image": "beelden/cafe-deur.webp",
    "title": "De cafébewoonster",
    "body": "‘Kijk naar de stoelen en de tafel. Een zaal is pas weer een café als er mensen terechtkunnen. Help je me kijken?’",
    "options": [
      {
        "label": "Bekijk de zaal",
        "to": "db-rebuild"
      }
    ],
    "dialogue": true,
    "reply": true
  }
};
const HANDOFF = {
  "ac-talk": {
    "a-audio": "‘Je hoorde stappen, maar wist niet wie er liep. Nu kun je mij zien en spreken.’",
    "a-view": "‘Je zag mensen op straat. Maar je wist nog niet wat we elkaar vertelden.’",
    "a-light": "‘Je zag licht bij de trap, maar geen gezicht. Hier kunnen we elkaar wél zien.’",
    "a-feeling": "‘Je vroeg je af hoe mensen zich voelden. Een gezicht vertelt niet het hele verhaal.’"
  },
  "ca-talk": {
    "c-trade": "‘Je ontdekte iets over de inkt. Maar wat er in ons huis gebeurde, vraagt een andere aanwijzing.’",
    "c-guest": "‘Je weet van de gast. Wat kon iemand beneden eigenlijk waarnemen?’",
    "c-letter-unknown": "‘Je keek naar de brief. Niet alles is bekend. Bij ons thuis kon ik ook niet alles waarnemen.’",
    "c-candle-talk": "‘Je weet van het gesprek bij kaarslicht. Maar wat konden wij beneden eigenlijk zien en horen?’"
  },
  "bd-talk": {
    "b-objects": "Je vond scharen en verband. Bekijk nu hoe die voorwerpen konden passen bij de eerdere functie van de zaal.",
    "b-space": "Je zag dat gewone meubels moesten wijken. Onderzoek nu waarvoor die ruimte tijdens de bezetting diende.",
    "b-bandage": "Je zag het verband dat achterbleef. Bekijk nu hoe de zaal eerder als ziekenhuis werd gebruikt.",
    "b-belongings": "Je onderzocht de gewone spullen. Kijk nu waarom ze tijdens de bezetting plaats moesten maken."
  },
  "db-talk": {
    "d-space": "‘Je zag de verandering van de meubels. Kijk nu wat wij later aantroffen.’",
    "d-hospital": "‘Je weet waarom de zaal als ziekenhuis werd gebruikt. Kijk nu wat wij later aantroffen.’",
    "d-inventory": "‘Je weet dat de inrichting onzeker is. Kijk nu naar wat er volgens de bron achterbleef.’",
    "d-layout": "‘Je hebt onderzocht wat we wel en niet weten over de zorgplek. Kijk nu wat de familie later aantrof.’"
  }
};
