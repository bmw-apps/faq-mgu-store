"use strict";

const APPS = [
  {
    id: "ridetube",
    title: "RideTube",
    tagline: "YouTube natywnie w iDrive 7 (z opcjonalnym wideo podczas jazdy)",
    categories: ["media-cam"],
    isDefault: false,
    badges: [
      { label: "YouTube w aucie", cls: "community" },
      { label: "Polski język", cls: "default" },
      { label: "Wymaga internetu w aucie", cls: "req" }
    ],
    icon: "assets/icons/ridetube.png",
    media: [
      {
        label: "Animacja w G05",
        type: "gif",
        src: "assets/media/ridetube-g05.gif",
        caption: "RideTube uruchomione na ekranie iDrive 7 w BMW X5 (G05)"
      }
    ],
    desc: "Nieoficjalny, natywny klient YouTube uruchamiany bezpośrednio na jednostce głównej iDrive 7 (MGU) przez połączenie sieciowe auta (mgu-uplink z Wi-Fi, hotspotu telefonu lub modemu LTE). Obsługuje język polski.",
    features: [
      "YouTube podczas jazdy: domyślnie w trakcie jazdy włącza bezpieczny widok podcastu (gra sam dźwięk przez system audio BMW), natomiast w ustawieniach dostępna jest opcja „Video while driving” umożliwiająca odblokowanie obrazu wideo także podczas jazdy (dla pasażera, po potwierdzeniu ostrzeżenia).",
      "Twoje kanały i logowanie: Strona główna, Subskrypcje, Do obejrzenia, Historia i Playlisty po szybkim zalogowaniu kodem TV z telefonu (aplikacja nie zna hasła).",
      "Wygoda i oszczędność danych: wbudowany SponsorBlock (pomija reklamy i intra), rozdziały, sterowanie z kierownicy, pobieranie filmów offline do pamięci jednostki oraz buforowanie ok. 2 min w przód w RAM."
    ],
    note: "Dodaj źródło JustAnotherPU/ridetube (kanał Releases) w MGU Store. Automatycznie doinstaluje demona jap-ridetube-d oraz środowisko jap-node22.",
    repoName: "JustAnotherPU/ridetube",
    repoUrl: "https://github.com/JustAnotherPU/ridetube",
    keywords: "youtube yt wideo film podczas jazdy vim video in motion podcast sponsorblock ridetube"
  },
  {
    id: "cockpit_plus",
    title: "Cockpit+ PL",
    tagline: "Mapy na zegarach FullView, ostrzeżenia Yanosik i rozbudowane widżety BC",
    categories: ["cluster"],
    isDefault: false,
    badges: [
      { label: "Polski pakiet", cls: "default" },
      { label: "Mapy CarPlay / AA", cls: "community" },
      { label: "Ostrzeżenia Yanosik", cls: "community" }
    ],
    icon: "assets/icons/cockpit_plus.png",
    media: [
      {
        label: "Tryb FullView 1632×720",
        type: "img",
        tall: true,
        src: "assets/media/cockpit_fullview.png",
        caption: "Cockpit+ w trybie FullView: mapa z CarPlay na całych zegarach, karta manewru i dane komputera BC po prawej"
      },
      {
        label: "Comfort Wings",
        type: "img",
        tall: true,
        src: "assets/media/cockpit_wings.png",
        caption: "Cockpit+ w trybie Comfort Wings z mapą pomiędzy tarczami oraz kartą spalania"
      }
    ],
    desc: "Polskie rozszerzenie cyfrowych zegarów KOMBI4 i wyświetlacza HUD oparte na silniku Maps on Cluster. Zamienia środek licznika w pełnoekranową nawigację z Apple CarPlay lub Android Auto wraz z polskimi funkcjami dodatkowymi.",
    features: [
      "Cztery układy mapy na zegarach: FullView 1632×720 z płynnym wygaszaniem krawędzi, Comfort Wings (także dla zegarów 260 km/h), Center Small Map oraz tryb fabryczny z kartą BC.",
      "Ostrzeżenia Yanosik (dla iPhone): odczyt alertów Yanosika z ekranu CarPlay (fotoradary, odcinkowe pomiary, kontrole) wyświetlany jako pasek pod kartą manewru z ciągłym odliczaniem dystansu co 100 m / 50 m (w autach LHD; wyklucza się z kartami manewru Waze ze względu na CPU).",
      "Cyfrowy prędkościomierz GPU (krój sportowy lub fabryczny, 4 rozmiary), rozbudowany prawy widżet BC (okładki multimediów, podróż, ciśnienia i temp. opon TPMS, koniec ładowania PHEV) oraz Studio Położenia X/Y i dane na HUD."
    ],
    note: "Dodaj źródło bmw-apps/cockpit-plus-pl (kanał Releases) w MGU Store. Automatycznie instaluje cluster-render, waze-on-cluster, robertn_waze_cluster i cockpit-fullview.",
    repoName: "bmw-apps/cockpit-plus-pl",
    repoUrl: "https://github.com/bmw-apps/cockpit-plus-pl",
    keywords: "cockpit plus mapy na zegarach waze google maps apple maps carplay android auto yanosik fullview kombi4 hud"
  },
  {
    id: "live_adjustments",
    title: "Engine Config",
    tagline: "Otwarcie prawej klapy wydechu na stałe, xDrive OFF oraz mapy BM3 / MHD",
    categories: ["default", "engine"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "Klapa wydechu", cls: "community" },
      { label: "xDrive OFF (RWD)", cls: "exp" }
    ],
    icon: "assets/icons/live_adjustments.png",
    media: [
      {
        label: "Klapa wydechu",
        type: "img",
        src: "assets/media/live_adjustments.png",
        caption: "Engine Config: wizualizacja prawego tłumika z ruchomą przepustnicą oraz trybami OPEN / CLOSE / OEM / Drive mode"
      }
    ],
    desc: "Sterowanie wybranymi funkcjami układu napędowego i wydechu z poziomu ekranu iDrive 7 przez fabryczną diagnostykę UDS — bez dokładania zewnętrznych sterowników i kabli.",
    features: [
      "Otwarcie prawej klapy wydechu na stałe: tryby OPEN (otwarta na stałe), CLOSE (zamknięta, z automatycznym otwarciem powyżej zadanych obrotów, np. 4000 obr./min), OEM lub automatycznie wg trybu jazdy (Sport → otwarta, Eco Pro → zamknięta). Podtrzymywane przeciw 20-sekundowemu limitowi DME (B48/B58/S58 i V8) lub obsługiwane z kierownicy (przytrzymanie Cancel przez 4 s). Wymaga uzbrojenia w ustawieniach.",
      "xDrive OFF (eksperymentalne): odłączenie przedniej osi (napęd wyłącznie na tył RWD) do następnego cyklu zapłonu za pomocą fabrycznej funkcji sterownika DSC (LMV_FUNKTION / VIP), z podglądem momentu na przedniej osi z modułu LMV. Aktywowane dwuklikiem na postoju lub z przycisku Cancel.",
      "Obsługa aut po tuningu BM3 i MHD: po wybraniu tunera w opcjach pojawia się przełączanie map 1–4, regulacja burbles, włączanie/wyłączanie Active Sound (ASD) oraz Max Cooling (z opcjonalnym kodem PIN)."
    ],
    note: "Ze względów bezpieczeństwa zarówno klapa wydechu (Disarmed), jak i xDrive OFF oraz mapy tunerów są domyślnie wyłączone w ustawieniach aplikacji.",
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/live_adjustments",
    keywords: "klapa wydechu prawa klapa otwarcie na stale xdrive off rwd tylny naped dsc bm3 mhd burbles asd max cooling"
  },
  {
    id: "dpf_monitor",
    title: "DPF / OPF Monitor",
    tagline: "Stan filtra DPF (Diesel) i GPF/OPF (Benzyna), wypalanie 3D i alerty KOMBI",
    categories: ["filters-ev", "engine"],
    isDefault: false,
    badges: [
      { label: "DPF Diesel + GPF Benzyna", cls: "community" },
      { label: "Widoki 3D + KOMBI", cls: "community" },
      { label: "Widżet na ekran główny", cls: "default" }
    ],
    icon: "assets/icons/dpf_monitor.png",
    media: [
      {
        label: "Diesel DPF (3D)",
        type: "gif",
        src: "assets/media/dpf_overview.gif",
        caption: "DPF/OPF Monitor: aktywna regeneracja filtra DPF z animacją 3D, sadzą i temperaturami spalin"
      },
      {
        label: "Benzyna GPF / OPF",
        type: "gif",
        src: "assets/media/opf_overview.gif",
        caption: "Podgląd filtra cząstek stałych GPF/OPF dla jednostek benzynowych"
      }
    ],
    desc: "Wyspecjalizowana aplikacja do pełnego monitorowania filtra cząstek stałych DPF w silnikach Diesla (np. B37, B47, B57) oraz GPF/OPF w nowoczesnych silnikach benzynowych z grupy B/S/N.",
    features: [
      "Stan DPF i GPF na żywo: zmierzona i obliczona masa sadzy, popiół olejowy, temperatury spalin przed i za filtrem, różnica ciśnień oraz przebyty dystans od ostatniej regeneracji.",
      "Interaktywne animacje 3D i powiadomienia: przekroje filtra DPF/OPF, świec żarowych, chłodnicy EGR, zapłonu i Double VANOS, historia wypalań, widżety na ekran główny iDrive oraz komunikaty dźwiękowe i graficzne na zegarach (przez cluster-render).",
      "Dla Diesli dostępne jest także eksperymentalne żądanie regeneracji podczas jazdy (z podwójnym potwierdzeniem i blokadami bezpieczeństwa temperatury) oraz pełny podgląd odpowiedzi UDS i wykresy 5-minutowe."
    ],
    note: "Dodaj źródło sas46/idrive7_dpf_app w MGU Store. Wybrane odczyty sadzy/popiołu DPF i GPF znajdują się również wbudowane w domyślnych aplikacjach Service i Live Data.",
    repoName: "sas46/idrive7_dpf_app",
    repoUrl: "https://github.com/sas46/idrive7_dpf_app",
    keywords: "dpf gpf opf filtr czastek stalych sadza popiol wypalanie regeneracja diesel benzyna egr swiece"
  },
  {
    id: "edrive",
    title: "eDrive",
    tagline: "Stan baterii hybrydy PHEV, EV, miękkiej hybrydy 48V oraz akumulatora 12V",
    categories: ["default", "filters-ev"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "Hybryda PHEV / 48V / EV", cls: "community" },
      { label: "Widżet na ekran główny", cls: "default" }
    ],
    icon: "assets/icons/edrive.png",
    media: [
      {
        label: "Zasięg i ładowanie",
        type: "img",
        src: "assets/media/edrive.png",
        caption: "eDrive: realny zasięg elektryczny, poziom baterii HV, ostatnie ładowanie i zużycie z bieżącej trasy"
      },
      {
        label: "Kondycja ogniw SOH",
        type: "img",
        src: "assets/media/edrive2_battery.png",
        caption: "Podgląd napięć i temperatur poszczególnych ogniw oraz kondycji SOH baterii wysokiego napięcia"
      }
    ],
    desc: "Kompleksowe centrum zarządzania energią dla hybryd plug-in (330e, 530e, X5 45e), aut w pełni elektrycznych (iX3), układów mild hybrid 48V oraz klasycznych aut spalinowych (diagnostyka akumulatora 12V).",
    features: [
      "Stan baterii hybrydy i EV: faktyczna pojemność i kondycja baterii (SOH w % i kWh), temperatura ogniw oraz napięcie każdego ogniwa na wykresie słupkowym z wykrywaniem rozbieżności.",
      "Realny zasięg i bilans mocy: zasięg obliczany z ostatnich ~60 km wg prędkości i rzeczywistego poboru klimatyzacji/ogrzewania, moc ładowania i rekuperacji na żywo oraz dziennik ładowań z kosztami prądu.",
      "Dla 48V mild hybrid: stan baterii 48V i konwertera DC/DC; dla aut bez wysokiego napięcia: szczegółowy monitoring akumulatora 12V z DME (stan naładowania, pozostałe Ah, ładowanie/rekuperacja i historia z ostatniej godziny)."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/edrive",
    keywords: "edrive bateria hybryda phev 330e 530e 45e ix3 ev 48v mild hybrid 12v soh ogniwa zasieg ladowanie"
  },
  {
    id: "draggy",
    title: "Drag Timer",
    tagline: "Pomiary przyspieszenia 0–100, 100–200 km/h i 1/4 mili z oceną nachylenia",
    categories: ["default", "performance"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "0–100 / 100–200 km/h", cls: "community" },
      { label: "60 FPS GPU", cls: "default" }
    ],
    icon: "assets/icons/draggy.png",
    media: [
      {
        label: "Pomiar na żywo",
        type: "gif",
        src: "assets/media/draggy.gif",
        caption: "Drag Timer: wykres prędkości w czasie rzeczywistym, międzyczasy 0–100 / 100–200 i zapis rekordów"
      }
    ],
    desc: "Precyzyjny miernik osiągów w stylu Dragy wbudowany w iDrive 7. Rozpoczyna pomiar automatycznie po ruszeniu lub z rolki i zapisuje historię oraz rekordy na dysku jednostki.",
    features: [
      "Pomiary ze startu zatrzymanego: 0–50, 0–100, 100–200 i 0–200 km/h (lub w mph: 0–60, 60–130), dystanse 1/8 mili, 1/4 mili oraz 1000 m wraz z prędkością końcową.",
      "Pomiary z rolki (rolling): automatyczne łapanie czasów 100–200 km/h oraz 200–250 km/h z dowolnego przyspieszenia bez zatrzymywania auta + własne okno prędkości.",
      "Weryfikacja wiarygodności: pomiar nachylenia drogi pod każdym wynikiem (werdykt VALID / INVALID dla zjazdów z górki), odczyt gęstości powietrza i ciśnienia z DME (korekta SAE J1349) oraz wykres prędkości i liczby zmian biegów."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/draggy",
    keywords: "drag timer draggy pomiary 0-100 100-200 0-200 cwiartka 1/4 mili przyspieszenie czasy"
  },
  {
    id: "cluster_themes",
    title: "Cluster Themes",
    tagline: "Motywy zegarów: GT3, M8, M view (M3/M4/M5), Sport, Drag, Rally, Retro",
    categories: ["cluster"],
    isDefault: false,
    badges: [
      { label: "14 motywów zegarów", cls: "community" },
      { label: "Obsługa mapy wewnątrz", cls: "default" },
      { label: "Wymaga cluster-render", cls: "req" }
    ],
    icon: "assets/icons/cluster_themes.png",
    media: [
      {
        label: "Motyw GT3 na żywo",
        type: "gif",
        src: "assets/media/cluster-gt3.gif",
        caption: "Cluster Themes (motyw GT3): 18 świateł zmiany biegu, pasek obrotów, temperatury i wskaźnik doładowania"
      }
    ],
    desc: "Zupełnie nowe projekty cyfrowego zestawu wskaźników rysowane bezpośrednio na zegarach KOMBI zamiast fabrycznego układu BMW, z możliwością automatycznej zmiany motywu pod tryb jazdy.",
    features: [
      "14 dopracowanych motywów: GT3 (wyścigowy ze światłami zmiany biegu), M (wzorowany na M8), M view (M3/M4/M5), Sport, Vector (z panelem muzyki), Track (z oponami TPMS), Drag (ze stoperem 0–100), Rally (z G-meterem), Retro 80s, Minimal, Cruise, Dyno oraz Ribbon.",
      "Integracja z mapą Waze / CarPlay: w motywach GT3, Sport, M, M view i Vector mapa nawigacji z Maps on Cluster / Cockpit+ wyświetla się estetycznie pomiędzy tarczami nowego motywu.",
      "Automatyczne profile pod SPORT / COMFORT / ECO PRO (np. fabryczne zegary w Comfort i GT3/M w Sport), dowolny dobór czujników na kafelkach oraz tryb nocnego przyciemnienia."
    ],
    note: "Dodaj źródło bimmer-lab/apps w MGU Store. Wymaga narzędzia cluster-render (ze źródła robertnisipeanu/idrive-apps).",
    repoName: "bimmer-lab/apps",
    repoUrl: "https://github.com/bimmer-lab/apps/tree/main/apps/cluster_themes",
    keywords: "motywy zegarow cluster themes licznik tarcze gt3 m8 m3 m4 m5 retro sport rally zmiana wygladu"
  },
  {
    id: "driverecorder",
    title: "Drive Recorder",
    tagline: "Rejestrator jazdy z fabrycznych kamer 360° (lub przód+tył) z zapisem na USB",
    categories: ["media-cam"],
    isDefault: false,
    badges: [
      { label: "Kamery 360° / przód+tył", cls: "community" },
      { label: "Bez aktywacji BMW OTA", cls: "default" },
      { label: "Eksport MP4 na USB", cls: "community" }
    ],
    icon: "assets/icons/driverecorder.png",
    media: [
      {
        label: "Ekran nagrywania ID7",
        type: "img",
        src: "assets/media/driverecorder_record_id7.png",
        caption: "Drive Recorder w wersji iDrive 7: jednoczesny bufor 4 kamer 360° i zapis klipów z buforem 4 GB"
      }
    ],
    desc: "Niezależny rejestrator jazdy korzystający z fabrycznych kamer Surround View 360° lub przód+tył. Własny odbiornik strumienia wideo działa również wtedy, gdy samochód nie ma wykupionej usługi BMW Drive Recorder.",
    features: [
      "Ciągła pętla w pamięci RAM i zapis na żądanie: wciśnięcie Save clip zapisuje ostatnie 20 s przed zdarzeniem oraz 10 s po nim (długość regulowana w ustawieniach).",
      "Obsługa wszystkich 4 kamer 360° naraz lub układu przód + tył — z podglądem klipów na ekranie iDrive na postoju, blokowaniem ważnych nagrań przed nadpisaniem (pula 4 GB) oraz obsługą pokrętła iDrive.",
      "Kopiowanie na pendrive USB: eksport całego nagrania lub pojedynczej kamery w formacie MP4 z naniesioną datą, godziną i aktualną prędkością pojazdu."
    ],
    note: "Dodaj źródło IterioDev/car-apps (kanał Tags) w MGU Store. Wymaga kamer 360° (lub przód+tył) i sterownika wspierającego tryb Drive Recorder (starsze kamery ICAM2 V1 HWEL 0000207D nie obsługują tego trybu).",
    repoName: "IterioDev/car-apps",
    repoUrl: "https://github.com/IterioDev/car-apps/tree/main/apps/oap-driverecorder-next",
    keywords: "drive recorder kamery 360 wideorejestrator rejestrator jazdy nagrywanie surround view usb mp4"
  },
  {
    id: "car_vitals",
    title: "M Vitals",
    tagline: "Sportowe wskaźniki silnika, ciśnień paliwa, zapłonu, opon i napędu xDrive",
    categories: ["default", "engine", "performance"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "60 FPS GPU", cls: "default" }
    ],
    icon: "assets/icons/car_vitals.png",
    media: [
      {
        label: "Strona Silnik",
        type: "gif",
        src: "assets/media/m_vitals.gif",
        caption: "M Vitals: obrotomierz, doładowanie boost, moc, moment obrotowy i bieg w 60 FPS"
      },
      {
        label: "Podwozie & Opony",
        type: "gif",
        src: "assets/media/m_vitals_chassis.gif",
        caption: "M Vitals Podwozie: przeciążenia G, ciśnienie i temperatura każdej opony oraz rozdział napędu xDrive"
      }
    ],
    desc: "Rozbudowany kokpit sportowy do bieżącej kontroli kondycji silnika, układu dolotowego, paliwowego, termiki oraz podwozia — z zapamiętywaniem wartości szczytowych.",
    features: [
      "Ekran Silnik i Termika: obroty, ciśnienie doładowania (ze sportowych wskaźników lub bezpośrednio z DME po OBD/UDS; na V8 osobny odczyt banku 1 i 2), moc (KM/PS/kW), moment (Nm), temperatura oleju, płynu chłodniczego oraz skrzyni biegów.",
      "Ekran Paliwo i Zapłon: temperatura powietrza w dolocie (IAT), ciśnienie wysokie (HPFP) i niskie (LPFP), kąt wyprzedzenia zapłonu, zadany vs aktualny boost oraz licznik wypadania zapłonów (misfires) dla każdego cylindra osobno.",
      "Ekran Podwozie: duże kafelki ciśnień i temperatur opon względem wartości docelowych oraz bieżący podział napędu xDrive między przód i tył ze skrzynki rozdzielczej LMV."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/car_vitals",
    keywords: "m vitals parametry silnika temperatury boost doladowanie opony tpms hpfp lpfp zaplon misfire xdrive"
  },
  {
    id: "redline",
    title: "Redline",
    tagline: "Pełnoekranowy obrotomierz, światła zmiany biegu GT3 i wskazówki na HUD",
    categories: ["default", "performance", "cluster"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "60 FPS GPU", cls: "default" },
      { label: "Opcjonalny HUD", cls: "community" }
    ],
    icon: "assets/icons/redline.png",
    media: [
      {
        label: "Ekran główny",
        type: "gif",
        src: "assets/media/redline.gif",
        caption: "Redline: pełnoekranowy pasek obrotów, światła zmiany biegu oraz ocena zmiany biegu"
      },
      {
        label: "Tryby na HUD",
        type: "gif",
        src: "assets/media/redline_hud.gif",
        caption: "Redline na szybie HUD (przez cluster-render): style Standard, Arc (F80), Ramp (G80) i Dial (E60 M5)"
      }
    ],
    desc: "Skośny obrotomierz w stylu BMW Live Cockpit Sport na całym ekranie iDrive z 12 diodami zmiany biegu, ochroną zimnego silnika i zaawansowanym modułem HUD.",
    features: [
      "Inteligentne światła zmiany biegu: odliczają w głąb pod koniec biegu i migają z wyprzedzeniem równym Twojemu czasowi reakcji, a każda ręczna zmiana w trybie M otrzymuje ocenę (EARLY / SPOT ON / LATE / LIMITER).",
      "Samouczenie auta: uczy się realnej odcinki, optymalnych obrotów zmiany dla każdego biegu z krzywej momentu i automatycznie obniża limit przy zimnym oleju.",
      "Na wyświetlaczu HUD (wymaga cluster-render): 9 układów w tym wzorowane na F80 M3, G80 M3 i E60 M5, ostrzeżenie KNOCK, pomiar 0–100, strzałki redukcji, widżet opon oraz wskazówki nawigacji w rogu szyby."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/redline",
    keywords: "redline obrotomierz shift lights zmiana biegu hud f80 g80 e60 m5 podpowiedzi redukcji"
  },
  {
    id: "live_data",
    title: "Live Data",
    tagline: "Własne ekrany wskaźników, ponad 100 parametrów DME, DPF/GPF i logowanie CSV na USB",
    categories: ["default", "engine", "filters-ev"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "Tylko odczyt (Read-only)", cls: "default" },
      { label: "Eksport CSV na USB", cls: "community" }
    ],
    icon: "assets/icons/live_data.png",
    media: [
      {
        label: "Własne wskaźniki",
        type: "img",
        src: "assets/media/live_data.png",
        caption: "Live Data: dowolnie skonfigurowane ekrany zegarów i sportowych pasków"
      },
      {
        label: "Parametry silnika DME",
        type: "img",
        src: "assets/media/live_data_engine.png",
        caption: "Live Data: pogrupowane wartości ze sterownika silnika DME (olej, paliwo, VANOS, zapłon, DPF/GPF)"
      }
    ],
    desc: "Bezpieczny skaner parametrów bieżących (wyłącznie odczyt UDS 22 / OBD-II 01 i 09) łączący funkcję własnych zegarów, komputera podróży, rejestratora logów CSV i diagnostyki sterowników.",
    features: [
      "Parametry silnika pogrupowane tematycznie: ciśnienie i poziom oleju, zużycie świec i filtra DPF/GPF, spalanie stukowe i superknock na cylinder, VANOS, Valvetronic, korekty wtryskiwaczy oraz jakość paliwa (w tym silniki B38/B48/B58 i V8 N63/S63/S68).",
      "Własne ekrany zegarów (do 6 stron + widżet na ekran główny): wybierasz dowolny sygnał auta jako zegar, pasek sportowy albo duży odczyt z 5-minutowym wykresem.",
      "Logowanie danych do CSV (do 20 próbek/s z zapisem na pendrive USB w katalogu LiveData) oraz komputer podróży działający w tle z obliczaniem kosztów paliwa."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/live_data",
    keywords: "live data parametry silnika temperatury logi csv usb dme spalanie komputer podrozy vanos dpf gpf"
  },
  {
    id: "warmup",
    title: "Warm-Up",
    tagline: "Czas do rozgrzania oleju i płynu, bezpieczne obroty na zimno i chłodzenie turbo",
    categories: ["default", "engine"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "60 FPS GPU", cls: "default" }
    ],
    icon: "assets/icons/warmup.png",
    media: [
      {
        label: "Wykres rozgrzewania",
        type: "gif",
        src: "assets/media/warmup.gif",
        caption: "Warm-Up: prognoza minut i godziny osiągnięcia temperatury roboczej oleju i płynu"
      }
    ],
    desc: "Asystent rozgrzewania i chłodzenia silnika. Na podstawie bieżącego tempa wzrostu temperatur wylicza dokładnie, ile minut pozostało do pełnego rozgrzania oleju i płynu chłodniczego.",
    features: [
      "Kalkulator gotowości do dynamicznej jazdy: wykres trendu z prognozą w minutach i dokładną godziną osiągnięcia temperatury roboczej (w hybrydzie pokazuje też postój silnika spalinowego).",
      "Dynamiczny bezpieczny limit obrotów: płynnie rośnie wraz z temperaturą oleju (np. od 3000–3500 obr./min na zimno do czerwonego pola po rozgrzaniu).",
      "Timer studzenia turbosprężarki (turbo cool-down): po dynamicznej jeździe odlicza zalecane 30 s do 3 min spokojnej jazdy przed zgaszeniem auta, a także liczy zimne starty i porównuje trasy."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/warmup",
    keywords: "warm up rozgrzewanie temperatura oleju plynu chlodzenie turbo limit obrotow"
  },
  {
    id: "dyno",
    title: "Virtual Dyno",
    tagline: "Wirtualna hamownia: wykres mocy i momentu obrotowego z pełnego przyspieszenia",
    categories: ["default", "performance"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "Porównanie pomiarów", cls: "community" }
    ],
    icon: "assets/icons/dyno.png",
    media: [
      {
        label: "Wykres z hamowni",
        type: "img",
        src: "assets/media/dyno.png",
        caption: "Virtual Dyno: krzywe mocy i momentu obrotowego wraz z porównaniem do wybranej bazy"
      }
    ],
    desc: "Oblicza wykres mocy (KM / PS / kW) i momentu obrotowego (Nm) w funkcji obrotów z jednego przyspieszenia z gazem w podłodze na wybranym biegu, bez wjeżdżania na rolki.",
    features: [
      "Model fizyczny uwzględniający masę auta, opory powietrza i toczenia, bezwładność układu napędowego oraz nachylenie drogi (korekta do warunków standardowych SAE J1349 lub DIN 70020 z ciśnieniem z DME).",
      "Możliwość nałożenia odczytu momentu ze sterownika silnika dla oszacowania strat w układzie napędowym.",
      "Zapisywanie pomiarów i przypięcie linii bazowej, aby porównać modyfikacje (± KM/Nm przed i po tuningu)."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/dyno",
    keywords: "virtual dyno hamownia wykres mocy momentu konie mechaniczne niutonometry tuning"
  },
  {
    id: "brake_test",
    title: "Brake Test",
    tagline: "Pomiar drogi hamowania 100–0 i 200–0 km/h oraz wykrywanie fadingu",
    categories: ["default", "performance"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "60 FPS GPU", cls: "default" }
    ],
    icon: "assets/icons/brake_test.png",
    media: [
      {
        label: "Test hamowania",
        type: "gif",
        src: "assets/media/brake_test.gif",
        caption: "Brake Test: dystans hamowania 100–0 km/h, opóźnienie szczytowe i przebieg hamowania"
      }
    ],
    desc: "Miernik skuteczności układu hamulcowego. Zmierzy dokładnie drogę hamowania z 100–0 oraz 200–0 km/h, czas zatrzymania oraz maksymalne przeciążenie w trakcie awaryjnego hamowania.",
    features: [
      "Interpolowany start pomiaru oraz opcjonalna korekta do płaskiej drogi na podstawie czujnika nachylenia po zatrzymaniu.",
      "Wykres opóźnienia podczas hamowania oraz śledzenie przegrzewania / fadingu hamulców na tle poprzednich prób z ostrzeżeniem o wydłużeniu drogi.",
      "Zapis najlepszych wyników i pełna historia prób na pokładzie auta."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/brake_test",
    keywords: "brake test hamowanie droga hamowania 100-0 200-0 fading klocki tarcze"
  },
  {
    id: "gforce",
    title: "G-Force",
    tagline: "Koło tarcia (friction circle) w 60 FPS z obwiednią przyczepności i powtórką",
    categories: ["default", "performance"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "60 FPS GPU", cls: "default" }
    ],
    icon: "assets/icons/gforce.png",
    media: [
      {
        label: "Wykres przeciążeń",
        type: "gif",
        src: "assets/media/gforce.gif",
        caption: "G-Force: płynące w 60 FPS koło tarcia ze smugą i rekordami bocznymi/wzdłużnymi"
      }
    ],
    desc: "Dynamiczny G-meter w postaci koła tarcia znanego z telemetrii wyścigowej, z płynnym śladem oraz zapisywaniem maksymalnych przeciążeń w każdym kierunku.",
    features: [
      "Zanikający ślad ruchu kropki i automatycznie rosnąca obwiednia maksymalnej wykorzystanej przyczepności w zakrętach, przy hamowaniu i przyspieszaniu.",
      "Szczyty sesji i rekordy wszech czasów dla lewego/prawego zakrętu, przyspieszania i hamowania oraz licznik czasu powyżej 0,5 g.",
      "Zapisywanie ostatniej minuty jazdy przy wysokim przeciążeniu z możliwością odtworzenia powtórki."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/gforce",
    keywords: "g-force g meter przeciazenia zakrety przyczepnosc kolo tarcia"
  },
  {
    id: "dtc_scanner",
    title: "Fault Scanner",
    tagline: "Odczyt i kasowanie błędów wszystkich sterowników + komunikaty Check Control",
    categories: ["default", "engine"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "Wszystkie moduły UDS", cls: "community" }
    ],
    icon: "assets/icons/dtc_scanner.png",
    media: [
      {
        label: "Lista błędów",
        type: "img",
        src: "assets/media/dtc_scanner.png",
        caption: "Fault Scanner: podgląd kodów błędów ze wszystkich sterowników wraz z opisami i statusem"
      }
    ],
    desc: "Wbudowany skaner diagnostyczny obsługujący wszystkie sterowniki samochodu przez bramkę diagnostyczną jednostki MGU — bez podłączania interfejsu OBD ani aplikacji na telefonie.",
    features: [
      "Skanuje pamięć błędów każdego modułu (DME/DDE, EGS, DSC, BDC itd.) wraz z opisami tekstowymi i informacją, czy usterka jest aktualna czy historyczna.",
      "Pokazuje aktywne komunikaty Check Control, szybkość odpowiedzi poszczególnych jednostek oraz spójność sygnałów.",
      "Umożliwia wykasowanie pamięci błędów w aucie po podwójnym potwierdzeniu (zawsze najpierw odczytaj zapisane kody!)."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/dtc_scanner",
    keywords: "fault scanner bledy dtc obd kasowanie bledow diagnostyka check control sterowniki"
  },
  {
    id: "service",
    title: "Service",
    tagline: "Przeglądy CBS, własne interwały, stan filtra DPF/GPF i historia części",
    categories: ["default", "filters-ev"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "CBS + DPF / GPF", cls: "community" }
    ],
    icon: "assets/icons/service.png",
    media: [
      {
        label: "Widok przeglądów",
        type: "img",
        src: "assets/media/service.png",
        caption: "Service: wymagania serwisowe z licznika, detale przeglądów i karta stanu silnika/filtra cząstek"
      }
    ],
    desc: "Rozszerzony dziennik serwisowy łączący fabryczne wymagania BMW Condition Based Service (CBS) z dodatkowymi danymi silnika ze sterownika DME/DDE i własną książką serwisową.",
    features: [
      "Fabryczne przeglądy CBS z licznika: olej, hamulce przód/tył, płyn hamulcowy, badanie techniczne i przegląd pojazdu wraz z datami, dystansem oraz oznaczeniem kolorystycznym.",
      "Karta Silnik i Filtr Cząstek Stałych: w dieslach B47/B57 odczyt sadzy, popiołu olejowego, temperatury przed filtrem, różnicy ciśnień i statusu wypalania; w benzynach sadzy/obciążenia GPF, żywotności oleju, świec i motogodzin.",
      "Własne interwały (np. wymiany oleju co 10 tys. km, opony, akumulator 12V), dziennik tankowań i wymienionych części."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/service",
    keywords: "service serwis cbs olej hamulce przeglad dpf gpf sadza popiol interwaly tankowania"
  },
  {
    id: "zf8hp",
    title: "Transmission Config",
    tagline: "Monitor skrzyni ZF 8HP: temperatury, adaptacje sprzęgieł A–E i mapy zmian",
    categories: ["default", "engine"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "Tylko odczyt", cls: "default" },
      { label: "Eksperymentalna", cls: "exp" }
    ],
    icon: "assets/icons/zf8hp.png",
    media: [
      {
        label: "Parametry ZF 8HP",
        type: "img",
        src: "assets/media/zf8hp.png",
        caption: "Transmission Config: temperatury oleju i elektroniki skrzyni ZF 8HP, obroty wałków i lock-up"
      }
    ],
    desc: "Eksperymentalny monitor diagnostyczny dla automatycznych skrzyń biegów ZF 8HP (odczyt ze sterownika EGS 0x18 bez kabla) pozwalający ocenić kondycję i termikę przekładni.",
    features: [
      "Dane na żywo: temperatura oleju przekładniowego i mechatroniki, aktualny bieg, prędkości wałka wejściowego/wyjściowego oraz stan sprzęgła blokującego (lock-up).",
      "Adaptacje sprzęgieł A–E: korekty ciśnień napełniania i czasów szybkiego napełniania wraz z licznikami ocen, przydatne przy ocenie zużycia skrzyni przed/po wymianie oleju.",
      "Mapy zmian biegów KF1/KF2 (w górę, w dół, skip, zimny start), histogram czasu pracy w 23 przedziałach temperatur oraz pamięć błędów EGS (zweryfikowane na GSZFBCE / G22 i hybrydowym 8HP z G20 330e)."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/zf8hp",
    keywords: "zf8hp zf 8hp skrzynia biegow adaptacje sprzegla temperatura oleju egs"
  },
  {
    id: "ambient_config",
    title: "Ambient config",
    tagline: "Dowolne kolory oświetlenia ambientowego, kolory wg trybu jazdy i animacje",
    categories: ["default", "media-cam"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "Tryby jazdy + animacje", cls: "community" }
    ],
    icon: "assets/icons/ambient_config.png",
    media: [
      {
        label: "Koło kolorów",
        type: "img",
        src: "assets/media/ambient_config.png",
        caption: "Ambient config: wybór dowolnej barwy oświetlenia wnętrza oraz osobne ustawienia dla trybów jazdy"
      }
    ],
    desc: "Pełna personalizacja fabrycznego oświetlenia nastrojowego kabiny bezpośrednio z koła barw w iDrive — z automatyczną zmianą koloru po włączeniu innego trybu jazdy.",
    features: [
      "Dowolna barwa z pełnego koła kolorów dla całego auta lub osobno dla strefy górnej i dolnej, z zachowaniem regulacji jasności.",
      "Kolory wg trybu jazdy: automatyczne przełączanie koloru pomiędzy trybami Sport, Comfort, Eco Pro, Adaptive oraz trybami hybrydowymi/M (działa w tle od startu jednostki).",
      "Animacje kabiny: zielone pulsowanie paska po stronie włączonego kierunkowskazu, czerwony alert przy otwartych drzwiach oraz pulsowanie awaryjnych (opcjonalnie tryb light show na postoju)."
    ],
    note: "Używaj tylko jednej aplikacji od oświetlenia ambientowego naraz (Ambient config albo Ambient Light od IterioDev).",
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/ambient_config",
    keywords: "ambient light oswietlenie wnetrza kolory nastrojowe paski led tryb jazdy kierunkowskaz"
  },
  {
    id: "doom",
    title: "Doom",
    tagline: "Klasyczny Doom (Freedoom) na całym ekranie obsługiwany pokrętłem iDrive",
    categories: ["default", "media-cam"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "Tylko na postoju", cls: "default" }
    ],
    icon: "assets/icons/doom.png",
    media: [
      {
        label: "Pełny ekran 1920×504",
        type: "img",
        src: "assets/media/doom.png",
        caption: "Doom (Freedoom: Phase 1) działający natywnie w WebAssembly na pełnym ekranie BMW iDrive 7"
      }
    ],
    desc: "Pełna gra Freedoom: Phase 1 (4 epizody) działająca bezpośrednio w jednostce MGU w natywnej rozdzielczości panoramicznej z automatycznym zapisem stanu gry.",
    features: [
      "Sterowanie kontrolerem iDrive: obrót pokrętła celuje, wychylenia poruszają postacią, kliknięcie strzela/otwiera drzwi, podwójne kliknięcie zmienia broń (przy użyciu bramki kontrolera mgu-inputgate).",
      "Automatyczna pauza i zapis przy wyjściu z ekranu lub przy nadejściu połączenia telefonicznego.",
      "Zabezpieczenie przed jazdą: domyślnie gra działa wyłącznie podczas postoju i wstrzymuje się po przekroczeniu 3 km/h."
    ],
    repoName: "cauliflowermossgrape/idrive7-apps",
    repoUrl: "https://github.com/cauliflowermossgrape/idrive7-apps/tree/main/apps/doom",
    keywords: "doom gra gry na postoju rozrywka kontroler freedoom"
  },
  {
    id: "sys_monitor",
    title: "System Monitor",
    tagline: "Menadżer zadań dla jednostki głównej MGU: pamięć RAM, rdzenie CPU i temperatura",
    categories: ["default", "engine"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "Tylko iDrive 7", cls: "community" }
    ],
    icon: "assets/icons/sys_monitor.png",
    media: [
      {
        label: "Obciążenie MGU",
        type: "img",
        src: "assets/media/sys_monitor.png",
        caption: "System Monitor: użycie RAM, obciążenie rdzeni CPU, temperatura jednostki oraz lista procesów"
      }
    ],
    desc: "Narzędzie diagnostyczne działające jak menedżer zadań dla samej jednostki multimedialnej MGU — świetne do sprawdzania, ile pamięci i mocy procesora zużywają zainstalowane aplikacje.",
    features: [
      "Podgląd użycia RAM, temperatury z czujników systemowych jednostki oraz obciążenia każdego rdzenia CPU.",
      "Lista wszystkich aplikacji MGU Store (po nazwach) oraz procesów BMW z trendem zużycia pamięci z ostatnich 3 minut (łatwe wychwytywanie wycieków pamięci).",
      "Wyłącznie do odczytu (/proc i /sys), nie obciąża systemu w tle (zatrzymuje odczyty po zamknięciu okna)."
    ],
    repoName: "hexlay/idrive7-system-monitor",
    repoUrl: "https://github.com/hexlay/idrive7-system-monitor",
    keywords: "system monitor ram cpu procesy temperatura jednostki mgu wydajnosc"
  },
  {
    id: "waze_cluster",
    title: "Maps on Cluster (Waze)",
    tagline: "Mapa Waze, Google Maps lub Apple Maps z telefonu bezpośrednio na zegarach i HUD",
    categories: ["default", "cluster"],
    isDefault: true,
    badges: [
      { label: "Domyślna w MGU Store", cls: "default" },
      { label: "CarPlay + Android Auto", cls: "community" }
    ],
    icon: "assets/icons/waze_cluster.png",
    media: [
      {
        label: "Mapa w zegarach",
        type: "img",
        tall: true,
        src: "assets/media/cluster-map.jpg",
        caption: "Maps on Cluster: nawigacja z telefonu wyświetlana w centralnym polu zegarów BMW iDrive 7"
      },
      {
        label: "Mapa na HUD",
        type: "img",
        tall: true,
        src: "assets/media/hud-on-the-road.jpg",
        caption: "Eksperymentalne wyświetlanie mapy Waze/Google Maps bezpośrednio na szybie HUD w trybie nocnym"
      }
    ],
    desc: "Bazowa aplikacja oraz silnik wideo (waze-on-cluster + cluster-render) autorstwa Roberta Nisipeanu, pozwalający przesłać mapę z Apple CarPlay (Waze, Apple Maps, Google Maps) lub Android Auto (Google Maps) na licznik KOMBI i HUD.",
    features: [
      "Współpracuje z fabrycznym widokiem mapy w zegarach (Ustawienia → Zestaw wskaźników → Obszar centralny → Widok mapy).",
      "Obsługuje tryb nocny z czarnym tłem na wyświetlaczu HUD, dzięki czemu na szybie widoczne są same drogi i trasa bez szarego prostokąta.",
      "Stanowi fundament m.in. dla rozszerzonego polskiego pakietu Cockpit+ PL."
    ],
    repoName: "robertnisipeanu/idrive-apps",
    repoUrl: "https://github.com/robertnisipeanu/idrive-apps",
    keywords: "maps on cluster waze on cluster mapy na zegarach google maps waze apple maps carplay android auto hud"
  },
  {
    id: "hud_widgets",
    title: "HUD Widgets",
    tagline: "12 układów sportowych wskaźników na szybę HUD (bieg, boost, temperatury, G-meter)",
    categories: ["cluster", "performance"],
    isDefault: false,
    badges: [
      { label: "12 stylów na HUD", cls: "community" },
      { label: "Wymaga cluster-render", cls: "req" }
    ],
    icon: "assets/icons/hud_widgets.png",
    media: [
      {
        label: "Układ Redline HUD",
        type: "gif",
        src: "assets/media/hud-redline.gif",
        caption: "HUD Widgets: światła zmiany biegu, bieg, ocena zmiany oraz wskazówki nawigacji na szybie"
      }
    ],
    desc: "Zestaw 12 przejrzystych układów danych na fabryczny wyświetlacz Head-Up Display (HUD), automatycznie dopasowanych do trybu jazdy i niezasłaniających fabrycznej prędkości oraz znaków BMW.",
    features: [
      "Style: Daily, Sport, Redline, Minimal, Shift only, Boost, Warm-Up, Track (z G-meterem), Cruise, Retro, M view i Vector w paletach Classic, M oraz Night.",
      "Wyświetla bieg, światła zmiany biegu, ciśnienie doładowania (z podtrzymaniem szczytu), temperatury oleju/płynu/dolotu oraz G-meter.",
      "Wskazówki skrętu podczas nawigacji (CarPlay Apple Maps / nawigacja BMW) w narożniku HUD oraz pełne współdziałanie z Cluster Themes (od cluster-render 0.5.1+)."
    ],
    note: "Dodaj źródło bimmer-lab/apps w MGU Store. Wymaga cluster-render.",
    repoName: "bimmer-lab/apps",
    repoUrl: "https://github.com/bimmer-lab/apps/tree/main/apps/idrive_hud_widgets",
    keywords: "hud widgets head up display wyswietlacz na szybe bieg doladowanie temperatury g-meter"
  },
  {
    id: "turnview",
    title: "Turn View",
    tagline: "Obraz z przedniej kamery (lub Night Vision) na zegarach z podpowiedziami skrętu",
    categories: ["cluster", "media-cam"],
    isDefault: false,
    badges: [
      { label: "Wymaga przedniej kamery", cls: "req" },
      { label: "Wymaga cluster-render", cls: "req" }
    ],
    icon: "assets/icons/turnview.png",
    desc: "Wyświetla obraz na żywo z przedniej kamery (w autach z 360° lub kamerą przód+tył) bądź z systemu BMW Night Vision w środkowej części zegarów lub na ekranie głównym wraz z kierunkiem skrętu przed manewrem.",
    features: [
      "Podgląd z kamery na zegarach (~15 kl./s) lub pełny obraz na ekranie głównym (do 30 kl./s) bez ograniczenia prędkości — wygodny przy ciasnych krawężnikach i wjazdach.",
      "Nakłada kartę manewru oraz niebieskie strzałki skrętu podczas aktywnej trasy (BMW Maps, CarPlay Apple Maps, Android Auto).",
      "Na iDrive 7 nie działa jednocześnie na zegarach z Waze on Cluster (wtedy mapę należy ustawić tylko na HUD, a Turn View na zegarach)."
    ],
    note: "Dodaj źródło IterioDev/car-apps (kanał Tags). Wymaga przedniej kamery (Surround View 360° lub przód+tył) oraz cluster-render.",
    repoName: "IterioDev/car-apps",
    repoUrl: "https://github.com/IterioDev/car-apps/tree/main#turn-view-tool-iteriodev-turnview-idrive-7-and-idrive-8",
    keywords: "turn view ar przednia kamera w zegarach night vision skret nawigacja krawężnik"
  },
  {
    id: "ambient_light",
    title: "Ambient Light",
    tagline: "Alternatywne sterowanie oświetleniem ambientowym z podziałem na poszczególne strefy",
    categories: ["media-cam"],
    isDefault: false,
    badges: [
      { label: "Strefy kabiny", cls: "community" },
      { label: "Narzędzie Comfort", cls: "req" }
    ],
    icon: "assets/icons/ambient_light.png",
    desc: "Aplikacja od IterioDev pozwalająca ustawić dowolny kolor RGB oraz jasność oświetlenia wnętrza osobno dla każdej wykrytej strefy/modułu w kabinie oraz zapisać własne presety i tryby jazdy.",
    features: [
      "Osobna konfiguracja kolorów dla poszczególnych stref (drzwi, konsola, przestrzeń na nogi, dach panoramiczny zależnie od auta).",
      "Zapisywanie własnych zestawów kolorystycznych oraz zmiana barw wraz z wyborem trybu jazdy.",
      "Uwaga: głośniki Bowers & Wilkins zachowują kolor z menu BMW. Nie instaluj jednocześnie z Ambient config."
    ],
    note: "Dodaj źródło IterioDev/car-apps (kanał Tags). Działa przez usługę iteriodev-comfort.",
    repoName: "IterioDev/car-apps",
    repoUrl: "https://github.com/IterioDev/car-apps/tree/main#comfort-tool-iteriodev-comfort-idrive-7-and-8",
    keywords: "ambient light iteriodev strefy kolory oswietlenie nastrojowe wnetrze"
  },
  {
    id: "seats",
    title: "Seats",
    tagline: "Sterowanie fotelami z ekranu głównego, funkcja Easy Exit oraz Make Room",
    categories: ["media-cam"],
    isDefault: false,
    badges: [
      { label: "Fotele elektryczne", cls: "community" },
      { label: "Narzędzie Comfort", cls: "req" }
    ],
    icon: "assets/icons/seats.png",
    desc: "Wygodna regulacja elektrycznych foteli kierowcy i pasażera z ekranu centralnego iDrive (również w czasie jazdy) z funkcjami komfortowego wysiadania i pamięciami.",
    features: [
      "Regulacja obu przednich foteli z jednego ekranu, 3 pamięci ustawień na fotel oraz przycisk „Make room” (odsuwający fotel pasażera na postoju).",
      "Funkcja Easy Exit dla kierowcy i pasażera (odsuwanie fotela i elektrycznej kolumny kierownicy po otwarciu drzwi, powrót po zamknięciu).",
      "Na iDrive 7 ekran instaluje się i korzysta z usługi iteriodev-comfort (częściowo testowane na autach G/M8)."
    ],
    note: "Dodaj źródło IterioDev/car-apps (kanał Tags). Wymaga elektrycznych foteli i modułów pamięci.",
    repoName: "IterioDev/car-apps",
    repoUrl: "https://github.com/IterioDev/car-apps/tree/main#comfort-tool-iteriodev-comfort-idrive-7-and-8",
    keywords: "seats fotele regulacja foteli easy exit make room komfort"
  },
  {
    id: "tailscale",
    title: "Tailscale",
    tagline: "Bezpieczny dostęp VPN do jednostki MGU z dowolnego miejsca po kodzie QR",
    categories: ["engine"],
    isDefault: false,
    badges: [
      { label: "VPN / SSH zdalnie", cls: "community" },
      { label: "Logowanie QR", cls: "default" }
    ],
    icon: "assets/icons/tailscale.png",
    desc: "Klient sieci Tailscale VPN dla jednostki głównej iDrive. Pozwala połączyć jednostkę MGU z Twoją prywatną siecią po zalogowaniu kodem QR na telefonie (gdy auto ma internet przez mgu-uplink).",
    features: [
      "Szybkie parowanie przez kod QR bez wpisywania haseł w aucie i możliwość zmiany nazwy urządzenia w sieci (domyślnie mgu).",
      "Dostęp zdalny przez SSH lub Screen share w czasie gdy auto jest wybudzone i online.",
      "Opcjonalne wsparcie proxy SOCKS5 dla innych aplikacji na jednostce."
    ],
    note: "Dodaj źródło IterioDev/car-apps (kanał Tags). Instaluje narzędzie iteriodev-tailscale.",
    repoName: "IterioDev/car-apps",
    repoUrl: "https://github.com/IterioDev/car-apps/tree/main#tailscale-tool-iteriodev-tailscale",
    keywords: "tailscale vpn zdalny dostep ssh qr mgu"
  }
];

