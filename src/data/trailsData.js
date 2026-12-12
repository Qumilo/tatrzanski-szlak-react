export const GPS_ROUTES = [
  {
    id: 'gps-rozgrzewka',
    image: 'images/trasa_rozgrzewkowa.jpg',
    alt: 'Zrzut ekranu mapy z trasą rozgrzewkową 12,3 km przez Kuźnice i Dolinę Białego',
    caption:
      'Zapis trasy rozgrzewkowej (12,3 km, 4h 47 min, ↑ 746 m): Koziniec – Kopa nad Białym – Kuźnice – Boczań.',
    badge: { text: 'Etap 1: Rozgrzewka po przyjeździe', variant: 'easy' },
    title: 'Pętla reglowa: Koziniec – Dolina Białego – Kuźnice – Boczań',
    description:
      'Trasa na pierwszy dzień po dotarciu do Zakopanego, pozwalająca rozchodzić nogi przed wyjściem powyżej 2000 m n.p.m. Start z okolic Kozińca (936 m), przejście wąwozem Doliny Białego w rejonie Kopy nad Białym (1035 m), dalej Ścieżką nad Reglami w stronę Kalatówek i Kuźnic oraz powrót przez Boczań (1224 m).',
    metrics: [
      { label: 'Dystans:', value: '12,3 km' },
      { label: 'Czas przejścia:', value: '4h 47 min' },
      { label: 'Podejścia:', value: '↑ 746 m' },
      { label: 'Zejścia:', value: '↓ 749 m' },
    ],
  },
  {
    id: 'gps-wyrypa',
    image: 'images/0.jpg',
    alt: 'Zrzut ekranu mapy z główną trasą 25,9 km z Kuźnic przez Beskid i Krzesanicę',
    caption:
      'Zapis głównej pętli (25,9 km, 11h 39 min, ↑ 2115 m): Potok Bystra – Kuźnice – Hala Gąsienicowa – Beskid – Kasprowy – Krzesanica.',
    badge: { text: 'Etap 2: Główna wyrypa graniowa', variant: 'hard' },
    title: 'Wielka pętla: Potok Bystra – Kuźnice – Hala Gąsienicowa – Beskid – Kasprowy – Krzesanica',
    description:
      'Całodniowa trasa łącząca Tatry Wysokie z Tatrami Zachodnimi. Podejście z Kuźnic na Halę Gąsienicową, wyjście obok Zielonego Stawu Gąsienicowego na grań w rejonie Beskidu (2012 m), a następnie długi trawers główną granią przez Kasprowy Wierch i Kopę Kondracką aż na Krzesanicę (2122 m) i zejście przez Dolinę Kondratową.',
    metrics: [
      { label: 'Dystans:', value: '25,9 km' },
      { label: 'Czas przejścia:', value: '11h 39 min' },
      { label: 'Podejścia:', value: '↑ 2115 m' },
      { label: 'Punkty GOT:', value: '47 pkt' },
    ],
  },
];

export const SIGNPOST_IMAGES = [
  {
    id: 'sign-kopa',
    image: 'images/13.jpg',
    alt: 'Drogowskaz pod Kopą Kondracką z czasami na Kasprowy Wierch 1h 55 min i Kondracką Przełęcz 35 min',
    caption:
      "Drogowskaz pod Kopą Kondracką: Kasprowy Wierch 1h 55', Kondracka Przełęcz 35', Giewont oraz Dolina Małej Łąki.",
    shortCaption: "Drogowskaz pod Kopą Kondracką (Kasprowy 1h 55')",
  },
  {
    id: 'sign-malolaczniak',
    image: 'images/15.jpg',
    alt: 'Drogowskaz na Małołączniaku z czasami na Ciemniak 45 min, Kopę Kondracką 40 min i Gronik 3h 15 min',
    caption:
      "Tabliczki na Czerwonych Wierchach (Małołączniak): Ciemniak przez Krzesanicę 45', Kopa Kondracka 40', Dolina Małej Łąki 3h 15'.",
    shortCaption: "Tabliczki na Małołączniaku (Ciemniak 45', Gronik 3h 15')",
  },
];

