const ROLES = [
  {
    "name": "Het meisje",
    "where": "Schoolwoning",
    "image": "assets/gesprek-0-0.webp",
    "pair": 2,
    "question": "Wat vond een klasgenoot in het café dat iets over de oorlog vertelt?"
  },
  {
    "name": "De cafébewoonster",
    "where": "Café Van Hoven",
    "image": "assets/gesprek-1-0.webp",
    "pair": 3,
    "question": "Wat gebeurde er in de schoolwoning terwijl het dorp werd bevrijd?"
  },
  {
    "name": "James",
    "where": "Bij de school",
    "image": "assets/gesprek-2-0.webp",
    "pair": 0,
    "question": "Hoe veranderde het café voor de mensen die er woonden?"
  },
  {
    "name": "De Duitse soldaat",
    "where": "De cafézaal",
    "image": "assets/gesprek-3-0.webp",
    "pair": 1,
    "question": "Wat weet een klasgenoot over de ontmoeting tussen de meester en een Amerikaan?"
  }
];
const SCENES = {
  "a-intro": {
    "id": "a-intro",
    "role": 0,
    "image": "assets/plaat-33-0.webp",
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
    "image": "assets/gesprek-0-0.webp",
    "title": "‘Mijn hand doet pijn’",
    "body": "Ze houdt zich vast aan de deurpost. ‘Mama hield me zó stevig vast. Ik wilde naar buiten. Nu weet ik het niet meer. Hoor jij dat ook?’",
    "options": [
      {
        "label": "Ik blijf bij je. Zullen we kijken?",
        "to": "a-cross"
      }
    ],
    "dialogue": true
  },
  "a-cross": {
    "id": "a-cross",
    "role": 0,
    "image": "assets/a-raam.webp",
    "title": "Bij het raam",
    "body": "Boven kraakt een plank. Het meisje knikt naar de trap en dan naar het raam. ‘Wat denk jij? Eerst luisteren of even kijken?’",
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
    "dialogue": true
  },
  "a-stairs": {
    "id": "a-stairs",
    "role": 0,
    "image": "assets/a-trap.webp",
    "title": "Licht bij de trap",
    "body": "Boven kraakt iets. Het meisje houdt haar adem in en wijst naar de trap. ‘Sst. Daar is het weer.’",
    "options": [
      {
        "label": "Blijf bij het meisje",
        "to": "a-cover"
      }
    ],
    "sound": "steps",
    "dialogue": true
  },
  "a-cover": {
    "id": "a-cover",
    "role": 0,
    "image": "assets/a-deken.webp",
    "title": "Onder de deken",
    "body": "Het meisje klemt de deken vast. ‘Ik hoor voetstappen. Denk je dat het iemand is die wij kennen?’",
    "options": [
      {
        "label": "Ik hoor stappen, verder weet ik niets",
        "to": "a-stair-end",
        "clue": {
          "id": "a-audio",
          "kind": "Waarneming",
          "text": "Ik hoorde voetstappen; het geluid vertelt niet wie er loopt."
        }
      },
      {
        "label": "Misschien is het iemand die we kennen",
        "to": "a-stair-end-alt",
        "clue": {
          "id": "a-audio",
          "kind": "Waarneming",
          "text": "Ik hoorde voetstappen; het geluid vertelt niet wie er loopt."
        }
      }
    ],
    "dialogue": true
  },
  "a-stair-end": {
    "id": "a-stair-end",
    "role": 0,
    "image": "assets/a-kier.webp",
    "title": "Een streep licht",
    "body": "‘Precies. Ik hoor ze ook.’ Ze wijst naar de kier. ‘Zou jij door zo’n smal stukje kunnen zien wie daar loopt?’",
    "options": [
      {
        "label": "Nee, ik zou op een stem wachten.",
        "to": "a-return"
      }
    ],
    "dialogue": true
  },
  "a-street": {
    "id": "a-street",
    "role": 0,
    "image": "assets/a-buiten.webp",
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
    "image": "assets/c-dorp.webp",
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
        "to": "a-view-end-alt",
        "clue": {
          "id": "a-view",
          "kind": "Waarneming",
          "text": "Ik zag mensen op straat; hun gedachten en gevoelens zijn niet zeker."
        }
      }
    ],
    "dialogue": true
  },
  "a-view-end": {
    "id": "a-view-end",
    "role": 0,
    "image": "assets/a-avondraam.webp",
    "title": "Van binnen naar buiten",
    "body": "‘Dat zag ik ook. Maar ik kon niet horen wat ze zeiden.’ Die avond kijkt ze opnieuw naar buiten.",
    "options": [
      {
        "label": "Ga terug naar haar",
        "to": "a-return"
      }
    ],
    "dialogue": true
  },
  "a-return": {
    "id": "a-return",
    "role": 0,
    "image": "assets/gesprek-0-1.webp",
    "title": "‘Hoe begrepen ze elkaar?’",
    "body": "‘Ze zeggen dat er Amerikanen in het dorp zijn. Hoe zou de meester met ze gepraat hebben?’ Ze kijkt naar de kelder. ‘Daar sliepen we die nacht weer.’",
    "options": [
      {
        "label": "Waarom gingen jullie weer naar beneden?",
        "to": "a-night"
      }
    ],
    "dialogue": true
  },
  "a-night": {
    "id": "a-night",
    "role": 0,
    "image": "assets/a-nacht.webp",
    "title": "Beneden",
    "body": "‘Dat weet ik niet precies.’ In het verslag staat dat de familie Warnier die nacht weer in de kelder sliep. De reden staat er niet bij.",
    "options": [
      {
        "label": "Zoek uit hoe de ontmoeting verliep",
        "to": "ac-path",
        "clue": {
          "id": "a-family",
          "kind": "Brongegeven",
          "text": "Het gezin van meester Warnier bracht die nacht opnieuw in de kelder door. De reden staat niet vast.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      }
    ],
    "dialogue": true
  },
  "ac-path": {
    "id": "ac-path",
    "role": 2,
    "image": "assets/c-boomgaard.webp",
    "title": "Naar de boomgaard",
    "body": "Hoe begon het contact? Je kijkt terug naar de Amerikanen bij het dorp. James is een bedacht personage. Zijn woorden zijn in het Nederlands weergegeven.",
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
    "image": "assets/gesprek-2-0.webp",
    "title": "‘Hi! Begrijp je me?’",
    "body": "{handoff} James steekt zijn hand uit. ‘En als je mijn woorden niet verstaat? Hoe zeg je dan welkom?’",
    "options": [
      {
        "label": "Ik zou mijn hand uitsteken.",
        "to": "ac-hand"
      },
      {
        "label": "Ik zou iets aanbieden.",
        "to": "ac-ink"
      }
    ],
    "dialogue": true
  },
  "ac-hand": {
    "id": "ac-hand",
    "role": 2,
    "image": "assets/handdruk.webp",
    "title": "Een handdruk",
    "body": "‘Zo dus!’ James steekt zijn hand uit. Dit gebaar is bedacht. Wat weten we wel over het welkom in Mesch?",
    "options": [
      {
        "label": "Wat schreef de meester zelf?",
        "to": "ac-next",
        "clue": {
          "id": "ac-gesture",
          "kind": "Interpretatie",
          "text": "Een gebaar kan mensen helpen elkaar te begrijpen; deze handdruk is een reconstructie."
        }
      }
    ],
    "dialogue": true
  },
  "ac-ink": {
    "id": "ac-ink",
    "role": 2,
    "image": "assets/brief.webp",
    "title": "Inkt en papier",
    "body": "‘Laten zien wat je bedoelt, ja!’ De meester beschreef hoe een Amerikaan sigaretten ruilde voor inkt. James is een bedacht personage.",
    "options": [
      {
        "label": "Wat weet de meester nog meer?",
        "to": "ac-next",
        "clue": {
          "id": "ac-ink",
          "kind": "Brongegeven",
          "text": "Een Amerikaan ruilde sigaretten voor inkt bij de meester; James is bedacht.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      }
    ],
    "dialogue": true
  },
  "ac-next": {
    "id": "ac-next",
    "role": 2,
    "image": "assets/c-meester.webp",
    "title": "Een ontmoeting bij de heg",
    "body": "Jef Warnier, het hoofd van de school, verwelkomde Amerikanen in Mesch. Dat staat in het verslag. De schilder bedacht de precieze gebaren.",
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
    "image": "assets/gesprek-2-1.webp",
    "title": "‘En binnen?’",
    "body": "‘Toen ik mensen zag, was ik opgelucht.’ James glimlacht even. ‘Wat weet jij over het gezin dat ik van buiten niet kon zien?’",
    "options": [
      {
        "label": "En buiten Mesch?",
        "to": "winter"
      }
    ],
    "dialogue": true
  },
  "b-intro": {
    "id": "b-intro",
    "role": 1,
    "image": "assets/plaat-33-1.webp",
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
    "image": "assets/gesprek-1-0.webp",
    "title": "‘Die stoel hoort daar’",
    "body": "Ze kijkt even op. ‘Daar zat altijd iemand die precies wist wie er door de straat liep.’ Ze stopt met poetsen. ‘Nu hoor ik alleen mijn emmer.’",
    "options": [
      {
        "label": "Wat zag je toen je weer binnenkwam?",
        "to": "b-choice"
      }
    ],
    "dialogue": true
  },
  "b-choice": {
    "id": "b-choice",
    "role": 1,
    "image": "assets/b-deuropen.webp",
    "title": "De deur gaat open",
    "body": "‘Zie je dat daar op tafel? Of valt jou iets anders op aan de zaal?’",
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
    "dialogue": true
  },
  "b-band": {
    "id": "b-band",
    "role": 1,
    "image": "assets/b-verband.webp",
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
    "image": "assets/b-schaar.webp",
    "title": "Een schaar",
    "body": "‘Eén schaar ligt ook in mijn keuken. Maar er waren meer scharen en rollen verband. Wat zegt die combinatie?’",
    "options": [
      {
        "label": "Het kan wijzen op verzorging",
        "to": "b-clean-a",
        "clue": {
          "id": "b-objects",
          "kind": "Brongegeven",
          "text": "De bewoners vonden scharen en verband in het café.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      },
      {
        "label": "Een schaar bewijst niet alles",
        "to": "b-clean-a-alt",
        "clue": {
          "id": "b-objects",
          "kind": "Brongegeven",
          "text": "De bewoners vonden scharen en verband in het café.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      }
    ],
    "dialogue": true
  },
  "b-clean-a": {
    "id": "b-clean-a",
    "role": 1,
    "image": "assets/b-schrobben.webp",
    "title": "Schoonmaken",
    "body": "‘Ja, dat zou kunnen. Vooral door dat verband erbij.’ Ze wringt een doek uit. ‘Wie zou ons kunnen vertellen wat hier gebeurd is?’",
    "options": [
      {
        "label": "Wat herinner jij je nog?",
        "to": "b-return"
      }
    ],
    "dialogue": true
  },
  "b-room": {
    "id": "b-room",
    "role": 1,
    "image": "assets/b-ruimte.webp",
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
    "image": "assets/d-stoelen.webp",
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
        "to": "b-clean-b-alt",
        "clue": {
          "id": "b-space",
          "kind": "Interpretatie",
          "text": "De veranderde inrichting laat zien dat het dagelijks gebruik van het café onderbroken was."
        }
      }
    ],
    "dialogue": true
  },
  "b-clean-b": {
    "id": "b-clean-b",
    "role": 1,
    "image": "assets/b-herstel.webp",
    "title": "Ruimte voor bezoekers",
    "body": "‘Ja, aan deze tafel kwamen de buren altijd bij elkaar.’ Ze maakt weer plaats. ‘Wie zou jij als eerste uitnodigen?’",
    "options": [
      {
        "label": "Ik zou de buren vragen. En jij?",
        "to": "b-return"
      }
    ],
    "dialogue": true
  },
  "b-return": {
    "id": "b-return",
    "role": 1,
    "image": "assets/gesprek-1-1.webp",
    "title": "‘Waarom stond alles anders?’",
    "body": "‘Ik wilde de buren weer aan hun eigen tafel zien. Maar eerst moest alles schoon.’ Ze aarzelt. ‘Wil je weten hoe het hier eerder was?’",
    "options": [
      {
        "label": "Ja, wat stond er vroeger op tafel?",
        "to": "b-cup"
      }
    ],
    "dialogue": true
  },
  "b-cup": {
    "id": "b-cup",
    "role": 1,
    "image": "assets/b-kopje.webp",
    "title": "Een gewone cafétafel",
    "body": "De bewoners kwamen uit de kelder en begonnen aan de schoonmaak. Stel je voor dat je na al dat werk weer koffie kunt schenken.",
    "options": [
      {
        "label": "Bekijk de eerdere situatie",
        "to": "bd-path",
        "clue": {
          "id": "b-recovery",
          "kind": "Brongegeven",
          "text": "Na het vertrek kwamen de cafébewoners uit de kelder en begonnen aan de schoonmaak.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      }
    ]
  },
  "bd-path": {
    "id": "bd-path",
    "role": 3,
    "image": "assets/cafe.webp",
    "title": "Een terugblik: de cafézaal",
    "body": "Stel je de zaal voor toen hier nog gasten zaten. Op 12 september kreeg het Duitse leger opdracht hier een plek voor gewonden en een nachtverblijf in te richten.",
    "options": [
      {
        "label": "Bekijk het andere perspectief",
        "to": "bd-talk"
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "bd-talk": {
    "id": "bd-talk",
    "role": 3,
    "image": "assets/gesprek-3-0.webp",
    "title": "De zaal kreeg een andere functie",
    "body": "{handoff} De soldaat schuift een stoel opzij. ‘Hier moet ruimte komen. Waar wil je naar kijken?’",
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
    "image": "assets/d-zorg.webp",
    "title": "Een plek voor verzorging",
    "body": "De zaal diende als tijdelijk ziekenhuis. De specifieke afgebeelde voorwerpen en personen zijn verbeeld.",
    "options": [
      {
        "label": "Onthoud het brongegeven",
        "to": "bd-next",
        "clue": {
          "id": "bd-care",
          "kind": "Brongegeven",
          "text": "Het Duitse leger gebruikte café Van Hoven als tijdelijk ziekenhuis.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "bd-cabinet": {
    "id": "bd-cabinet",
    "role": 3,
    "image": "assets/d-kast.webp",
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
    "image": "assets/plaat-31-3.webp",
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
    "role": 3,
    "image": "assets/plaat-33-3.webp",
    "title": "‘Wat blijft er achter?’",
    "body": "De soldaat kijkt om. ‘Straks zijn wij weg. Waaraan zullen de bewoners merken wat er binnen is gebeurd?’",
    "options": [
      {
        "label": "En buiten Mesch?",
        "to": "winter"
      }
    ],
    "dialogue": true
  },
  "c-intro": {
    "id": "c-intro",
    "role": 2,
    "image": "assets/c-boomgaard.webp",
    "title": "Tussen de fruitbomen",
    "body": "James kijkt tussen de bomen door naar Mesch. Hij is een bedacht personage. Zijn woorden zijn in het Nederlands weergegeven.",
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
    "image": "assets/gesprek-2-0.webp",
    "title": "‘James’",
    "body": "Hij steekt zijn hand uit naar de meester. ‘James.’ Even lacht hij. ‘Thuis zou ik gewoon vragen of ik even binnen mag. Maar hier… Hoe weten ze dat ik het goed bedoel?’",
    "options": [
      {
        "label": "Misschien helpt een gebaar. Wie zie je?",
        "to": "c-choice"
      }
    ],
    "dialogue": true
  },
  "c-choice": {
    "id": "c-choice",
    "role": 2,
    "image": "assets/c-dorp.webp",
    "title": "Een onbekend dorp",
    "body": "James wijst naar de schoolwoning. ‘Ik ken hier niemand. Hoe laat je een vreemde merken dat hij welkom is?’",
    "options": [
      {
        "label": "Bekijk contact met de meester",
        "to": "c-hand"
      },
      {
        "label": "Onderzoek gastvrijheid in de schoolwoning",
        "to": "c-night"
      }
    ],
    "dialogue": true
  },
  "c-hand": {
    "id": "c-hand",
    "role": 2,
    "image": "assets/handdruk.webp",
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
    "image": "assets/brief.webp",
    "title": "Een potje inkt",
    "body": "Meester Warnier schreef dat hij een Amerikaan inkt gaf in ruil voor sigaretten. Wat vertelt dat over die ontmoeting?",
    "options": [
      {
        "label": "Dat een Amerikaan inkt kreeg",
        "to": "c-letter",
        "clue": {
          "id": "c-trade",
          "kind": "Brongegeven",
          "text": "Een Amerikaan ruilde sigaretten voor inkt bij de meester.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      },
      {
        "label": "We kennen de inhoud van een brief niet",
        "to": "c-letter-alt",
        "clue": {
          "id": "c-trade",
          "kind": "Brongegeven",
          "text": "Een Amerikaan ruilde sigaretten voor inkt bij de meester.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      }
    ]
  },
  "c-letter": {
    "id": "c-letter",
    "role": 2,
    "image": "assets/c-briefdicht.webp",
    "title": "Een brief voor thuis",
    "body": "‘Ja, de meester gaf een Amerikaan inkt.’ Op tafel ligt papier. Of die man een brief schreef, weten we niet.",
    "options": [
      {
        "label": "Praat verder met James",
        "to": "c-return"
      }
    ],
    "dialogue": true
  },
  "c-night": {
    "id": "c-night",
    "role": 2,
    "image": "assets/nacht.webp",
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
    "image": "assets/c-kaars.webp",
    "title": "Bij kaarslicht",
    "body": "De meester vertelde over een gesprek bij kaarslicht en een soldaat die bleef slapen. Wat kun je zeggen over deze plaat?",
    "options": [
      {
        "label": "Het verslag noemt een logé",
        "to": "c-house",
        "clue": {
          "id": "c-guest",
          "kind": "Brongegeven",
          "text": "Een Amerikaan overnachtte bij de familie Warnier; het is niet bewezen dat de verschillende beschreven mannen dezelfde waren.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      },
      {
        "label": "De plaat laat een mogelijke situatie zien",
        "to": "c-house-alt",
        "clue": {
          "id": "c-guest",
          "kind": "Brongegeven",
          "text": "Een Amerikaan overnachtte bij de familie Warnier; het is niet bewezen dat de verschillende beschreven mannen dezelfde waren.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      }
    ]
  },
  "c-house": {
    "id": "c-house",
    "role": 2,
    "image": "assets/plaat-33-2.webp",
    "title": "Een huis voor een gast",
    "body": "De meester beschreef zijn gast. We weten niet of dat ook de man van de inktruil was. Welke vraag zou je de familie stellen?",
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
    "image": "assets/gesprek-2-1.webp",
    "title": "‘Wat weet jij over het gezin?’",
    "body": "‘Ik heb de meester gesproken. Maar dat meisje…’ James kijkt op. ‘Zou zij ons al gezien hebben voor we bij het huis kwamen?’",
    "options": [
      {
        "label": "Wat zag de meester zelf?",
        "to": "c-master"
      }
    ],
    "dialogue": true
  },
  "c-master": {
    "id": "c-master",
    "role": 2,
    "image": "assets/c-meester.webp",
    "title": "De meester en de bewoners",
    "body": "Eerder die dag verwelkomde meester Warnier Amerikanen in Mesch. De schilder bedacht hun gebaren. Wat kon het gezin vanuit huis zien?",
    "options": [
      {
        "label": "Volg het verhaal van het gezin",
        "to": "ca-path",
        "clue": {
          "id": "c-contact",
          "kind": "Brongegeven",
          "text": "Meester Warnier beschreef contact met Amerikanen in zijn verslag.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      }
    ]
  },
  "ca-path": {
    "id": "ca-path",
    "role": 0,
    "image": "assets/a-raam.webp",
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
    "image": "assets/gesprek-0-0.webp",
    "title": "‘Kom eens kijken’",
    "body": "{handoff} Ze wenkt je dichterbij. ‘Wat zou jij vanaf hier kunnen horen of zien?’",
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
    "image": "assets/a-trap.webp",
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
    "image": "assets/a-buiten.webp",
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
    "image": "assets/a-deken.webp",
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
    "image": "assets/gesprek-0-1.webp",
    "title": "‘Wat zag jij?’",
    "body": "‘Ik zag maar een stukje van de straat. Wat ben jij over de Amerikanen te weten gekomen?’",
    "options": [
      {
        "label": "En buiten Mesch?",
        "to": "winter"
      }
    ],
    "dialogue": true
  },
  "d-intro": {
    "id": "d-intro",
    "role": 3,
    "image": "assets/plaat-33-3.webp",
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
    "image": "assets/gesprek-3-0.webp",
    "title": "‘Aan de kant’",
    "body": "Hij tilt een stoel op. ‘We hebben bevel gekregen de zaal vrij te maken.’ Hij kijkt naar de deur. ‘De mensen die hier wonen hebben we niets gevraagd.’",
    "options": [
      {
        "label": "Waarom moet de zaal leeg?",
        "to": "d-choice"
      }
    ],
    "dialogue": true,
    "context": "Verbeelde terugblik"
  },
  "d-choice": {
    "id": "d-choice",
    "role": 3,
    "image": "assets/cafe.webp",
    "title": "Een dorpscafé",
    "body": "‘Er moeten bedden komen voor gewonden. Eerst stonden hier tafels voor gasten.’ Waar wil je meer over weten?",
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
    "context": "Verbeelde terugblik",
    "dialogue": true
  },
  "d-chair": {
    "id": "d-chair",
    "role": 3,
    "image": "assets/d-stoelen.webp",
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
    "image": "assets/d-kast.webp",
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
        "to": "d-furniture-alt",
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
    "image": "assets/plaat-31-3.webp",
    "title": "Een andere functie",
    "body": "Op de plaat zie je bedden waar eerst tafels konden staan. De bron vertelt dat de zaal als tijdelijk ziekenhuis diende.",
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
    "image": "assets/d-zorg.webp",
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
    "image": "assets/route-3.webp",
    "title": "Een zaal voor verzorging",
    "body": "Wat zegt dit beeld samen met het verslag?",
    "options": [
      {
        "label": "De ruimte kreeg een zorgfunctie",
        "to": "d-care-end",
        "clue": {
          "id": "d-hospital",
          "kind": "Brongegeven",
          "text": "Het Duitse leger gebruikte de cafézaal als tijdelijk ziekenhuis.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      },
      {
        "label": "De precieze inrichting blijft onzeker",
        "to": "d-care-end-alt",
        "clue": {
          "id": "d-hospital",
          "kind": "Brongegeven",
          "text": "Het Duitse leger gebruikte de cafézaal als tijdelijk ziekenhuis.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "d-care-end": {
    "id": "d-care-end",
    "role": 3,
    "image": "assets/plaat-31-3.webp",
    "title": "Wat moet er terug?",
    "body": "De bedden nemen de plaats van de tafels in. Wat konden de bewoners hier nu niet meer doen?",
    "options": [
      {
        "label": "Kijk wat dit voor het dorp betekent",
        "to": "d-return"
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "d-return": {
    "id": "d-return",
    "role": 3,
    "image": "assets/gesprek-3-1.webp",
    "title": "De gevolgen voor het dorp",
    "body": "De soldaat verlaat het café. Straks hoor je de bewoners. Welke vraag wil je hun stellen?",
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
    "role": 1,
    "image": "assets/plaat-33-1.webp",
    "title": "De bewoners en hun dorp",
    "body": "De soldaten moesten hier een lazaret en een slaapplek inrichten. Nu zijn ze weg. De cafébewoonster staat bij de deur. Wat zou ze aantreffen?",
    "options": [
      {
        "label": "Ga met haar naar binnen",
        "to": "db-path",
        "clue": {
          "id": "d-context",
          "kind": "Brongegeven",
          "text": "Duitse militairen moesten in café Van Hoven een lazaret en nachtverblijf inrichten.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      }
    ],
    "context": "Na het vertrek"
  },
  "db-path": {
    "id": "db-path",
    "role": 1,
    "image": "assets/b-deuropen.webp",
    "title": "De deur gaat weer open",
    "body": "De vrouw kijkt de zaal in. ‘Ik weet nog goed wat ik hier zag toen we uit de kelder kwamen. Wil je het horen?’",
    "options": [
      {
        "label": "Ja, wat zag je?",
        "to": "db-talk"
      }
    ],
    "context": "Later, na de bezetting",
    "dialogue": true
  },
  "db-talk": {
    "id": "db-talk",
    "role": 1,
    "image": "assets/gesprek-1-0.webp",
    "title": "‘De zaal was óns café’",
    "body": "{handoff} Ze veegt haar handen af. ‘Zal ik je laten zien wat er nog lag? Of hoe we hier weer een café van maakten?’",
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
    "image": "assets/b-schaar.webp",
    "title": "Achtergebleven spullen",
    "body": "Scharen en verband werden door de caféfamilie aangetroffen. Ze passen bij de eerdere zorgfunctie.",
    "options": [
      {
        "label": "Onthoud het brongegeven",
        "to": "db-next",
        "clue": {
          "id": "db-objects",
          "kind": "Brongegeven",
          "text": "De caféfamilie vond na het vertrek onder meer scharen en verband.",
          "source": "De bevrijding van Eijsden-Margraten in september 1944, blz. 83–85"
        }
      }
    ]
  },
  "db-rebuild": {
    "id": "db-rebuild",
    "role": 1,
    "image": "assets/b-herstel.webp",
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
    "image": "assets/b-kopje.webp",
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
    "image": "assets/gesprek-1-1.webp",
    "title": "‘Het is zo stil’",
    "body": "‘Toen de tafel weer op haar plek stond, miste ik nog iets. Het gepraat aan de tafels.’ Ze kijkt op. ‘Wat zou jij het eerst terug willen?’",
    "options": [
      {
        "label": "En buiten Mesch?",
        "to": "winter"
      }
    ],
    "dialogue": true
  },
  "remember": {
    "id": "remember",
    "role": 0,
    "image": "assets/remember.webp",
    "title": "Aan wie denk jij?",
    "body": "Op 4 mei herdenken we oorlogsslachtoffers. Welk verhaal zou jij willen doorgeven aan iemand die hier voor het eerst komt?",
    "options": [
      {
        "label": "Wat vieren we op 5 mei?",
        "to": "freedom"
      }
    ]
  },
  "freedom": {
    "id": "freedom",
    "role": 0,
    "image": "assets/freedom.webp",
    "title": "Vrij om samen te zijn",
    "body": "Op 5 mei vieren we de vrijheid. Mesch werd al op 12 september 1944 bevrijd. Wat doen deze kinderen dat toen niet vanzelfsprekend was? Vergelijk dat met jouw verhaal.",
    "options": [
      {
        "label": "Open mijn logboek",
        "to": "finish"
      }
    ]
  },
  "a-stair-end-alt": {
    "id": "a-stair-end-alt",
    "role": 0,
    "image": "assets/a-avondraam.webp",
    "title": "Een bekende?",
    "body": "‘Misschien wel. Ik hoop dat het iemand is die we kennen.’ Later, bij het raam, vraagt ze zacht: ‘Waaraan zou je die persoon herkennen?’",
    "options": [
      {
        "label": "Misschien aan de stem. Wat hoorde jij?",
        "to": "a-return"
      }
    ],
    "dialogue": true
  },
  "a-view-end-alt": {
    "id": "a-view-end-alt",
    "role": 0,
    "image": "assets/a-trap.webp",
    "title": "Wat zag je precies?",
    "body": "‘Ik hoop dat je gelijk hebt.’ Ze gaat op de trap zitten. ‘Wat zag je aan hun gezicht of houding waardoor je dat dacht?’",
    "options": [
      {
        "label": "Aan hun gezichten, maar ik kan me vergissen.",
        "to": "a-return"
      }
    ],
    "dialogue": true
  },
  "b-clean-a-alt": {
    "id": "b-clean-a-alt",
    "role": 1,
    "image": "assets/b-herstel.webp",
    "title": "Meer dan één aanwijzing",
    "body": "‘Klopt. Een schaar gebruik ik thuis ook.’ Ze maakt de tafel schoon. ‘Welke andere vondst helpt je om te begrijpen wat hier gebeurde?’",
    "options": [
      {
        "label": "De rollen verband. Wat zag je nog meer?",
        "to": "b-return"
      }
    ],
    "dialogue": true
  },
  "b-clean-b-alt": {
    "id": "b-clean-b-alt",
    "role": 1,
    "image": "assets/b-schrobben.webp",
    "title": "Wat hoort hier thuis?",
    "body": "‘Dat snap ik. Ik miste zelfs mijn eigen spullen op hun vaste plek.’ Ze spoelt de doek uit. ‘Wat zou jij als eerste terugzetten?’",
    "options": [
      {
        "label": "De tafel bij het raam. En jij?",
        "to": "b-return"
      }
    ],
    "dialogue": true
  },
  "c-letter-alt": {
    "id": "c-letter-alt",
    "role": 2,
    "image": "assets/plaat-33-2.webp",
    "title": "Een onbekende brief",
    "body": "‘Dat klopt. Je weet niet eens of er een brief was.’ Stel dat je er een vond. Wat zou je eerst willen weten over de schrijver?",
    "options": [
      {
        "label": "Praat verder met James",
        "to": "c-return"
      }
    ],
    "dialogue": true
  },
  "c-house-alt": {
    "id": "c-house-alt",
    "role": 2,
    "image": "assets/c-briefdicht.webp",
    "title": "Wat vertelt het licht?",
    "body": "De meester schreef dat ze bij kaarslicht praatten. Hoe de kamer eruitzag, heeft de schilder ingevuld. Welk detail zou jij willen controleren?",
    "options": [
      {
        "label": "Praat verder met James",
        "to": "c-return"
      }
    ]
  },
  "d-furniture-alt": {
    "id": "d-furniture-alt",
    "role": 3,
    "image": "assets/route-3.webp",
    "title": "Wat stond waar?",
    "body": "Inderdaad, een schilder kiest zelf waar de meubels staan. Welk bewijs zou je nodig hebben om de echte indeling te kennen?",
    "options": [
      {
        "label": "Kijk naar het hele verhaal",
        "to": "d-return"
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "d-care-end-alt": {
    "id": "d-care-end-alt",
    "role": 3,
    "image": "assets/d-kast.webp",
    "title": "De kast en de stoelen",
    "body": "Je kunt niet weten of die kast daar stond. Het verslag vertelt wel waarvoor de zaal werd gebruikt. Wat zou een bewoner hier gemist hebben?",
    "options": [
      {
        "label": "Kijk wat dit voor het dorp betekent",
        "to": "d-return"
      }
    ],
    "context": "Verbeelde terugblik"
  },
  "thuiskomst": {
    "id": "thuiskomst",
    "role": 0,
    "image": "assets/thuiskomst.webp",
    "caption": "Na de oorlog · Verbeelde situatie",
    "title": "De lege stoel",
    "body": "Sommige mensen kwamen na de oorlog terug uit een kamp of van een onderduikadres. Thuis misten ze familie. Kijk naar de stoel. Hoe kun je iemand blijven herinneren?",
    "options": [
      {
        "label": "Volg een naam in de stoep",
        "to": "steen"
      },
      {
        "label": "Ga naar Margraten",
        "to": "margraten"
      }
    ]
  },
  "steen": {
    "id": "steen",
    "role": 0,
    "image": "assets/steen.webp",
    "caption": "Stolperstein · Voorbeeld",
    "title": "Hier woonde iemand",
    "body": "Een Stolperstein herinnert aan iemand die de nazi’s vervolgden. De plaat is een voorbeeld. In Maastricht liggen de stenen voor Heinrich Gläser en zijn moeder Esta naast elkaar. Wat zou jij over hen willen weten?",
    "options": [
      {
        "label": "Wat vertelt een naam op die plek?",
        "to": "remember"
      }
    ]
  },
  "margraten": {
    "id": "margraten",
    "role": 0,
    "image": "assets/margraten.webp",
    "caption": "Margraten · Nu",
    "title": "Ook zonder graf",
    "body": "Op de Amerikaanse begraafplaats staan ook muren met meer dan 1.700 namen van vermisten. Stel je voor dat je daar de naam van een familielid vindt. Wat zou je over die persoon willen weten?",
    "options": [
      {
        "label": "Waarom bewaren we die namen?",
        "to": "remember"
      }
    ]
  },
  "winter": {
    "id": "winter",
    "role": 0,
    "caption": "Winter 1944–1945 · West-Nederland",
    "image": "assets/winter.webp",
    "title": "Op zoek naar eten",
    "body": "Mesch is al bevrijd. In het westen duurt de bezetting voort. Tijdens de Hongerwinter trekken mensen vanuit de stad naar boerderijen voor eten. Wat zou jij in die lege tassen hopen mee te nemen?",
    "options": [
      {
        "label": "Wat wachtte mensen na de oorlog?",
        "to": "thuiskomst"
      }
    ]
  }
};
const HANDOFF = {
  "ac-talk": {
    "a-audio": "‘Dus je hoorde alleen voetstappen? Je kon toen niet weten wie er liep.’",
    "a-view": "‘Je zag mensen op straat. Kon je ook zien of we elkaar begrepen?’"
  },
  "ca-talk": {
    "c-trade": "‘Heeft de meester inkt weggegeven? Dat heb ik vanuit de kelder niet gezien.’",
    "c-guest": "‘Dus je hebt gehoord dat er iemand bleef slapen?’"
  },
  "bd-talk": {
    "b-objects": "Je vond scharen en verband. Nu zie je een bedachte soldaat in de zaal van eerder.",
    "b-space": "Je zag de meubels aan de kant. Nu zie je een bedachte soldaat in de zaal van eerder."
  },
  "db-talk": {
    "d-space": "‘Weet je nog waar die stoelen stonden?’",
    "d-hospital": "‘Ja, hier lagen gewonden. Hier, in onze zaal.’"
  }
};
SCENES["a-stairs"].body="Het meisje legt een vinger op haar lippen. Even is het stil. Dan kraakt de plank opnieuw. ‘Hoor je het nu?’";
SCENES["a-street"].body="Het meisje leunt over het hek. ‘Ik kan ze zien, maar ik versta geen woord. Kun jij aan iemand zien of hij bang is?’";
SCENES["a-street"].options[0].label="Kijk naar de straat";
SCENES["a-return"].body="‘Beneden hoorde ik alles. Boven kon ik tenminste zien wie er liep.’ Ze kijkt je aan. ‘Wat zou jij gedaan hebben?’";
SCENES["a-return"].options[0].label="En waar sliepen jullie die nacht?";
SCENES["a-night"].body="‘Weer in de kelder.’ Ze trekt de deken dichter om zich heen. Het verslag van de familie Warnier bevestigt waar ze sliepen. Waarom ze daar bleven, staat er niet bij.";
SCENES["ac-path"].body="Wie liep er buiten? Kijk terug naar de boomgaard, eerder die dag. Daar ontmoet je James, een bedacht personage. Je leest zijn woorden in het Nederlands.";
SCENES["ac-hand"].body="De meester pakt zijn hand. ‘Zo dus!’ De schilder bedacht de handdruk. Wat schreef de meester zelf over de ontmoeting?";
SCENES["b-band"].body="Een rol verband. Nog een. ‘Voor een snee in mijn vinger heb ik toch niet zóveel nodig?’ Ze schuift iets naar je toe.";
SCENES["b-return"].body="‘De eerste tafel stond weer op zijn plek. Ik had de doek nog in mijn hand.’ Ze glimlacht. ‘Wat zou jij nu doen?’";
SCENES["b-return"].options[0].label="Hoe begon het opruimen?";
SCENES["b-cup"].body="De bewoners kwamen uit de kelder en begonnen schoon te maken. Kijk naar het kopje. Wat stond er in deze zaal vóór de bewoners terugkwamen?";
SCENES["b-cup"].options[0].label="Kijk terug naar het café";
SCENES["bd-path"].body="Stel je voor dat je de tijd terugdraait. De tafels staan er nog. Op 12 september krijgt het Duitse leger opdracht hier een plek voor gewonden en een nachtverblijf in te richten.";
SCENES["bd-path"].options[0].label="Ga naar de man met de stoel";
SCENES["bd-next"].body="Eerst moesten de tafels wijken. Later vonden de bewoners scharen en verband. Welke sporen zou je zelf herkennen als je hier terugkwam?";
SCENES["c-return"].body="James kijkt op. ‘Ik heb de meester gesproken. Maar dat meisje… Denk je dat ze ons al zag aankomen?’";
SCENES["c-return"].options[0].label="Wat zag de meester zelf?";
SCENES["ca-path"].body="Aan de andere kant van het raam staat een meisje. Ze buigt zich naar voren. ‘Kun jij zien wie er bij de meester staat?’";
SCENES["ca-path"].options[0].label="Ga bij haar staan";
SCENES["ca-stair"].body="‘Daar! Weer een stap.’ Ze knijpt in je arm. ‘Ik dacht dat ik zijn schoenen zou herkennen. Maar zo klinkt iedereen hetzelfde.’";
SCENES["ca-view"].body="‘Ze staan zo dicht bij elkaar. Zouden ze elkaar kennen?’ Het meisje tuurt naar de straat. Wat kun je aan hun houding zien?";
SCENES["ca-next"].body="In de kelder klemt ze een deken vast. ‘Hier beneden kan ik alleen maar luisteren. Jij bent buiten geweest, toch?’";
SCENES["ca-next"].options[0].label="Vertel wat je buiten hoorde";
SCENES["d-chair"].body="De stoelen staan op elkaar. Waar zou je nog kunnen zitten als je hier met je buren wilde praten?";
SCENES["d-return"].body="De soldaat loopt weg. Straks komen de bewoners uit de kelder. Wat wil je hun als eerste vragen?";
SCENES["d-return"].options[0].label="Loop naar de ingang";
SCENES["d-out"].body="De soldaten zijn weg. Achter de cafédeur klinkt gerommel. De familie kan de zaal weer in.";
SCENES["d-out"].options[0].label="Kijk door de deur";
SCENES["db-scissors"].body="‘Kijk, hier lag er nog een.’ De caféfamilie vond scharen en rollen verband. Wat vertelt dat over de tijd dat de bewoners in de kelder zaten?";
SCENES["db-next"].body="‘Hoor je dat?’ Ze zet het kopje neer. ‘Vroeger kon je dat hier nooit horen.’";
SCENES["db-next"].options[0].label="Waarom was dat?";
SCENES["winter"].body="In het westen duurt de bezetting voort. Tijdens de Hongerwinter lopen mensen naar boerderijen op zoek naar eten. Wat hoop je op de terugweg in die tas te dragen?";
SCENES['a-return'].title='Bij het raam of bij mama?'
SCENES['b-return'].title='De eerste tafel'
SCENES['c-return'].title='Zag ze ons al?'
SCENES['db-path'].options[0].label='Ja, vertel eens.'
SCENES['db-next'].dialogue=true
SCENES['a-night'].body='‘Weer in de kelder.’ Ze trekt de deken dichter om zich heen. Volgens het verslag sliep de familie Warnier daar die nacht opnieuw. De reden staat er niet bij.'

SCENES['a-talk'].options[0].label='Luister samen'
SCENES['b-talk'].options[0].label='Kijk de zaal rond'
SCENES['c-talk'].options[0].label='Kijk naar de schoolwoning'
SCENES['d-talk'].body+=' Hij zucht. ‘Wat wil je weten?’'
SCENES['c-house'].options[0].label='Wie bleef er die nacht slapen?'
SCENES['c-letter-alt'].options[0].label='Aan wie zou hij schrijven?'
SCENES['c-house-alt'].options[0].label='Waar stond de kaars?'
SCENES['d-furniture-alt'].options[0].label='Ik zou een oude foto zoeken.'
SCENES['d-care-end-alt'].options[0].label='Misschien de vaste gasten.'
SCENES['d-care-end'].options[0].label='Ze konden geen gasten ontvangen.'