const SOURCES = [
  {
    name: "idrive7-apps (Pakiet główny)",
    repo: "cauliflowermossgrape/idrive7-apps",
    channel: "Domyślne (Branch)",
    builtin: true,
    desc: "15 głównych aplikacji (Redline, M Vitals, Drag Timer, Brake Test, Dyno, G-Force, Warm-Up, Live Data, Engine Config, Fault Scanner, Service, eDrive, ZF8HP, Ambient config, Doom) + silnik 60 FPS GPU."
  },
  {
    name: "idrive-apps (Mapy & Render)",
    repo: "robertnisipeanu/idrive-apps",
    channel: "Domyślne (Releases)",
    builtin: true,
    desc: "Maps on Cluster (Waze/Google/Apple Maps na zegarach i HUD) oraz usługa cluster-render wymagana przez Cockpit+, Cluster Themes, HUD Widgets i Turn View."
  },
  {
    name: "System Monitor",
    repo: "hexlay/idrive7-system-monitor",
    channel: "Domyślne (Branch)",
    builtin: true,
    desc: "Podgląd użycia RAM, CPU i temperatury samej jednostki MGU (wyłącznie iDrive 7)."
  },
  {
    name: "Cockpit+ PL",
    repo: "bmw-apps/cockpit-plus-pl",
    channel: "Releases",
    builtin: false,
    desc: "Polski kokpit KOMBI4: mapa FullView 1632×720, Comfort Wings, ostrzeżenia Yanosik dla iPhone, cyfrowy prędkościomierz GPU i widżety BC."
  },
  {
    name: "RideTube (YouTube)",
    repo: "JustAnotherPU/ridetube",
    channel: "Releases",
    builtin: false,
    desc: "Natywny klient YouTube na iDrive 7 ze SponsorBlock, pobieraniem offline, trybem podcastu oraz opcjonalnym wideo w trakcie jazdy."
  },
  {
    name: "Cluster Themes & HUD",
    repo: "bimmer-lab/apps",
    channel: "Branch / Default",
    builtin: false,
    desc: "14 nowych motywów zegarów (GT3, M8, M view, Sport, Rally, Retro 80s i inne) oraz 12 układów widżetów na szybę HUD."
  },
  {
    name: "DPF / OPF Monitor",
    repo: "sas46/idrive7_dpf_app",
    channel: "Branch / Default",
    builtin: false,
    desc: "Zaawansowane monitorowanie filtrów DPF (Diesel) i GPF/OPF (benzyna) z wizualizacjami 3D, historią wypalań i alertami w liczniku."
  },
  {
    name: "IterioDev Apps",
    repo: "IterioDev/car-apps",
    channel: "Tags",
    builtin: false,
    desc: "Drive Recorder (kamery 360°), Turn View (przednia kamera w zegarach), Ambient Light (strefy), Seats (fotele) i Tailscale."
  }
];

