/* Mesch 1944 V41 — gesprekken en acties leiden naar eigen vervolgscènes. */
const ROLES = [
  {
    "name": "Het meisje",
    "where": "Schoolwoning",
    "image": "../test-v32/gesprek-0-0.webp",
    "pair": 2,
    "question": "Wat heeft een klasgenoot ontdekt over de Amerikaanse gast of het contact met de meester?"
  },
  {
    "name": "De cafébewoonster",
    "where": "Café Van Hoven",
    "image": "../test-v32/gesprek-1-0.webp",
    "pair": 3,
    "question": "Wat weet een klasgenoot over de eerdere functie van de cafézaal?"
  },
  {
    "name": "James",
    "where": "Bij de school",
    "image": "../test-v32/gesprek-2-0.webp",
    "pair": 0,
    "question": "Wat heeft een klasgenoot ontdekt over het gezin van de meester?"
  },
  {
    "name": "De Duitse soldaat",
    "where": "De cafézaal",
    "image": "../test-v32/gesprek-3-0.webp",
    "pair": 1,
    "question": "Welke aanwijzing vond een klasgenoot in het café nadat de zaal weer vrijkwam?"
  }
];
const SCENES = {
  "a-intro": {
    "id": "a-intro",
    "role": 0,
    "image": "../test-v31/plaat-33-0.webp",
    "title": "Bij de schoolwoning",
    "body": "Bij de schoolwoning wenkt een meisje je. Ze doet de deur een stukje open. ‘Kom binnen, maar doe zachtjes.’",
    "options": [
      {
        "label": "Loop naar de deur",
        "to": "a-talk"
      }
    ]
  },
  "a-talk": {
    "id": "a-talk",
    "role": 0,
    "image": "../test-v32/gesprek-0-0.webp",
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
    "image": "../test-v37/a-raam.webp",
    "title": "Bij het raam",
    "body": "Door het raam zie je een andere wereld dan beneden in de kelder. Je kunt niet alles tegelijk onderzoeken. Het meisje wacht op je antwoord.",
    "options": [
      {
        "label": "Luister bij de trap",
        "to": "a-stairs"
      },
      {
        "label": "Kijk naar buiten",
        "to": "a-street"
      }
    ]
  },
  "a-stairs": {
    "id": "a-stairs",
    "role": 0,
    "image": "../test-v37/a-trap.webp",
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
    "image": "../test-v36/a-deken.webp",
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
    "image": "../test-v37/a-buiten.webp",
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
    "image": "../test-v37/c-dorp.webp",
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
    "image": "../test-v32/gesprek-0-1.webp",
    "title": "Een nieuwe vraag",
    "body": "‘De meester heeft met Amerikanen gesproken. Later bleven we die nacht opnieuw in de kelder. Waarom? Dat weten we niet zeker. Kun jij ontdekken hoe de ontmoeting met de Amerikanen verliep?’",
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
    "image": "../test-v37/c-boomgaard.webp",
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
    "image": "../test-v32/gesprek-2-0.webp",
    "title": "‘Hi! Begrijp je me?’",
    "body": "{handoff} ‘Hoe zou jij contact maken als je niet dezelfde taal spreekt?’",
    "options": [
      {
        "label": "Bekijk een gebaar",
        "to": "ac-hand"
      },
      {
        "label": "Bekijk een voorwerp",
        "to": "ac-ink"
      }
    ],
    "dialogue": true,
    "context": "Terugblik op het contact"
  },
  "ac-hand": {
    "id": "ac-hand",
    "role": 2,
    "image": "../test-v35/handdruk.webp",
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
    "image": "../test-v37/c-meester.webp",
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
    "image": "../test-v32/gesprek-2-1.webp",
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
    "image": "../test-v31/plaat-33-1.webp",
    "title": "Café Van Hoven",
    "body": "Bij Café Van Hoven staat een vrouw bij de ingang. ‘Kom eens kijken,’ zegt ze. ‘Zo zag onze zaal er vroeger niet uit.’",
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
    "image": "../test-v32/gesprek-1-0.webp",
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
    "image": "../test-v37/b-deuropen.webp",
    "title": "De deur gaat open",
    "body": "De vrouw vraagt je om zelf een aanwijzing te zoeken. Waar begin je?",
    "options": [
      {
        "label": "Onderzoek de spullen op tafel",
        "to": "b-band"
      },
      {
        "label": "Kijk naar de hele zaal",
        "to": "b-room"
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
        "label": "Kijk verder",
        "to": "b-scissors"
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
    ]
  },
  "b-clean-a": {
    "id": "b-clean-a",
    "role": 1,
    "image": "../test-v36/b-schrobben.webp",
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
    "image": "../test-v37/b-ruimte.webp",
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
    ]
  },
  "b-clean-b": {
    "id": "b-clean-b",
    "role": 1,
    "image": "../test-v37/b-herstel.webp",
    "title": "Ruimte voor bezoekers",
    "body": "‘Ja, ruimte om mensen te ontvangen.’ Je ziet hoe de zaal weer bruikbaar gemaakt kon worden.",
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
    "image": "../test-v32/gesprek-1-1.webp",
    "title": "‘Waarom stond alles anders?’",
    "body": "‘Ik kan vertellen wat we aantroffen. Maar wat gebeurde er hier eerder? Daarvoor moet je terugkijken in het verhaal.’",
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
    "body": "Een kopje herinnert aan het gewone leven. Na de bezetting wilden bewoners hun ruimte weer gebruiken.",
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
    ]
  },
  "bd-path": {
    "id": "bd-path",
    "role": 3,
    "image": "../test-v35/cafe.webp",
    "title": "Een terugblik: de cafézaal",
    "body": "De vrouw neemt je verhaal mee terug naar de bezetting. Dezelfde zaal, op een eerder moment: het café werd als tijdelijk ziekenhuis gebruikt.",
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
    "image": "../test-v32/gesprek-3-0.webp",
    "title": "De zaal kreeg een andere functie",
    "body": "{handoff} De afgebeelde soldaat is een samengesteld personage. Welke sporen van het vroegere gebruik kun je vinden?",
    "options": [
      {
        "label": "Bekijk de verpleegplek",
        "to": "bd-care"
      },
      {
        "label": "Bekijk gewone spullen die moesten wijken",
        "to": "bd-cabinet"
      }
    ],
    "dialogue": true,
    "context": "Verbeelde terugblik"
  },
  "bd-care": {
    "id": "bd-care",
    "role": 3,
    "image": "../test-v36/d-zorg.webp",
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
    "image": "../test-v31/plaat-31-3.webp",
    "title": "De zaal in een andere rol",
    "body": "Het gebruik van het café als ziekenhuis en het opruimen achteraf horen bij dezelfde geschiedenis, maar niet bij hetzelfde moment.",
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
    "image": "../test-v37/o-dorpsstraat.webp",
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
    "image": "../test-v37/c-boomgaard.webp",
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
    "image": "../test-v32/gesprek-2-0.webp",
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
    "image": "../test-v37/c-dorp.webp",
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
    "image": "../test-v35/handdruk.webp",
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
    "image": "../test-v35/nacht.webp",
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
    ]
  },
  "c-house": {
    "id": "c-house",
    "role": 2,
    "image": "../test-v31/plaat-33-2.webp",
    "title": "Een huis voor een gast",
    "body": "Een Amerikaan overnachtte bij de familie Warnier. Dat weten we uit het verslag, niet door het afgebeelde bed.",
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
    "image": "../test-v32/gesprek-2-1.webp",
    "title": "‘Wat weet jij over het gezin?’",
    "body": "‘De meester kende de inwoners. Over het meisje in de schoolwoning weet ik nog niet alles. Wil je haar vragen wat ze zelf kon waarnemen?’",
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
    "image": "../test-v37/c-meester.webp",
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
    "image": "../test-v37/a-raam.webp",
    "title": "Bij het raam van de schoolwoning",
    "body": "Bij het raam zie je een meisje. Als je aanklopt, kijkt ze op.",
    "options": [
      {
        "label": "Praat met haar",
        "to": "ca-talk"
      }
    ]
  },
  "ca-talk": {
    "id": "ca-talk",
    "role": 0,
    "image": "../test-v32/gesprek-0-0.webp",
    "title": "‘Ik wist niet alles’",
    "body": "{handoff} ‘Ik kon niet alles zien of horen. Welke aanwijzing zou jij bij mij zoeken?’",
    "options": [
      {
        "label": "Luister bij de trap",
        "to": "ca-stair"
      },
      {
        "label": "Kijk naar de straat",
        "to": "ca-view"
      }
    ],
    "dialogue": true
  },
  "ca-stair": {
    "id": "ca-stair",
    "role": 0,
    "image": "../test-v37/a-trap.webp",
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
    "image": "../test-v37/a-buiten.webp",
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
    "image": "../test-v36/a-deken.webp",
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
    "image": "../test-v32/gesprek-0-1.webp",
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
    "image": "../test-v31/plaat-33-3.webp",
    "title": "Café Van Hoven tijdens de bezetting",
    "body": "In een terugblik zie je het café tijdens de bezetting. De vertrouwde zaal heeft een andere functie gekregen.",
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
    "image": "../test-v32/gesprek-3-0.webp",
    "title": "Een zaal die veranderde",
    "body": "In deze verbeelde terugblik zie je hoe het café tijdens de bezetting werd gebruikt. ‘Hier zie je geen gewone cafézaal meer.’ Wat wil je onderzoeken?",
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
    "image": "../test-v35/cafe.webp",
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
    "context": "Verbeelde terugblik"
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
    "context": "Verbeelde terugblik"
  },
  "d-furniture": {
    "id": "d-furniture",
    "role": 3,
    "image": "../test-v31/plaat-31-3.webp",
    "title": "Een andere functie",
    "body": "De zorgfunctie is beschreven. Hoe de tafels en stoelen werkelijk stonden, is niet aangetoond.",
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
    "image": "../test-v36/d-zorg.webp",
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
    "image": "../test-v34/route-3.webp",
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
    "image": "../test-v37/b-ruimte.webp",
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
    "image": "../test-v32/gesprek-3-1.webp",
    "title": "De gevolgen voor het dorp",
    "body": "De terugblik loopt ten einde. Later, nadat de Duitsers vertrokken zijn, krijgen de bewoners hun café terug. Hoe treffen ze de zaal aan?",
    "options": [
      {
        "label": "Verlaat de terugblik",
        "to": "d-out"
      }
    ],
    "dialogue": true,
    "context": "Verbeelde terugblik"
  },
  "d-out": {
    "id": "d-out",
    "role": 3,
    "image": "../test-v37/o-dorpsstraat.webp",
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
    "image": "../test-v37/b-deuropen.webp",
    "title": "De deur gaat weer open",
    "body": "Na het vertrek gaat de cafédeur weer open. De bewoonster kijkt naar de zaal en wenkt je.",
    "options": [
      {
        "label": "Praat met de bewoonster",
        "to": "db-talk"
      }
    ],
    "context": "Later, na de bezetting"
  },
  "db-talk": {
    "id": "db-talk",
    "role": 1,
    "image": "../test-v32/gesprek-1-0.webp",
    "title": "‘De zaal was óns café’",
    "body": "{handoff} ‘Wil je weten wat we aantroffen, of hoe het café weer bruikbaar werd?’",
    "options": [
      {
        "label": "Onderzoek een achtergebleven voorwerp",
        "to": "db-scissors"
      },
      {
        "label": "Kijk naar het herstel",
        "to": "db-rebuild"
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
    ]
  },
  "db-rebuild": {
    "id": "db-rebuild",
    "role": 1,
    "image": "../test-v37/b-herstel.webp",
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
    "image": "../test-v32/gesprek-1-1.webp",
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
    "image": "../test-v32/gesprek-0-1.webp",
    "title": "‘Bij elkaar’",
    "body": "‘We bleven dicht bij elkaar. Als je niet weet wat er buiten gebeurt, is het fijn als er iemand naast je zit. Wil je met me meekijken?’",
    "options": [
      {
        "label": "Volg haar naar het raam",
        "to": "a-cross"
      }
    ],
    "dialogue": true
  },
  "a-talk-antwoord-2": {
    "id": "a-talk-antwoord-2",
    "role": 0,
    "image": "../test-v37/a-trap.webp",
    "title": "Bij de trap",
    "body": "Er klinkt een gedempt geluid. ‘Hoor je dat ook? Ik kan niet zien wie het is. Vanuit het raam is misschien meer te zien.’",
    "options": [
      {
        "label": "Loop naar het raam",
        "to": "a-cross"
      }
    ],
    "dialogue": true
  },
  "b-talk-antwoord-1": {
    "id": "b-talk-antwoord-1",
    "role": 1,
    "image": "../test-v36/b-kopje.webp",
    "title": "Wat er achterbleef",
    "body": "‘Kijk, gewone spullen en dingen die niet bij een café horen. Er waren scharen en verband achtergebleven. Wat zou dat betekenen?’",
    "options": [
      {
        "label": "Ga naar de opening van de zaal",
        "to": "b-choice"
      }
    ],
    "dialogue": true
  },
  "b-talk-antwoord-2": {
    "id": "b-talk-antwoord-2",
    "role": 1,
    "image": "../test-v32/gesprek-1-1.webp",
    "title": "‘Weer een café’",
    "body": "‘Er is veel te doen voordat mensen hier weer terechtkunnen. Help je me kijken wat er veranderd is?’",
    "options": [
      {
        "label": "Ga naar de deur",
        "to": "b-choice"
      }
    ],
    "dialogue": true
  },
  "c-talk-antwoord-1": {
    "id": "c-talk-antwoord-1",
    "role": 2,
    "image": "../test-v37/c-dorp.webp",
    "title": "Een gebaar",
    "body": "James volgt het gebaar. ‘Ah, school. Thank you!’ Jullie kijken naar de huizen. Wat kunnen de bewoners vertellen?",
    "options": [
      {
        "label": "Kijk naar het dorp",
        "to": "c-choice"
      }
    ],
    "dialogue": true
  },
  "c-talk-antwoord-2": {
    "id": "c-talk-antwoord-2",
    "role": 2,
    "image": "../test-v32/gesprek-2-1.webp",
    "title": "‘School?’",
    "body": "‘School!’ James herhaalt het woord en vraagt: ‘Teacher?’ Misschien lukt het zo om elkaar te begrijpen.",
    "options": [
      {
        "label": "Kijk naar het dorp",
        "to": "c-choice"
      }
    ],
    "dialogue": true
  },
  "d-talk-antwoord-1": {
    "id": "d-talk-antwoord-1",
    "role": 3,
    "image": "../test-v36/d-zorg.webp",
    "title": "Een zaal voor zorg",
    "body": "Volgens de historische bron werd het café gebruikt als tijdelijk ziekenhuis. De voorwerpen in de schildering zijn een reconstructie.",
    "options": [
      {
        "label": "Kijk de zaal verder in",
        "to": "d-choice"
      }
    ],
    "dialogue": false,
    "context": "Verbeelde terugblik"
  },
  "d-talk-antwoord-2": {
    "id": "d-talk-antwoord-2",
    "role": 3,
    "image": "../test-v36/d-stoelen.webp",
    "title": "Het gewone café",
    "body": "Een zaal die niet meer als café kan dienen, verandert ook het dagelijks leven van bewoners. Hoe zag dat eruit?",
    "options": [
      {
        "label": "Kijk de zaal verder in",
        "to": "d-choice"
      }
    ],
    "dialogue": false,
    "context": "Verbeelde terugblik"
  },
  "a-stair-end-anders": {
    "id": "a-stair-end-anders",
    "role": 0,
    "image": "../test-v37/a-trap.webp",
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
    "image": "../test-v32/gesprek-0-1.webp",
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
    "image": "../test-v36/d-zorg.webp",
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
