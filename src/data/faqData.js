export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question:
      'Dlaczego pierwszego dnia warto zrobić krótszą trasę rozgrzewkową (np. Dolina Białego – Kuźnice)?',
    answer:
      'Po podróży do Zakopanego organizm jest zmęczony, a na szlak wychodzi się zazwyczaj późniejszym rankiem. Pętla rzędu 12 km przez regle (np. Koziniec – Dolina Białego – Kuźnice – Boczań) pozwala rozruszać nogi, sprawdzić obuwie i zachować pełnię sił na całodniową wyrypę graniową kolejnego dnia.',
  },
  {
    id: 'faq-2',
    question:
      'Na jakich szlakach najlepiej poćwiczyć chodzenie z łańcuchami przed Orlą Percią lub Rysami?',
    answer:
      'Na pierwsze oswojenie ze sztucznymi ułatwieniami świetnie sprawdza się Wąwóz Kraków (Smocza Jama) oraz Jaskinia Raptawicka w Dolinie Kościeliskiej. Kolejnym krokiem w wyższych partiach jest Szpiglasowy Wierch od strony Doliny Pięciu Stawów (krótki, bezpieczny odcinek z łańcuchami pod przełęczą) oraz wejście na Skrajny Granat znad Czarnego Stawu Gąsienicowego.',
  },
  {
    id: 'faq-3',
    question:
      'Dlaczego czasy na tabliczkach szlakowych różnią się od naszych własnych pomiarów?',
    answer:
      'Czasy podawane na drogowskazach TPN są czysto orientacyjne. Dla osób o mocnej kondycji idących bez przerw szlak zajmie mniej czasu, natomiast gdy wędrujesz spokojnie, robisz postoje na podziwianie widoków i fotografowanie panoram lub masz w nogach już ponad 20 km trasy, czas przejścia naturalnie się wydłuży.',
  },
  {
    id: 'faq-4',
    question: 'Jak sprawnie dostać się rano do Kuźnic lub Kir z centrum Zakopanego?',
    answer:
      'Spod dworca PKP/PKS oraz z przystanków wzdłuż Alei 3 Maja od wczesnego rana kursują busy oraz miejskie linie autobusowe. Do Kuźnic wjazd prywatnym samochodem jest zamknięty – można tam również dojść pieszo w około 35–40 minut z okolic ronda Jana Pawła II.',
  },
];

export const REPORT_TRAIL_OPTIONS = [
  'Kuźnice – Beskid – Kasprowy – Krzesanica',
  'Orla Perć (Zawrat – Kozi Wierch – Krzyżne)',
  'Szpiglasowy Wierch przez Pięć Stawów',
  'Skrajny Granat / Żleb Kulczyńskiego',
  'Czerwone Wierchy (pełna grań)',
  'Dolina Białego – Kuźnice (rozgrzewka)',
  'Giewont z Kuźnic',
  'Morskie Oko / Rysy',
];

export const CONDITION_OPTIONS = [
  { id: 'dobre', label: '☀️ Bardzo dobre (sucho)', badgeClass: 'badge-easy' },
  { id: 'zmienne', label: '⛅ Zmienne / chmury', badgeClass: 'badge-medium' },
  { id: 'trudne', label: '🌧️ Trudne / ślisko', badgeClass: 'badge-hard' },
];

export const INITIAL_REPORTS = [
  {
    id: 'rep-init-1',
    author: 'Autor strony (Główna trasa)',
    trail: 'Kuźnice – Beskid – Kasprowy – Krzesanica (25,9 km)',
    condition: 'zmienne',
    description:
      'Podejście nad Zielony Staw i na Beskid w niskich chmurach, ale na grani chmury zaczęły się przecierać i odsłoniły panoramę na całą Dolinę Gąsienicową. Zejście z Czerwonych Wierchów w popołudniowym słońcu.',
  },
  {
    id: 'rep-init-2',
    author: 'Autor strony (Rozgrzewka)',
    trail: 'Dolina Białego – Kuźnice – Boczań (12,3 km)',
    condition: 'dobre',
    description:
      'Bardzo dobra trasa aklimatyzacyjna po przyjeździe do Zakopanego. Spokojne 4h 47 min marszu i prawie 750 m podejścia dobrze przygotowało nogi na główną wyrypę.',
  },
];
