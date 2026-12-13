# ⛰️ TatrzańskiSzlak – Wypady w Tatry z Zakopanego (React + Vite)

Aplikacja internetowa stanowiąca migrację i rozwinięcie projektu **TatrzańskiSzlak** (z poprzedniej pracy domowej) do **React + Vite** z automatycznym budowaniem i publikacją na **GitHub Pages** za pomocą **GitHub Actions**.

Przewodnik prezentuje zapisy własnych przejść GPS z Zakopanego, katalog 16 zróżnicowanych szlaków tatrzańskich (od dolin reglowych i tras treningowych z łańcuchami po Orlą Perć i Rysy), interaktywną mapę TPN z wyznaczaniem tras (algorytm Dijkstry), listę ekwipunku, autorską galerię zdjęć, losowy quiz wiedzy o Tatrach, FAQ oraz tablicę relacji ze szlaków.

## 🔗 Linki

- **Opublikowana strona (GitHub Pages):** https://qumilo.github.io/tatrzanski-szlak-react/
- **Repozytorium GitHub:** https://github.com/Qumilo/tatrzanski-szlak-react
- **Poprzednia wersja statyczna (PD1):** https://github.com/Qumilo/tatrzanski-szlak

## 🛠️ Wykorzystane technologie

- **React 19** i **JSX** (komponenty funkcyjne, `props`, `useState`, `useEffect`, `useMemo`, `useRef`, `useCallback`)
- **Vite 6** (środowisko deweloperskie i budowanie produkcyjne z konfiguracją `base`)
- **JavaScript (ES6+)** i `localStorage`
- **HTML5** (semantyczna struktura) i **CSS3** (zmienne CSS, motyw jasny/ciemny, Flexbox, CSS Grid, Media Queries)
- **Leaflet 1.9.4** (interaktywna mapa Tatr z warstwami OpenStreetMap i OpenTopoMap)
- **Node.js i npm**
- **Git, GitHub, GitHub Actions i GitHub Pages** (CI/CD)

## 🧩 Architektura komponentów React (16 komponentów)

Aplikacja została podzielona na modularne komponenty w katalogu `src/components/`, wymieniające dane przez `props`:

1. `TopBar` – górny pasek z bazą wypadową, żywym zegarem oraz odliczaniem do wschodu/zmierzchu słońca (`useState`, `useEffect`).
2. `Header` – przypięty nagłówek zarządzający stanem mobilnego menu hamburger (`useState`).
3. `Navigation` – nawigacja z linkami do sekcji, licznikiem zapisanych szlaków i przełącznikiem motywu (dane przez `props`).
4. `Hero` – sekcja powitalna z tłem górskim i przyciskami nawigacyjnymi (dane przez `props`).
5. `GpsRoutesSection` – karty własnych przejść GPS oraz sekcja o orientacyjnych czasach na tabliczkach TPN z podglądem map w Lightboxie.
6. `TrailCatalog` – katalog 16 szlaków z wyszukiwarką, filtrami kategorii, sortowaniem i podsumowaniem planu wyjazdu.
7. `TrailCard` – pojedyncza karta szlaku z przyciskiem zapisywania do planu wyprawy (dane i akcje przez `props`).
8. `RoutePlanner` – interaktywna mapa Leaflet (graf 33 węzłów TPN, algorytm Dijkstry, wykrywanie odcinków powrotnych, własne punkty kliknięciem na mapie, 5 gotowych tras, kalkulator czasu i punktów GOT).
9. `PackingChecklist` – lista ekwipunku zapisywana w `localStorage` z paskiem postępu i presetami sprzętowymi.
10. `GallerySection` – autorska galeria 16 zdjęć z filtrowaniem według etapów wędrówki.
11. `LightboxModal` – okno pełnoekranowego podglądu zdjęć z obsługą klawiatury (`Escape`, strzałki).
12. `QuizSection` – losowy quiz wybierający 8 z 30 pytań o Tatrach, podświetlający odpowiedzi i obliczający wynik.
13. `FaqSection` – rozwijany akordeon praktycznych pytań przed wyjściem na szlak.
14. `ReportsSection` – formularz relacji ze szlaku z walidacją oraz filtrowaniem tablicy relacji po warunkach pogodowych.
15. `Footer` – stopka z informacjami i linkami do oficjalnych źródeł (TPN, TOPR, Mapa Turystyczna).
16. `ScrollTopButton` – przycisk powrotu na górę strony widoczny po przewinięciu.

## ✨ Funkcjonalności

