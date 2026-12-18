/* Mesch 1944 V38 — historische reconstructies en vertakkingen */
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
    "body": "Het meisje woont bij de meester. Ze wenkt je naar binnen. Buiten is het onrustig. Wat gebeurt er met een gewoon huis als de oorlog dichtbij komt?",
    "options": [
      {
        "label": "Praat met het meisje",
        "to": "a-talk"
      }
    ]
  },
  "a-talk": {
    "id": "a-talk",
    "role": 0,
    "image": "../test-v32/gesprek-0-0.webp",
    "title": "‘Hoor jij dat ook?’",
    "body": "‘Mijn familie bleef dicht bij elkaar. Soms hoorde ik boven geluiden, zonder te weten wie er liep. Waar zou jij willen kijken?’",
    "options": [
      {
        "label": "Kijk met haar mee",
        "to": "a-cross"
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
    "body": "Je hoort opnieuw gedempte voetstappen. Het meisje vraagt: ‘Kun je aan schoenen horen waar iemand vandaan komt?’",
    "options": [
      {
        "label": "Nee, ik hoor alleen stappen",
        "to": "a-stair-end",
        "clue": {
          "id": "a-audio",
          "kind": "Waarneming",
          "text": "Ik hoorde voetstappen; het geluid vertelt niet wie er loopt."
        }
      },
      {
        "label": "Misschien is het iemand die we kennen",
        "to": "a-stair-end",
        "clue": {
          "id": "a-audio",
          "kind": "Waarneming",
          "text": "Ik hoorde voetstappen; het geluid vertelt niet wie er loopt."
        }
      }
    ]
  },
  "a-stair-end": {
    "id": "a-stair-end",
    "role": 0,
    "image": "../test-v36/a-kier.webp",
    "title": "Een streep licht",
    "body": "Pas als er meer bewijs is, kun je iets zeggen over wie buiten is. De geluiden blijven een aanwijzing, geen identificatie.",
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
    "body": "Het meisje vraagt: ‘Kijk je naar wat je ziet, of naar wat je denkt dat er gebeurt?’",
    "options": [
      {
        "label": "Ik zie mensen buiten",
        "to": "a-view-end",
        "clue": {
          "id": "a-view",
          "kind": "Waarneming",
          "text": "Ik zag mensen op straat; hun gedachten en gevoelens zijn niet zeker."
        }
      },
      {
        "label": "Ik denk dat ze opgelucht zijn",
        "to": "a-view-end",
        "clue": {
          "id": "a-view",
          "kind": "Waarneming",
          "text": "Ik zag mensen op straat; hun gedachten en gevoelens zijn niet zeker."
        }
      }
    ]
  },
  "a-view-end": {
    "id": "a-view-end",
    "role": 0,
    "image": "../test-v37/a-avondraam.webp",
    "title": "Van binnen naar buiten",
    "body": "Een houding of gezicht kan een aanwijzing zijn, maar je weet niet precies wat iemand voelt. Het meisje wil weten hoe de mensen elkaar konden begrijpen.",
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
    "body": "‘We hoorden van Amerikanen in het dorp. Ik vraag me af hoe de meester met hen kon praten. Wil jij dat uitzoeken?’ In zijn verslag staat dat het gezin ook later in de kelder verbleef.",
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
    "body": "Bij de school staat een Amerikaanse soldaat. Hij kijkt op wanneer je dichterbij komt.",
    "options": [
      {
        "label": "Praat met James",
        "to": "ac-talk"
      }
    ]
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
    "dialogue": true
  },
  "ac-hand": {
    "id": "ac-hand",
    "role": 2,
    "image": "../test-v35/handdruk.webp",
    "title": "Een handdruk",
    "body": "Een gebaar kan helpen om iemand welkom te heten. De precieze handdruk op deze plaat is verzonnen.",
    "options": [
      {
        "label": "Onthoud het verschil tussen gebaar en bewijs",
        "to": "ac-next",
        "clue": {
          "id": "ac-gesture",
          "kind": "Interpretatie",
          "text": "Een gebaar kan mensen helpen elkaar te begrijpen; deze handdruk is een reconstructie."
        }
      }
    ]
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
    ]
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
    ]
  },
  "ac-end": {
    "id": "ac-end",
    "role": 2,
    "image": "../test-v32/gesprek-2-1.webp",
    "title": "‘Vertel me wat anderen zagen’",
    "body": "James weet niet waarom het gezin beneden bleef. Een ander kind heeft misschien een andere aanwijzing. Neem alleen jouw eigen ontdekkingen mee.",
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ],
    "dialogue": true
  },
  "b-intro": {
    "id": "b-intro",
    "role": 1,
    "image": "../test-v31/plaat-33-1.webp",
    "title": "Café Van Hoven",
    "body": "De cafébewoonster staat bij de ingang. Het café was een plek waar mensen elkaar ontmoetten. Nu ziet ze iets dat daar anders is.",
    "options": [
      {
        "label": "Praat met de bewoonster",
        "to": "b-talk"
      }
    ]
  },
  "b-talk": {
    "id": "b-talk",
    "role": 1,
    "image": "../test-v32/gesprek-1-0.webp",
    "title": "‘Kijk eens wat hier ligt…’",
    "body": "‘Mijn eigen café zag er opeens heel anders uit. Wil je kijken naar wat er op tafel ligt, of naar de ruimte zelf?’",
    "options": [
      {
        "label": "Ga naar de deur",
        "to": "b-choice"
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
    "body": "‘Eén schaar ligt ook in mijn keuken. Maar er waren meer scharen en rollen verband. Wat zegt die combinatie?’",
    "options": [
      {
        "label": "Het kan wijzen op verzorging",
        "to": "b-clean-a",
        "clue": {
          "id": "b-objects",
          "kind": "Brongegeven",
          "text": "Na het vertrek vond de caféfamilie onder meer scharen en verband; dat past bij verzorging."
        }
      },
      {
        "label": "Een schaar bewijst niet alles",
        "to": "b-clean-a",
        "clue": {
          "id": "b-objects",
          "kind": "Brongegeven",
          "text": "Na het vertrek vond de caféfamilie onder meer scharen en verband; dat past bij verzorging."
        }
      }
    ]
  },
  "b-clean-a": {
    "id": "b-clean-a",
    "role": 1,
    "image": "../test-v36/b-schrobben.webp",
    "title": "Schoonmaken",
    "body": "De familie maakte het café weer bruikbaar. De precieze handelingen op deze plaat zijn verbeeld.",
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
    "body": "De bewoonster vraagt: ‘Wat zou jij missen als je je eigen zaal niet meer kon gebruiken?’",
    "options": [
      {
        "label": "Ruimte om mensen te ontvangen",
        "to": "b-clean-b",
        "clue": {
          "id": "b-space",
          "kind": "Interpretatie",
          "text": "De veranderde inrichting laat zien dat het dagelijks gebruik van het café onderbroken was."
        }
      },
      {
        "label": "Mijn vertrouwde spullen",
        "to": "b-clean-b",
        "clue": {
          "id": "b-space",
          "kind": "Interpretatie",
          "text": "De veranderde inrichting laat zien dat het dagelijks gebruik van het café onderbroken was."
        }
      }
    ]
  },
  "b-clean-b": {
    "id": "b-clean-b",
    "role": 1,
    "image": "../test-v37/b-herstel.webp",
    "title": "Ruimte voor bezoekers",
    "body": "De familie begon weer aan het herstel van de vertrouwde ruimte. Een beeld kan je helpen de verandering te begrijpen, maar is geen archieffoto.",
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
    "body": "We gaan terug naar de bezetting, niet naar een ontmoeting op hetzelfde moment. De zaal werd door het Duitse leger als tijdelijk ziekenhuis gebruikt.",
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
    "body": "{handoff} In deze verbeelde ontmoeting is het Duitse personage samengesteld. Het verslag vertelt niet welke individuele soldaat hier was. Welke verandering wil je onderzoeken?",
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
        "label": "Onthoud wat veranderde",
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
    "body": "Je bent terug bij de bewoners. Welke andere aanwijzingen lagen er in het café? Een klasgenoot kan je helpen een completer verhaal te maken.",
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
    "body": "James is een bedacht Amerikaans personage. Hij staat voor een perspectief van buiten het dorp. Hij kent de bewoners en hun taal niet.",
    "options": [
      {
        "label": "Praat met James",
        "to": "c-talk"
      }
    ]
  },
  "c-talk": {
    "id": "c-talk",
    "role": 2,
    "image": "../test-v32/gesprek-2-0.webp",
    "title": "‘Hello!’",
    "body": "‘Hoe vertellen we elkaar iets als we elkaars woorden niet kennen?’ James wijst je naar de meester en naar de schoolwoning.",
    "options": [
      {
        "label": "Kijk naar het dorp",
        "to": "c-choice"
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
    "body": "In zijn verslag beschreef de meester een inktruil. Wat kun je daarmee aantonen?",
    "options": [
      {
        "label": "Dat een Amerikaan inkt kreeg",
        "to": "c-letter",
        "clue": {
          "id": "c-trade",
          "kind": "Brongegeven",
          "text": "Een Amerikaan ruilde sigaretten voor inkt bij de meester."
        }
      },
      {
        "label": "Niet wat er in een brief stond",
        "to": "c-letter",
        "clue": {
          "id": "c-trade",
          "kind": "Brongegeven",
          "text": "Een Amerikaan ruilde sigaretten voor inkt bij de meester."
        }
      }
    ]
  },
  "c-letter": {
    "id": "c-letter",
    "role": 2,
    "image": "../test-v36/c-briefdicht.webp",
    "title": "Een brief voor thuis",
    "body": "Een brief is hier een verbeelde mogelijkheid. We weten niet of de Amerikaan de brief schreef die we ons voorstellen.",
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
    "body": "De meester sprak bij kaarslicht met een Amerikaan. James is geen identificatie van die persoon.",
    "options": [
      {
        "label": "De gast bleef slapen, maar zijn identiteit is onzeker",
        "to": "c-house",
        "clue": {
          "id": "c-guest",
          "kind": "Brongegeven",
          "text": "Een Amerikaan overnachtte bij de familie Warnier; het is niet bewezen dat de verschillende beschreven mannen dezelfde waren."
        }
      },
      {
        "label": "De plaat laat een mogelijke situatie zien",
        "to": "c-house",
        "clue": {
          "id": "c-guest",
          "kind": "Brongegeven",
          "text": "Een Amerikaan overnachtte bij de familie Warnier; het is niet bewezen dat de verschillende beschreven mannen dezelfde waren."
        }
      }
    ]
  },
  "c-house": {
    "id": "c-house",
    "role": 2,
    "image": "../test-v31/plaat-33-2.webp",
    "title": "Een huis voor een gast",
    "body": "Gastvrijheid is een mogelijke betekenis van het geven van een slaapplaats. Over het gezin moet je andere aanwijzingen zoeken.",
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
    "body": "Je bent bij het meisje. Zij kan je iets vertellen over wat een kind uit de omgeving kon ervaren.",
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
        "label": "Onthoud deze aanwijzing",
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
        "label": "Onthoud deze aanwijzing",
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
    "body": "Het meisje kan niet weten wat er bij alle andere inwoners gebeurde. Nee, je hoeft niet opnieuw te spelen. Je klasgenoten hebben hun eigen ontdekkingen.",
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
    "body": "We beginnen met een verbeelde terugblik. Het café kreeg een andere functie tijdens de bezetting. De afgebeelde soldaat is een samengesteld personage.",
    "options": [
      {
        "label": "Bekijk dit perspectief",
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
    "body": "Het verslag vertelt dat het Duitse leger de zaal gebruikte. Het zegt niet welke individuele soldaat deze inrichting zag. Wat wil je onderzoeken?",
    "options": [
      {
        "label": "Ga naar de zaal",
        "to": "d-choice"
      }
    ],
    "dialogue": true,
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
    "body": "Wat kun je van een getekende inrichting leren?",
    "options": [
      {
        "label": "Hoe de zaal mogelijk anders werd gebruikt",
        "to": "d-furniture",
        "clue": {
          "id": "d-space",
          "kind": "Interpretatie",
          "text": "De verbeelde meubels tonen hoe het gewone cafégebruik mogelijk werd onderbroken."
        }
      },
      {
        "label": "Niet de exacte historische inventaris",
        "to": "d-furniture",
        "clue": {
          "id": "d-space",
          "kind": "Interpretatie",
          "text": "De verbeelde meubels tonen hoe het gewone cafégebruik mogelijk werd onderbroken."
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
    "body": "De zaal werd als tijdelijk ziekenhuis gebruikt. De exacte inrichting is niet aangetoond.",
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
    "body": "Wat zegt dit beeld samen met het verslag?",
    "options": [
      {
        "label": "De ruimte kreeg een zorgfunctie",
        "to": "d-care-end",
        "clue": {
          "id": "d-hospital",
          "kind": "Brongegeven",
          "text": "Het Duitse leger gebruikte de cafézaal als tijdelijk ziekenhuis."
        }
      },
      {
        "label": "De precieze inrichting blijft onzeker",
        "to": "d-care-end",
        "clue": {
          "id": "d-hospital",
          "kind": "Brongegeven",
          "text": "Het Duitse leger gebruikte de cafézaal als tijdelijk ziekenhuis."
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
    "body": "Het andere gebruik had gevolgen voor de inwoners. Hoe zou hun verhaal verdergaan?",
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
    "body": "De bron vertelt waarvoor de zaal diende. Nu volgt het latere perspectief: de bewoners die hun café terugkregen, niet een verzonnen gelijktijdige ontmoeting.",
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
    "body": "Later, na het vertrek, kijkt de bewoonster naar wat ze aantrof. Je voortgang blijft bewaard.",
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
        "label": "Onthoud wat dit betekent",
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
    "body": "De bewoonster en de eerdere zaal vertellen samen meer. Neem je eigen aanwijzingen mee naar het gesprek met klasgenoten.",
    "options": [
      {
        "label": "Sluit mijn reis af",
        "to": "finish"
      }
    ],
    "dialogue": true
  }
};
const HANDOFF = {
  "ac-talk": {
    "a-audio": "‘Je hoorde stappen, maar wist niet wie er liep. Nu kun je mij zien en spreken.’",
    "a-view": "‘Je zag mensen op straat. Maar je wist nog niet wat we elkaar vertelden.’"
  },
  "ca-talk": {
    "c-trade": "‘Je ontdekte iets over de inkt. Maar wat er in ons huis gebeurde, vraagt een andere aanwijzing.’",
    "c-guest": "‘Je weet van de gast. Wat kon iemand beneden eigenlijk waarnemen?’"
  },
  "bd-talk": {
    "b-objects": "Je vond scharen en verband. Bekijk nu hoe die voorwerpen konden passen bij de eerdere functie van de zaal.",
    "b-space": "Je zag dat gewone meubels moesten wijken. Onderzoek nu waarvoor die ruimte tijdens de bezetting diende."
  },
  "db-talk": {
    "d-space": "‘Je zag de verandering van de meubels. Kijk nu wat wij later aantroffen.’",
    "d-hospital": "‘Je weet waarom de zaal als ziekenhuis werd gebruikt. Kijk nu wat wij later aantroffen.’"
  }
};

/* V40: verbeelde, antwoordafhankelijke gesprekken. Historische aanwijzingen blijven ongewijzigd. */
const REPLIES={
'a-cover':['Precies. Ik kan alleen luisteren. Zullen we bij elkaar blijven?','Dat hoop ik ook. Maar hoe kunnen we dat zeker weten?'],
'a-neighbors':['Ja, dat kunnen we allebei zien.','Dat zou kunnen. Misschien voelen sommigen ook nog spanning.'],
'b-scissors':['Dat denk ik ook, zeker met al dat verband erbij.','Inderdaad. Kijk ook naar het verband dat erbij ligt.'],
'b-chair':['Ja, ik zou graag weer mensen ontvangen.','Ik begrijp je. Vertrouwde spullen maken een plek eigen.'],
'c-ink':['Juist, dat staat in het verslag van de meester.','Precies, de inhoud van een eventuele brief kennen we niet.'],
'c-candle':['Ja, over de identiteit moeten we voorzichtig blijven.','Inderdaad, het beeld is een mogelijke voorstelling.'],
'd-cabinet':['Ja, het laat zien hoe een ruimte kan veranderen.','Klopt, de exacte inventaris kennen we niet.'],
'd-beds':['Dat is wat het verslag ons vertelt.','Inderdaad, de zorgfunctie is bekend, de inrichting niet.']
};
SCENES['c-intro'].body='Tussen de fruitbomen staat een Amerikaanse soldaat. Hij groet je en wijst naar de huizen.';
SCENES['d-intro'].body='In een terugblik zie je het café tijdens de bezetting. De vertrouwde zaal heeft een andere functie gekregen.';
SCENES['bd-end'].body='Je staat weer buiten. De cafézaal heeft een geschiedenis die je aan de andere kinderen kunt vertellen.';
SCENES['ca-end'].body='‘Ik weet niet wat er in de andere huizen gebeurde. Misschien hebben jouw klasgenoten daar iets over ontdekt?’';