export const TRAILS = [
  {
    id: 1,
    categories: ['latwy', 'moje'],
    image: 'images/1.jpg',
    alt: 'Zielona kosodrzewina i piętro reglowe pod niskimi chmurami w Tatrach',
    badges: [
      { text: 'Łatwy / Rozgrzewka', variant: 'easy' },
      { text: 'Moja trasa', variant: 'mine' },
    ],
    title: 'Pętla rozgrzewkowa: Dolina Białego, Kopa nad Białym i Kuźnice',
    start: 'Zakopane (Koziniec / ul. Strążyska)',
    description:
      'Sprawdzona pętla aklimatyzacyjna po przyjeździe w Tatry. Prowadzi wzdłuż potoku w Dolinie Białego, dalej Ścieżką nad Reglami do Kuźnic i wraca przez Boczań. Pozwala dobrze rozruszać mięśnie przed wyjściem w wyższe partie.',
    durationText: '4h 47 min',
    durationMinutes: 287,
    distanceKm: 12.3,
    elevationM: 746,
  },
  {
    id: 2,
    categories: ['trudny', 'moje'],
    image: 'images/11.jpg',
    alt: 'Widok z grani na stawy w Dolinie Gąsienicowej i jesienne zbocza',
    badges: [
      { text: 'Trudny (kondycyjnie)', variant: 'hard' },
      { text: 'Moja trasa', variant: 'mine' },
    ],
    title: 'Wielka Pętla: Kuźnice – Zielony Staw – Beskid – Krzesanica',
    start: 'Potok Bystra / Kuźnice (Zakopane)',
    description:
      'Główna wyrypa łącząca Halę Gąsienicową i Zielony Staw z wejściem na Beskid (2012 m), a następnie długim przelotem graniowym przez Kasprowy Wierch i Kopę Kondracką na Krzesanicę (2122 m) i zejściem do Kuźnic.',
    durationText: '11h 39 min',
    durationMinutes: 699,
    distanceKm: 25.9,
    elevationM: 2115,
  },
  {
    id: 3,
    categories: ['trudny', 'lancuchy'],
    image: 'images/8.jpg',
    alt: 'Surowa skalista grań Tatr Wysokich w chmurach',
    badges: [
      { text: 'Ekstremalny', variant: 'hard' },
      { text: '⛓️ Łańcuchy i drabinka', variant: 'chains' },
    ],
    title: 'Orla Perć: Zawrat – Kozi Wierch (2291 m) – Krzyżne',
    start: 'Kuźnice (przez Murowaniec i Zawrat)',
    description:
      'Najsłynniejszy i najtrudniejszy szlak w polskich Tatrach. Prowadzi ostrą granią przez Mały Kozi Wierch, słynną stalową drabinkę nad Kozią Przełęczą, Kozi Wierch i Granaty aż na Krzyżne. Odcinek Zawrat – Kozi Wierch jest jednokierunkowy. Wymaga pełnej odporności na ekspozycję i obycia z łańcuchami oraz klamrami.',
    durationText: '10h 30 min',
    durationMinutes: 630,
    distanceKm: 19.5,
    elevationM: 1650,
  },
  {
    id: 4,
    categories: ['sredni', 'lancuchy'],
    image: 'images/9.jpg',
    alt: 'Widok ze szlaku pod przełęczą na wysokogórskie stawy w dole',
    badges: [
      { text: 'Średni (Na przyzwyczajenie)', variant: 'medium' },
      { text: '⛓️ Krótkie łańcuchy', variant: 'chains' },
    ],
    title: 'Szpiglasowy Wierch (2172 m) z Pięciu Stawów do Morskiego Oka',
    start: 'Palenica Białczańska',
    description:
      'Najlepsza trasa wysokogórska na bezpieczne oswojenie się z łańcuchami. Podejście z Doliny Pięciu Stawów na Szpiglasową Przełęcz zawiera krótki, przystępny odcinek z łańcuchami, a zejście do Morskiego Oka prowadzi szerokim, kamiennym chodnikiem (tzw. Ceprostradą).',
    durationText: '7h 45 min',
    durationMinutes: 465,
    distanceKm: 21.0,
    elevationM: 1190,
  },
  {
    id: 5,
    categories: ['sredni', 'lancuchy'],
    image: 'images/3.jpg',
    alt: 'Skalne bloki i głazy na podejściu górskim',
    badges: [
      { text: 'Średni (Trening chwytu)', variant: 'medium' },
      { text: '⛓️ Drabinka i łańcuch', variant: 'chains' },
    ],
    title: 'Wąwóz Kraków (Smocza Jama) i Jaskinia Raptawicka',
    start: 'Kiry (Dolina Kościeliska)',
    description:
      'Idealny szlak treningowy przed wyjściem na trudniejsze granie. W Wąwozie Kraków pokonujesz metalową drabinkę i ubezpieczony łańcuchem stromy korytarz jaskini Smocza Jama (przyda się czołówka), a przy podejściu do Jaskini Raptawickiej ćwiczysz pracę rąk na łańcuchu i skale.',
    durationText: '4h 30 min',
    durationMinutes: 270,
    distanceKm: 12.5,
    elevationM: 420,
  },
  {
    id: 6,
    categories: ['trudny', 'lancuchy'],
    image: 'images/6.jpg',
    alt: 'Stroma skalna ścieżka prowadząca rynną na grań',
    badges: [
      { text: 'Średnio-trudny', variant: 'hard' },
      { text: '⛓️ Wstęp do Orlej Perci', variant: 'chains' },
    ],
    title: 'Skrajny Granat (2225 m) i Żleb Kulczyńskiego',
    start: 'Kuźnice (przez Czarny Staw Gąsienicowy)',
    description:
      'Świetny wariant na pierwsze zapoznanie z Orlą Percią bez konieczności pokonywania całego wielogodzinnego trawersu. Wejście żółtym szlakiem na Skrajny Granat i zejście czarnym szlakiem przez ubezpieczony łańcuchami i klamrami Żleb Kulczyńskiego z powrotem nad Czarny Staw.',
    durationText: '7h 15 min',
    durationMinutes: 435,
    distanceKm: 16.0,
    elevationM: 1260,
  },
  {
    id: 7,
    categories: ['sredni'],
    image: 'images/16.jpg',
    alt: 'Rozległa panorama z grani Czerwonych Wierchów pokrytej rudą trawą',
    badges: [{ text: 'Średni', variant: 'medium' }],
    title: 'Czerwone Wierchy – pełna grań czterech dwutysięczników',
    start: 'Kiry (Dolina Kościeliska) lub Dolina Małej Łąki',
    description:
      'Klasyczny szlak graniowy przez cztery szczyty: Ciemniak (2096 m), Krzesanicę (2122 m), Małołączniak (2096 m) i Kopę Kondracką (2005 m). Jesienią porasta je rudy sit skucina, a z grani roztacza się szeroka panorama na Tatry Zachodnie i Wysokie.',
    durationText: '7h 15 min',
    durationMinutes: 435,
    distanceKm: 16.5,
    elevationM: 1250,
  },
  {
    id: 8,
    categories: ['sredni'],
    image: 'images/2.jpg',
    alt: 'Krystalicznie czysta woda Zielonego Stawu Gąsienicowego i granitowe głazy',
    badges: [{ text: 'Średni', variant: 'medium' }],
    title: 'Zielony Staw Gąsienicowy i przełęcz Karb',
    start: 'Kuźnice (przez Jaworzynkę lub Boczań)',
    description:
      'Szlak prowadzący przez Halę Gąsienicową w zachodnią, spokojniejszą część doliny obok Kurtkowca i Długiego Stawu nad Zielony Staw Gąsienicowy, skąd zakosami wyprowadza na widokową przełęcz Karb (1853 m).',
    durationText: '5h 15 min',
    durationMinutes: 315,
    distanceKm: 14.0,
    elevationM: 850,
  },
  {
    id: 9,
    categories: ['latwy'],
    image: 'images/17.jpg',
    alt: 'Widok na skaliste ściany Giewontu i reglowe turnie w popołudniowym słońcu',
    badges: [{ text: 'Łatwy', variant: 'easy' }],
    title: 'Sarnia Skała (1377 m) przez Dolinę Strążyską',
    start: 'Zakopane – wylot Doliny Strążyskiej',
    description:
      'Bardzo widokowa trasa dostępna pieszo z Zakopanego. Po drodze warto zobaczyć wodospad Siklawica, a z wierzchołka Sarniej Skały podziwiać północną ścianę Giewontu oraz panoramę miasta w dole.',
    durationText: '3h 00 min',
    durationMinutes: 180,
    distanceKm: 7.5,
    elevationM: 480,
  },
  {
    id: 10,
    categories: ['latwy'],
    image:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
    alt: 'Szczyty Tatr Zachodnich widoczne z doliny',
    badges: [{ text: 'Łatwy', variant: 'easy' }],
    title: 'Dolina Kościeliska i Schronisko na Hali Ornak',
    start: 'Kiry (bus spod dworca w Zakopanem)',
    description:
      'Spokojny spacer dnem jednej z najładniejszych dolin Tatr Zachodnich wzdłuż Kościeliskiego Potoku aż do schroniska na Hali Ornak i pobliskiego Smreczyńskiego Stawu.',
    durationText: '3h 30 min',
    durationMinutes: 210,
    distanceKm: 11.0,
    elevationM: 220,
  },
  {
    id: 11,
    categories: ['latwy'],
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    alt: 'Rozległa zielona polana górska z widokiem na Tatry',
    badges: [{ text: 'Łatwy', variant: 'easy' }],
    title: 'Rusinowa Polana i Gęsia Szyja (1489 m)',
    start: 'Wierch Poroniec lub Zazadnia',
    description:
      'Łagodne podejście na szeroką polanę z widokiem na Tatry Bielskie i Wysokie. Z Rusinowej Polany drewniane stopnie prowadzą na skalisty wierzchołek Gęsiej Szyi (1489 m n.p.m.).',
    durationText: '3h 15 min',
    durationMinutes: 195,
    distanceKm: 8.5,
    elevationM: 440,
  },
  {
    id: 12,
    categories: ['sredni'],
    image: 'images/12.jpg',
    alt: 'Widok z okolic Kasprowego Wierchu na grań Tatr Zachodnich i dolinę',
    badges: [{ text: 'Średni', variant: 'medium' }],
    title: 'Kasprowy Wierch (1987 m) przez Myślenickie Turnie',
    start: 'Kuźnice (Zakopane)',
    description:
      'Wejście zielonym szlakiem przez Myślenickie Turnie na grań główną Tatr. Świetny punkt startowy do dalszej wędrówki w stronę Beskidu lub Kopy Kondrackiej.',
    durationText: '5h 30 min',
    durationMinutes: 330,
    distanceKm: 14.2,
    elevationM: 1020,
  },
  {
    id: 13,
    categories: ['sredni'],
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    alt: 'Wysokogórski staw otoczony granitowymi szczytami',
    badges: [{ text: 'Średni', variant: 'medium' }],
    title: 'Dolina Pięciu Stawów Polskich przez Siklawę',
    start: 'Palenica Białczańska',
    description:
      'Trasa Doliną Roztoki obok największego tatrzańskiego wodospadu Siklawa do schroniska położonego na wysokości 1671 m n.p.m. w otoczeniu wysokogórskich jezior polodowcowych.',
    durationText: '5h 40 min',
    durationMinutes: 340,
    distanceKm: 16.2,
    elevationM: 710,
  },
  {
    id: 14,
    categories: ['trudny', 'lancuchy'],
    image:
      'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80',
    alt: 'Skalista grań szczytowa na tle błękitnego nieba',
    badges: [
      { text: 'Trudny', variant: 'hard' },
      { text: '⛓️ Łańcuchy', variant: 'chains' },
    ],
    title: 'Giewont (1894 m) przez Halę Kondratową',
    start: 'Kuźnice (Zakopane)',
    description:
      'Klasyczne wejście z Kuźnic przez Kalatówki i Kondracką Przełęcz. Kopuła szczytowa jest jednokierunkowa i ubezpieczona łańcuchami – warto wyruszyć rano, aby uniknąć zatorów pod szczytem.',
    durationText: '5h 45 min',
    durationMinutes: 345,
    distanceKm: 12.5,
    elevationM: 930,
  },
  {
    id: 15,
    categories: ['trudny'],
    image: 'images/4.jpg',
    alt: 'Kamienny szlak przez głazy z widokiem na staw w dole',
    badges: [{ text: 'Trudny (ekspozycja)', variant: 'hard' }],
    title: 'Kościelec (2155 m) przez przełęcz Karb',
    start: 'Kuźnice (Zakopane)',
    description:
      'Wymagający szczyt wznoszący się ponad stawami Doliny Gąsienicowej. Szlak powyżej przełęczy Karb nie posiada łańcuchów, ale prowadzi po stromych płytach granitowych i progach skalnych.',
    durationText: '6h 45 min',
    durationMinutes: 405,
    distanceKm: 15.0,
    elevationM: 1180,
  },
  {
    id: 16,
    categories: ['trudny', 'lancuchy'],
    image:
      'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?auto=format&fit=crop&w=800&q=80',
    alt: 'Surowe granitowe szczyty Tatr Wysokich w pełnym słońcu',
    badges: [
      { text: 'Trudny', variant: 'hard' },
      { text: '⛓️ Długi ciąg łańcuchów', variant: 'chains' },
    ],
    title: 'Rysy (2499 m) – najwyższy szczyt Polski',
    start: 'Palenica Białczańska',
    description:
      'Wyprawa znad Morskiego Oka i Czarnego Stawu pod Rysami. Długie i strome podejście ubezpieczone wielusetmetrowym ciągiem łańcuchów wyprowadza na najwyższy punkt Polski.',
    durationText: '10h 30 min',
    durationMinutes: 630,
    distanceKm: 25.0,
    elevationM: 1580,
  },
];