### Zachowane i przepisane do React (z poprzedniej pracy domowej)
- rozwijane menu mobilne (hamburger) i przełącznik motywu jasnego/ciemnego (`localStorage`),
- zegar na żywo z odliczaniem czasu do wschodu słońca / zmierzchu,
- wyszukiwarka i filtrowanie katalogu 16 szlaków,
- interaktywna mapa Leaflet z kalkulatorem trasy (dystans, przewyższenia, czas, GOT, wykrywanie cofania, własne punkty),
- lista ekwipunku z odznaczaniem, usuwaniem, dopisywaniem i resetem,
- galeria 16 zdjęć i map GPS z powiększaniem w oknie Lightbox,
- losowy quiz 8 z 30 pytań z podsumowaniem wyniku,
- rozwijane sekcje FAQ, formularz relacji z walidacją oraz przycisk powrotu na górę.

### Nowe funkcjonalności dodane w React (`useState`)
- **Planer wyjazdu „Planuję przejść” + sortowanie katalogu szlaków** – możliwość zapisywania wybranych szlaków na kartach (`TrailCard`), podgląd łącznego dystansu, przewyższenia i czasu w podsumowaniu u góry katalogu, filtr zapisanych tras, licznik w nawigacji oraz sortowanie szlaków (po dystansie, podejściach lub czasie).
- **Pasek postępu pakowania i szybkie zestawy sprzętowe** – wizualny pasek procentowy spakowania plecaka oraz jednoklikowe dopisywanie zestawu na łańcuchy/Orlą Perć lub na chłodniejszą pogodę.
- **Filtrowanie zdjęć w galerii według etapu wyprawy** – szybkie przełączanie widoków (Dolina Gąsienicowa, Podejście i grań, Czerwone Wierchy).
- **Ocena i filtrowanie warunków pogodowych w relacjach ze szlaku** – wybór kategorii warunków w formularzu i filtrowanie tablicy relacji.

## 💻 Uruchomienie projektu lokalnie

Wymagania: zainstalowany **Node.js** (wersja 20 lub nowsza) oraz **npm**.

```bash
# 1. Klonowanie repozytorium
git clone https://github.com/Qumilo/tatrzanski-szlak-react.git
cd tatrzanski-szlak-react

# 2. Instalacja zależności
npm install

# 3. Uruchomienie serwera deweloperskiego
npm run dev

# 4. Budowanie wersji produkcyjnej (katalog dist/)
npm run build

# 5. Podgląd zbudowanej wersji produkcyjnej
npm run preview
```

## 🚀 Automatyczne wdrażanie (GitHub Actions → GitHub Pages)

Konfiguracja CI/CD znajduje się w pliku [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
Po każdym `git push` na gałąź `main` automatycznie uruchamiany jest proces:

`git push` → **GitHub Actions** → pobranie kodu (`actions/checkout@v4`) → konfiguracja Node.js (`actions/setup-node@v4`) → instalacja zależności (`npm ci`) → budowanie projektu (`npm run build`) → przesłanie artefaktu `dist/` (`actions/upload-pages-artifact@v3`) → wdrożenie (`actions/deploy-pages@v4`) → **GitHub Pages**.

W pliku `vite.config.js` ustawiono parametr `base: '/tatrzanski-szlak-react/'`, dzięki czemu wszystkie zasoby aplikacji (skrypty, style, ikony mapy Leaflet i zdjęcia z katalogu `public/images/`) działają poprawnie pod adresem GitHub Pages.

## 📂 Struktura katalogów

```text
.github/
  workflows/
    deploy.yml          # Workflow GitHub Actions (build + deploy na GitHub Pages)
public/
  images/               # Autorskie zdjęcia z Tatr i zrzuty map GPS
src/
  components/           # Komponenty React (Header, Navigation, TrailCatalog, RoutePlanner, ...)
  data/                 # Dane szlaków, graf mapy TPN, baza 30 pytań quizu, FAQ, galeria
  styles/
    global.css          # Style CSS3 (zmienne, dark mode, Grid/Flexbox, media queries)
  utils/
    assetUrl.js         # Rozwiązywanie ścieżek zasobów z uwzględnieniem Vite BASE_URL
  App.jsx               # Główny komponent aplikacji i stan współdzielony
  main.jsx              # Punkt wejścia React
index.html              # Szablon HTML5 dla Vite
vite.config.js          # Konfiguracja Vite (wtyczka React + parametr base)
package.json            # Zależności i skrypty npm
README.md               # Dokumentacja projektu
```

## 👤 Autor

**Kamil Kozera**
