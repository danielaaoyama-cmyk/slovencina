// 6-month plan (Dec 2026 – May 2027) built on "Slovenčina v pohode" (ff.unipo.sk/slovencina).
// Site items: [kind, title on the site, what it is, page_id]
//   kind: "learn"  = vocabulary / grammar / phrase lesson (Mon, Wed, Fri)
//         "listen" = dictation, song, ad (Tue, Thu)
//         "fun"    = traditions, games, reading, tips (Sat, Sun)
// dinner: questions your partner asks at the daily Slovak dinner ([slovak, english]).
// {partner} in a goal is replaced by the name set in the app (Me tab).
window.SK_PLAN = {
  site: "https://www.ff.unipo.sk/slovencina/?page_id=",
  months: [
    {
      id: "2026-12", title: "Stop freezing", icon: "🎄",
      goal: "Greet {partner}'s family, make a toast and chat about Christmas food.",
      units: ["18-rescue", "19-christmas"],
      items: [
        ["learn", "Ako vysvetliť, že nerozumiem", "Phrases: saying you don't understand (with audio)", 879],
        ["fun", "Keď príde Mikuláš", "St. Nicholas traditions (Dec 6)", 4095],
        ["learn", "Pozdravy a oslovenia", "Vocabulary: greetings and how to address people", 7783],
        ["learn", "Časovanie slovies na -ať", "Grammar: verbs in -ať", 4633],
        ["listen", "Diktát: Telefonický rozhovor", "Dictation: a phone call (long vowels)", 6579],
        ["fun", "Sv. Mikuláš", "Game", 3536],
        ["learn", "Emócie a nálada", "Vocabulary: emotions and moods", 7521],
        ["listen", "Reklama: Slovenské Vianoce (Zlatý Bažant II)", "Christmas TV ad + worksheet", 3884],
        ["learn", "Negácia", "Grammar: saying no / not", 430],
        ["listen", "Diktát: Obvyklé ráno", "Dictation: a usual morning", 6575],
        ["fun", "Vianočné jedlá", "Christmas food traditions", 4969],
        ["learn", "Ako prijať pozvanie", "Phrases: accepting an invitation", 2568],
        ["listen", "Téma Vianoce", "Slovak Christmas song + worksheet", 468],
        ["learn", "Časovanie slovies na -ovať", "Grammar: verbs in -ovať", 4635],
        ["listen", "Reklama: Vianoce sa nemôžu nepodariť (COOP Jednota)", "Christmas TV ad + worksheet", 3859],
        ["fun", "Vianočné filmy a rozprávky", "Christmas films and fairy tales", 7347],
        ["learn", "Zámená sa, si", "Grammar: sa / si", 374],
        ["learn", "Citoslovcia", "Vocabulary: interjections (au, fuj, jaj…)", 7520],
        ["listen", "Reklama: Zlaté prasiatko (Kofola)", "Christmas TV ad + worksheet", 3869],
        ["fun", "Silvester a Nový rok", "New Year's Eve traditions", 7339]
      ],
      dinner: [
        ["Ako sa máš dnes?", "How are you today?"],
        ["Čo si dnes jedla?", "What did you eat today?"],
        ["Aké je dnes počasie?", "What's the weather like today?"],
        ["Čo budeme jesť na Vianoce?", "What will we eat for Christmas?"],
        ["Si unavená?", "Are you tired?"],
        ["Čo si dnes robila v práci?", "What did you do at work today?"],
        ["Kedy príde Mikuláš?", "When does St. Nicholas come?"],
        ["Aký darček chceš na Vianoce?", "What present do you want for Christmas?"]
      ]
    },
    {
      id: "2027-01", title: "My day", icon: "☀️",
      goal: "Tell the story of your weekend for 2 minutes.",
      items: [
        ["learn", "Modálne slovesá (prézent)", "Grammar: môcť, musieť, chcieť, smieť", 4637],
        ["listen", "Diktát: Predstavujeme sa", "Dictation: introducing ourselves", 6194],
        ["learn", "Kuchyňa", "Vocabulary: the kitchen", 6801],
        ["learn", "Časovanie slovies na -ieť (préteritum)", "Grammar: past tense of -ieť verbs", 7760],
        ["listen", "Téma Mám rád (Meki Žbirka)", "Song + worksheet", 7490],
        ["fun", "Lyžovačka", "Skiing in Slovakia", 4432],
        ["learn", "Ovocie", "Vocabulary: fruit", 6807],
        ["listen", "Diktát: Janin denný program", "Dictation: Jana's day", 6176],
        ["learn", "Zelenina", "Vocabulary: vegetables", 6809],
        ["learn", "Časovanie slovies na -núť", "Grammar: verbs in -núť", 6978],
        ["listen", "Diktát: Lenivý Pavol", "Dictation: lazy Pavol", 6178],
        ["fun", "Staviame snehuliaka", "Building a snowman", 4945],
        ["learn", "Jedlo a nápoje", "Vocabulary: food and drinks", 7785],
        ["learn", "Ako zaplatiť v reštaurácii", "Phrases: paying in a restaurant", 2626],
        ["listen", "Téma bývanie", "Song + worksheet", 7489],
        ["learn", "Moja izba", "Vocabulary: my room", 4726],
        ["learn", "Kúpeľňa", "Vocabulary: the bathroom", 6803],
        ["listen", "Diktát: Čo robia títo ľudia?", "Dictation: what are these people doing?", 6169],
        ["learn", "Ako zaplatiť pri pokladni", "Phrases: paying at the checkout", 2616],
        ["fun", "Čo vieš o Slovensku?", "Quiz", 5798]
      ],
      dinner: [
        ["Čo si robila dnes?", "What did you do today?"],
        ["Kedy si dnes vstala?", "When did you get up today?"],
        ["Čo budeš robiť zajtra?", "What will you do tomorrow?"],
        ["Čo musíš urobiť tento týždeň?", "What do you have to do this week?"],
        ["Čo si raňajkovala?", "What did you have for breakfast?"],
        ["Kam pôjdeme cez víkend?", "Where shall we go at the weekend?"],
        ["Môžeš mi pomôcť s večerou?", "Can you help me with dinner?"],
        ["Aké ovocie máš rada?", "What fruit do you like?"]
      ]
    },
    {
      id: "2027-02", title: "People & family", icon: "👪",
      goal: "Talk about your family for 5 minutes without English.",
      items: [
        ["learn", "Akuzatív", "Grammar: the accusative (I see / I have…)", 432],
        ["listen", "Diktát: Moja rodina", "Dictation: my family", 6188],
        ["learn", "Ako vyzerá?", "Vocabulary: describing appearance", 6080],
        ["learn", "Nominatív plurálu osobných maskulín", "Grammar: plural of male people (kamaráti, bratia)", 6980],
        ["listen", "Diktát: Moji kolegovia", "Dictation: my colleagues", 6192],
        ["fun", "Deň svätého Valentína", "Valentine's Day", 5611],
        ["learn", "Ľudské telo 1", "Vocabulary: the body", 4047],
        ["listen", "Diktát: Kto je Olha?", "Dictation: who is Olha?", 6166],
        ["learn", "Aké to je?", "Vocabulary: adjectives", 5660],
        ["learn", "Adjektíva v pluráli (akuzatív)", "Grammar: plural adjectives", 5897],
        ["listen", "Diktát: Záľuby mojich blízkych", "Dictation: my loved ones' hobbies", 6191],
        ["fun", "Domáce zvieratá", "Memory game: pets", 5813],
        ["learn", "Ľudské telo 2", "Vocabulary: the body 2", 4135],
        ["learn", "Plurál zvieracích maskulín", "Grammar: plural of male animals", 428],
        ["listen", "Diktát: Elenka kreslí človeka", "Dictation: Elenka draws a person", 6170],
        ["learn", "Aký je? Aká je?", "Vocabulary: what is he / she like?", 7518],
        ["learn", "Ľudské telo 3", "Vocabulary: the body 3", 4152],
        ["listen", "Diktát: Kde žijú tieto zvieratá?", "Dictation: where do these animals live?", 6177],
        ["fun", "Krajiny a národnosti", "Game: countries and nationalities", 5637]
      ],
      dinner: [
        ["Kto je na tej fotke?", "Who is in that photo?"],
        ["Ako vyzerá tvoja sestra?", "What does your sister look like?"],
        ["Aká je tvoja mama?", "What is your mom like?"],
        ["Koľko súrodencov má tvoj otec?", "How many siblings does your dad have?"],
        ["Čo ťa bolí?", "What hurts?"],
        ["Máš rada zvieratá?", "Do you like animals?"],
        ["Kto je tvoj najlepší kamarát?", "Who is your best friend?"],
        ["Čo robia tvoji kolegovia?", "What do your colleagues do?"]
      ]
    },
    {
      id: "2027-03", title: "Going places", icon: "🚆",
      goal: "Plan a day out with {partner} completely in Slovak.",
      items: [
        ["learn", "Lokál singuláru neživotných maskulín", "Grammar: the locative (v meste, na stole…)", 7763],
        ["listen", "Téma cestovanie", "Song + worksheet", 530],
        ["learn", "Mesto", "Vocabulary: the town", 6797],
        ["learn", "Ako sa opýtať na cestu", "Phrases: asking the way", 2632],
        ["listen", "Diktát: Rozhovor vo výťahu", "Dictation: a chat in the lift", 6195],
        ["fun", "Topenie Moreny", "Spring tradition", 7420],
        ["learn", "Doprava", "Vocabulary: transport", 4732],
        ["learn", "Ako dohodnúť stretnutie", "Phrases: arranging to meet", 2577],
        ["listen", "Diktát: Moje mesto", "Dictation: my town", 6190],
        ["learn", "Nákupné centrum", "Vocabulary: the shopping centre", 6799],
        ["learn", "Ako si kúpiť oblečenie", "Phrases: buying clothes", 2604],
        ["listen", "Téma mestá a miesta", "Song + worksheet", 2409],
        ["fun", "Orientácia na univerzite", "Easy reading (A1–A2)", 6741],
        ["learn", "Príroda", "Vocabulary: nature", 6795],
        ["learn", "Ako kupovať topánky", "Phrases: buying shoes", 2610],
        ["listen", "Diktát: Mestá na Slovensku", "Dictation: towns in Slovakia", 6180],
        ["learn", "Veľa a veľmi", "Grammar: veľa vs veľmi", 8000],
        ["learn", "Ako si kúpiť lístky do kina", "Phrases: buying cinema tickets", 2586],
        ["fun", "Slovenské mestá", "Game: Slovak towns", 5769],
        ["fun", "Žabia migrácia", "Spring in Slovakia", 5978]
      ],
      dinner: [
        ["Kam pôjdeme v sobotu?", "Where shall we go on Saturday?"],
        ["Ako pôjdeme do mesta?", "How shall we get to town?"],
        ["Kde si bola dnes?", "Where were you today?"],
        ["Čo potrebujeme kúpiť?", "What do we need to buy?"],
        ["Chceš ísť do kina?", "Do you want to go to the cinema?"],
        ["Kde je najbližší obchod?", "Where is the nearest shop?"],
        ["O koľkej sa stretneme?", "What time shall we meet?"],
        ["Kam by si chcela ísť na výlet?", "Where would you like to go on a trip?"]
      ]
    },
    {
      id: "2027-04", title: "Health & Easter", icon: "🐣",
      goal: "Get through Easter with the family in Slovak.",
      items: [
        ["learn", "Reflexívne slovesá", "Grammar: reflexive verbs", 5929],
        ["listen", "Diktát: Na trhu", "Dictation: at the market", 6571],
        ["learn", "Návšteva lekára", "Vocabulary: at the doctor's", 4714],
        ["learn", "Modálne slovesá (préteritum)", "Grammar: modal verbs in the past", 4975],
        ["listen", "Reklama: Najkrajšie sviatky v roku (Kaufland)", "Easter TV ad + worksheet", 4281],
        ["fun", "Veľkonočná šibačka a oblievačka", "Easter traditions", 7326],
        ["learn", "V lekárni", "Vocabulary: at the pharmacy", 4720],
        ["listen", "Diktát: Mail od Erasmus študenta", "Dictation: an email", 6569],
        ["learn", "Príklonky", "Grammar: word order of little words", 383],
        ["learn", "U zubára", "Vocabulary: at the dentist", 7522],
        ["listen", "Reklama: Deluxe Veľká noc (Lidl)", "Easter TV ad + worksheet", 4287],
        ["fun", "Poniklec už kvitne", "Spring in Slovakia", 7419],
        ["learn", "Nákup v potravinách", "Glossary: grocery shopping", 854],
        ["listen", "Diktát: Starček a pes", "Dictation: the old man and the dog", 6577],
        ["learn", "V banke", "Glossary: at the bank", 1778],
        ["listen", "Reklama: Veľkonočná súťaž (COOP Jednota)", "Easter TV ad + worksheet", 4252],
        ["fun", "Jarné kvety", "Game: spring flowers", 5811],
        ["fun", "Hospodárske zvieratá", "Game: farm animals", 5815]
      ],
      dinner: [
        ["Ako sa cítiš?", "How do you feel?"],
        ["Bola si u lekára?", "Have you been to the doctor?"],
        ["Čo budeme robiť na Veľkú noc?", "What will we do at Easter?"],
        ["Čo si kúpila v obchode?", "What did you buy in the shop?"],
        ["Musíš zajtra pracovať?", "Do you have to work tomorrow?"],
        ["Mohla si dnes spať dlhšie?", "Could you sleep in today?"],
        ["Ako sa voláš? Odkiaľ si?", "(role-play) What's your name? Where are you from?"],
        ["Čo sa ti stalo?", "What happened to you?"]
      ]
    },
    {
      id: "2027-05", title: "Real conversations", icon: "💬",
      goal: "A 15-minute 'family dinner' role-play with Anna and {partner}.",
      items: [
        ["learn", "Kondicionál (prézent)", "Grammar: would (chcela by som…)", 8001],
        ["listen", "Film Šťastný nový rok 2", "Film soundtrack + worksheet", 7454],
        ["learn", "Ľahké slovesá", "Grammar: easy verbs", 2085],
        ["fun", "Falošní priatelia 1", "False friends", 6413],
        ["listen", "Reklama: Bezstarostná dovolenka (Satur)", "TV ad + worksheet", 7283],
        ["fun", "Hej", "Colloquial Slovak", 6387],
        ["listen", "Diktát: Chcem šoférovať", "Dictation: I want to drive", 6171],
        ["fun", "Falošní priatelia 2", "False friends", 6415],
        ["listen", "Film Všetko alebo nič", "Film soundtrack + worksheet", 7453],
        ["fun", "Deň narcisov", "What's new: Daffodil Day", 2060],
        ["listen", "Téma tanec", "Song + worksheet", 532],
        ["fun", "Výlet do Košíc", "Reading (B1–B2)", 938],
        ["fun", "Falošní priatelia 3", "False friends", 6416],
        ["listen", "Reklama: Naylepší priateľ človeka (NAY)", "TV ad + worksheet", 7296],
        ["fun", "Výlet na Štrbské pleso", "A trip to the High Tatras", 5146],
        ["listen", "Diktát: Máš rád školu?", "Dictation: do you like school?", 6179],
        ["fun", "Letné festivaly", "Summer festivals", 2541],
        ["fun", "Kúpalisko", "At the swimming pool", 2718]
      ],
      dinner: [
        ["Čo by si chcela robiť v lete?", "What would you like to do in summer?"],
        ["Kam by si chcela cestovať?", "Where would you like to travel?"],
        ["Prečo sa učíš po slovensky?", "Why are you learning Slovak?"],
        ["Čo ti na Slovensku chutí najviac?", "What do you like eating most in Slovakia?"],
        ["Čo nové si sa naučila tento týždeň?", "What new things did you learn this week?"],
        ["Čo si myslíš o tom filme?", "What do you think about that film?"],
        ["Keby si mala voľný deň, čo by si robila?", "If you had a free day, what would you do?"],
        ["Rozprávaj mi o svojej rodine.", "Tell me about your family."]
      ]
    }
  ]
};