const FAQS = [
  {
    q: "Czy wszystkie te aplikacje są darmowe i czy usuwają fabryczne menu BMW?",
    a: "Same aplikacje open-source w MGU Store są w 100% darmowe. Nie zastępują one systemu BMW — pojawiają się jako dodatkowe kafelki w menu Aplikacje obok fabrycznych ekranów. Cały system iDrive, radio, CarPlay/Android Auto oraz zegary działają tak jak wcześniej, a sklep i każdą aplikację można później całkowicie usunąć."
  },
  {
    q: "Jak działa YouTube podczas jazdy w aplikacji RideTube?",
    a: "Domyślnie dla bezpieczeństwa podczas jazdy RideTube ukrywa obraz i wyświetla widok podcastu, odtwarzając czysty dźwięk przez nagłośnienie BMW (po zatrzymaniu obraz wraca automatycznie). Jeśli jednak samochód ma pasażera lub odblokowaną funkcję wideo w ruchu, w ustawieniach RideTube znajduje się przełącznik „Video while driving” — po zaakceptowaniu komunikatu wideo pozostaje aktywne również podczas jazdy."
  },
  {
    q: "Jak wyłącza się xDrive (xDrive OFF) i czy trzeba coś kodować?",
    a: "Nie wymaga to stałego kodowania. W aplikacji Engine Config (po uprzednim włączeniu opcji w Ustawieniach) wysyłana jest fabryczna komenda serwisowa do sterownika DSC (LMV_FUNKTION / VIP), która rozłącza przednią oś do końca bieżącego cyklu zapłonu. Wymaga to zatrzymania auta w P (na większości aut z wyłączonym silnikiem) i podwójnego kliknięcia — lub przytrzymania przycisku Cancel tempomatu przez 4 s. Po zgaszeniu i ponownym włączeniu zapłonu xDrive wraca automatycznie."
  },
  {
    q: "Czy otwarcie prawej klapy wydechu na stałe wymaga dokładania boxa do bagażnika?",
    a: "Nie. Jeśli Twoje BMW posiada fabryczną elektryczną klapę w prawym tłumiku (np. B48, B58, S58 lub V8), Engine Config steruje nią bezpośrednio przez magistralę diagnostyczną auta. Możesz wymusić pozycję OPEN (otwarta na stałe), CLOSE (zamknięta do zadanych obrotów), OEM lub tryb podążający za przyciskami Sport / Comfort / Eco Pro — a także otwierać/zamykać klapę z kierownicy."
  },
  {
    q: "Czy Drive Recorder działa w każdym BMW z iDrive 7?",
    a: "Aplikacja Drive Recorder wymaga fizycznie obecnych w aucie kamer Surround View 360° lub zestawu kamer przód + tył ze sterownikiem wspierającym tryb rejestratora (starszy moduł ICAM2 V1 o HWEL 0000207D nie ma trybu rejestratora). Jeśli masz kamery 360°, aplikacja nagrywa w pętli nawet wtedy, gdy BMW nie aktywowało w aucie usługi Drive Recorder przez ConnectedDrive/OTA."
  },
  {
    q: "Czym różni się Cockpit+ PL od zwykłego Maps on Cluster?",
    a: "Maps on Cluster (Waze on Cluster) to bazowy mechanizm wyświetlania mapy z telefonu na zegarach i HUD. Polski projekt Cockpit+ PL (bmw-apps/cockpit-plus-pl) instaluje ten silnik wraz z trybem FullView 1632×720, trybem Comfort Wings, polskimi ostrzeżeniami Yanosik z CarPlay (dla iPhone w autach LHD), własnym prędkościomierzem GPU, widżetami BC (okładki muzyki, ciśnienie opon TPMS, koniec ładowania PHEV) i precyzyjnym ustawianiem pozycji na ekranie."
  },
  {
    q: "Czym najlepiej sprawdzać stan DPF w dieslu i GPF w benzynie?",
    a: "Najwięcej szczegółów — w tym animacje 3D filtra, temperatur, świec żarowych, EGR, historię regeneracji, widżet i komunikaty w zegarach — oferuje dedykowana aplikacja DPF / OPF Monitor (źródło sas46/idrive7_dpf_app). Podstawowe odczyty sadzy, popiołu, temperatur i różnicy ciśnień są też wbudowane w domyślne aplikacje Service oraz Live Data."
  },
  {
    q: "Jak dodać brakujące aplikacje (Cockpit+, RideTube, Cluster Themes) do MGU Store?",
    a: "W menu aplikacji MGU Store na ekranie auta przejdź do zakładki Sources → Add source (albo zeskanuj kod QR w Settings → Phone access, aby wygodnie wklejać adresy na telefonie) i wpisz nazwę repozytorium w formacie autor/repozytorium — dokładnie tak, jak podano w sekcji „Źródła” powyżej (bez dopisywania https://github.com/ ani :releases)."
  },
  {
    q: "Czy instalacja MGU Store wpływa na gwarancję i BMW Digital Key?",
    a: "Aby zainstalować sam sklep MGU Store po raz pierwszy, konieczne jest włączenie dostępu root SSH (flash jednostki MGU), co tymczasowo zeruje kodowanie jednostki (dlatego wykonuje się jego pełną kopię zapasową i przywraca ją na końcu) oraz usuwa sparowane klucze cyfrowe BMW Digital Key — po instalacji trzeba ponownie sparować telefon jako klucz. ASO może odmówić naprawy gwarancyjnej usterki wynikającej bezpośrednio z modyfikacji oprogramowania jednostki."
  }
];

