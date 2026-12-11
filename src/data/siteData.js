export const SITE_BASE_LOCATION = 'Zakopane (Kuźnice / Kiry / Palenica)';

export const SUN_SCHEDULE = {
  1: { riseH: 7, riseM: 35, setH: 16, setM: 10 },
  2: { riseH: 6, riseM: 50, setH: 17, setM: 0 },
  3: { riseH: 5, riseM: 55, setH: 17, setM: 50 },
  4: { riseH: 5, riseM: 50, setH: 19, setM: 35 },
  5: { riseH: 5, riseM: 0, setH: 20, setM: 20 },
  6: { riseH: 4, riseM: 35, setH: 20, setM: 50 },
  7: { riseH: 4, riseM: 50, setH: 20, setM: 40 },
  8: { riseH: 5, riseM: 30, setH: 19, setM: 55 },
  9: { riseH: 6, riseM: 15, setH: 18, setM: 50 },
  10: { riseH: 7, riseM: 0, setH: 17, setM: 45 },
  11: { riseH: 6, riseM: 55, setH: 16, setM: 0 },
  12: { riseH: 7, riseM: 35, setH: 15, setM: 45 },
};

export const NAV_LINKS = [
  { href: '#moje-wyprawy', label: 'Moje trasy GPS' },
  { href: '#szlaki', label: 'Szlaki (16)' },
  { href: '#planer', label: 'Mapa i Planer' },
  { href: '#ekwipunek', label: 'Plecak' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#faq', label: 'FAQ' },
  { href: '#relacja', label: 'Relacje' },
];

export const HERO_CONTENT = {
  tag: 'Z własnego doświadczenia na tatrzańskich szlakach',
  title: 'Tatry ze startem w Zakopanem',
  description:
    'Praktyczny przewodnik po szlakach w Tatrach Zachodnich i Wysokich. Zobacz zapisy moich własnych tras z rozgrzewki i całodniowej wyrypy graniowej, sprawdź katalog 16 zróżnicowanych szlaków (od dolin i tras na oswojenie z łańcuchami po Orlą Perć) i zaplanuj przejście na mapie.',
  bgImage: 'images/16.jpg',
  actions: [
    { href: '#moje-wyprawy', label: 'Zobacz moje trasy GPS', variant: 'primary' },
    { href: '#planer', label: 'Zaplanuj trasę na mapie', variant: 'secondary' },
  ],
};

export const FOOTER_DATA = {
  brand: '⛰️ TatrzańskiSzlak',
  description:
    'Przewodnik po tatrzańskich szlakach tworzony na bazie własnych przejść ze startem w Zakopanem. Przed wyjściem w góry zawsze sprawdź aktualny komunikat pogodowy.',
  linksTitle: 'Oficjalne źródła i mapy',
  links: [
    { href: 'https://tpn.pl', label: 'Tatrzański Park Narodowy (TPN)' },
    { href: 'https://topr.pl', label: 'TOPR – Pogotowie Ratunkowe (985)' },
    { href: 'https://mapa-turystyczna.pl/tatry', label: 'Mapa Turystyczna Tatr Online' },
  ],
  copyright: '© 2026 TatrzańskiSzlak – Projekt zaliczeniowy (React + Vite + GitHub Actions).',
};
