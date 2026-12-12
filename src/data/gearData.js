export const DEFAULT_GEAR_ITEMS = [
  { id: 'gear-1', text: 'Buty trekkingowe z dobrą podeszwą', checked: false },
  { id: 'gear-2', text: 'Kurtka przeciwdeszczowa i przeciwwiatrowa', checked: false },
  { id: 'gear-3', text: 'Zapas wody (min. 2 l) oraz prowiant wysokoenergetyczny', checked: false },
  { id: 'gear-4', text: 'Latarka czołówka i zapasowe baterie', checked: false },
  { id: 'gear-5', text: 'Naładowany telefon z aplikacją Ratunek + powerbank', checked: false },
  { id: 'gear-6', text: 'Apteczka osobista (folia NRC, plastry, bandaż)', checked: false },
  { id: 'gear-7', text: 'Ciepła bluza (polar), czapka i rękawiczki (także pod łańcuchy)', checked: false },
  { id: 'gear-8', text: 'Papierowa mapa Tatr lub pobrana mapa offline', checked: false },
];

export const GEAR_PRESETS = [
  {
    id: 'chains',
    label: '+ Zestaw na łańcuchy / Orlą Perć',
    items: [
      'Rękawiczki taktyczne / rowerowe na łańcuchy',
      'Kask wspinaczkowy (ochrona przed kamieniami)',
      'Krem z filtrem UV i okulary przeciwsłoneczne',
    ],
  },
  {
    id: 'autumn',
    label: '+ Zestaw na chłodniejszą pogodę',
    items: [
      'Termos z gorącą herbatą',
      'Kije trekkingowe na zejścia',
      'Dodatkowa para ciepłych skarpet',
    ],
  },
];