const state = {
  filter: "all",
  query: ""
};

const gridEl = document.getElementById("appsGrid");
const statusEl = document.getElementById("catalogStatus");
const emptyEl = document.getElementById("emptyState");
const searchInput = document.getElementById("appSearch");
const clearSearchBtn = document.getElementById("clearSearch");
const resetFiltersBtn = document.getElementById("resetFilters");
const filterButtons = Array.from(document.querySelectorAll(".filter-pills .pill"));
const sourcesGrid = document.getElementById("sourcesGrid");
const faqList = document.getElementById("faqList");
const toastEl = document.getElementById("toast");
const lightboxEl = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const backToTopBtn = document.getElementById("backToTop");

let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Skopiowano: ${text}`);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast(`Skopiowano: ${text}`);
  }
}

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption || "Podgląd aplikacji iDrive 7";
  lightboxCaption.textContent = caption || "";
  lightboxEl.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightboxEl.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function buildAppCard(app) {
  const card = createEl("article", "app-card");
  card.id = `app-${app.id}`;

  const head = createEl("div", "app-head");
  const iconBox = createEl("div", "app-icon-box");
  const iconImg = document.createElement("img");
  iconImg.src = app.icon;
  iconImg.alt = `Ikona aplikacji ${app.title}`;
  iconImg.width = 56;
  iconImg.height = 56;
  iconImg.loading = "lazy";
  iconImg.decoding = "async";
  iconBox.appendChild(iconImg);

  const titleBlock = createEl("div", "app-title-block");
  const titleRow = createEl("div", "app-title-row");
  titleRow.appendChild(createEl("h3", "", app.title));
  titleBlock.appendChild(titleRow);
  titleBlock.appendChild(createEl("p", "app-tagline", app.tagline));
  head.append(iconBox, titleBlock);
  card.appendChild(head);

  const badgesWrap = createEl("div", "badges");
  app.badges.forEach((b) => {
    badgesWrap.appendChild(createEl("span", `badge ${b.cls}`, b.label));
  });
  card.appendChild(badgesWrap);

  if (app.media && app.media.length > 0) {
    const mediaWrap = createEl("div", "app-media");
    let currentIdx = 0;

    const frame = createEl("button", "media-frame" + (app.media[0].tall ? " tall" : ""));
    frame.type = "button";
    const previewImg = document.createElement("img");
    previewImg.loading = "lazy";
    previewImg.decoding = "async";

    const typeTag = createEl("span", "media-type-tag");
    const zoomTag = createEl("span", "zoom-hint", "Powiększ");

    const setMedia = (idx) => {
      currentIdx = idx;
      const item = app.media[idx];
      previewImg.src = item.src;
      previewImg.alt = item.caption || app.title;
      typeTag.textContent = item.type === "gif" ? "GIF · animacja" : "Zrzut ekranu";
      frame.classList.toggle("tall", Boolean(item.tall));
    };

    if (app.media.length > 1) {
      const tabs = createEl("div", "media-tabs");
      app.media.forEach((m, idx) => {
        const tab = createEl("button", "media-tab" + (idx === 0 ? " active" : ""), m.label);
        tab.type = "button";
        tab.addEventListener("click", () => {
          tabs.querySelectorAll(".media-tab").forEach((t, i) => t.classList.toggle("active", i === idx));
          setMedia(idx);
        });
        tabs.appendChild(tab);
      });
      mediaWrap.appendChild(tabs);
    }

    setMedia(0);
    frame.append(previewImg, typeTag, zoomTag);
    frame.addEventListener("click", () => {
      const item = app.media[currentIdx];
      openLightbox(item.src, item.caption);
    });
    mediaWrap.appendChild(frame);
    card.appendChild(mediaWrap);
  }

  card.appendChild(createEl("p", "app-desc", app.desc));

  const ul = createEl("ul", "app-features");
  app.features.forEach((f) => {
    ul.appendChild(createEl("li", "", f));
  });
  card.appendChild(ul);

  if (app.note) {
    card.appendChild(createEl("p", "app-note", app.note));
  }

  const foot = createEl("div", "app-foot");
  const repoBox = createEl("div", "app-foot-repo");
  const link = createEl("a", "repo-link", app.repoName);
  link.href = app.repoUrl;
  link.target = "_blank";
  link.rel = "noopener";
  repoBox.appendChild(link);

  const copyBtn = createEl("button", "copy-mini", "Kopiuj źródło");
  copyBtn.type = "button";
  copyBtn.addEventListener("click", () => copyText(app.repoName));
  foot.append(repoBox, copyBtn);
  card.appendChild(foot);

  return card;
}

function normalize(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function matchesApp(app) {
  if (state.filter !== "all" && !app.categories.includes(state.filter)) {
    return false;
  }
  if (!state.query.trim()) return true;
  const q = normalize(state.query.trim());
  const haystack = normalize([
    app.title,
    app.tagline,
    app.desc,
    app.features.join(" "),
    app.note || "",
    app.repoName,
    app.keywords
  ].join(" "));
  return q.split(/\s+/).every((token) => haystack.includes(token));
}

function renderCatalog() {
  const filtered = APPS.filter(matchesApp);
  gridEl.textContent = "";
  filtered.forEach((app) => {
    gridEl.appendChild(buildAppCard(app));
  });

  emptyEl.hidden = filtered.length > 0;
  const total = APPS.length;
  statusEl.textContent =
    filtered.length === total
      ? `Wyświetlono wszystkie ${total} aplikacji dla BMW iDrive 7.`
      : `Znaleziono ${filtered.length} z ${total} aplikacji.`;
}

function renderSources() {
  sourcesGrid.textContent = "";
  SOURCES.forEach((src) => {
    const card = createEl("article", "source-card");
    const top = createEl("div", "source-top");
    top.appendChild(createEl("h3", "", src.name));
    top.appendChild(createEl("span", "source-channel" + (src.builtin ? " builtin" : ""), src.channel));
    card.appendChild(top);

    card.appendChild(createEl("p", "", src.desc));

    const copyRow = createEl("div", "source-copy-row");
    copyRow.appendChild(createEl("code", "", src.repo));
    const btn = createEl("button", "copy-mini", "Kopiuj");
    btn.type = "button";
    btn.addEventListener("click", () => copyText(src.repo));
    copyRow.appendChild(btn);
    card.appendChild(copyRow);

    sourcesGrid.appendChild(card);
  });
}

function renderFaq() {
  faqList.textContent = "";
  FAQS.forEach((item, idx) => {
    const wrap = createEl("div", "faq-item" + (idx === 0 ? " open" : ""));
    const btn = createEl("button", "faq-q");
    btn.type = "button";
    btn.setAttribute("aria-expanded", idx === 0 ? "true" : "false");
    btn.appendChild(createEl("span", "", item.q));
    btn.appendChild(createEl("span", "", "+"));

    const ans = createEl("div", "faq-a", item.a);
    ans.hidden = idx !== 0;

    btn.addEventListener("click", () => {
      const isOpen = wrap.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      ans.hidden = !isOpen;
    });

    wrap.append(btn, ans);
    faqList.appendChild(wrap);
  });
}

function setActiveFilter(filter) {
  state.filter = filter;
  filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === filter));
  renderCatalog();
}

function initEvents() {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => setActiveFilter(btn.dataset.filter));
  });

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    clearSearchBtn.hidden = !state.query;
    renderCatalog();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.query = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    renderCatalog();
    searchInput.focus();
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.query = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    setActiveFilter("all");
  });

  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.jump;
      state.query = "";
      searchInput.value = "";
      clearSearchBtn.hidden = true;
      setActiveFilter("all");

      const target = document.getElementById(`app-${id}`);
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.classList.remove("pulse");
      void target.offsetWidth;
      target.classList.add("pulse");
      setTimeout(() => target.classList.remove("pulse"), 2200);
    });
  });

  document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(btn.dataset.lightboxSrc, btn.dataset.lightboxCaption);
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxEl.addEventListener("click", (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightboxEl.hidden) closeLightbox();
  });

  window.addEventListener(
    "scroll",
    () => {
      backToTopBtn.hidden = window.scrollY < 500;
    },
    { passive: true }
  );

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initCounts() {
  document.getElementById("count-all").textContent = APPS.length;
  document.getElementById("count-default").textContent = APPS.filter((a) => a.isDefault).length;
}

initCounts();
renderCatalog();
renderSources();
renderFaq();
initEvents();
