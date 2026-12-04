// Dane i losowania zestawu „Wyrocznia”: pytania, hasła (I Ching × Lenormand),
// rzut na odchylenie, test sceny oraz abstrakty I Ching z przemianą.

// Pytania do wyroczni: rodzaj elementu (k8) × pytanie (k10).
const oracleQuestions = [{"category": "Miejsce", "questions": ["Jakie robi pierwsze wrażenie?", "Czemu służy albo służyło?", "Co jest tu nie tak albo co się ostatnio zmieniło?", "Kto albo co tu rządzi?", "Co jest tu ukryte?", "Co się tu stanie, jeśli nikt nie zareaguje?", "Jak się tu wchodzi i jak wychodzi?", "Kto tu bywa, choć nie powinien?", "Co jest tu cenne albo czego tu brakuje?", "Jaka historia wiąże się z tym miejscem?"]}, {"category": "Osoba", "questions": ["Jakie robi pierwsze wrażenie?", "Czego chce?", "Czego się boi?", "Co ukrywa?", "Jak traktuje bohaterów?", "Co ją ukształtowało?", "Komu jest coś winna albo kto jest winien jej?", "Czym się zdradza: jaki ma nawyk, tik albo słabość?", "Co jest dla niej najcenniejsze?", "Co zrobi, gdy zostanie przyparta do muru?"]}, {"category": "Frakcja lub grupa", "questions": ["Co ją spaja?", "Czego chce jako całość?", "Jakimi metodami działa?", "Z kim rywalizuje albo kogo się boi?", "Gdzie ma wewnętrzne pęknięcie?", "Co daje swoim członkom?", "Kto naprawdę nią kieruje?", "Czego żąda od swoich członków?", "Jaki ma atut, którego nie mają inni?", "Jaką ma opinię na zewnątrz?"]}, {"category": "Przedmiot lub artefakt", "questions": ["Czym się wyróżnia na pierwszy rzut oka?", "Do czego służy albo służył?", "Skąd pochodzi?", "Jaką ma cenę albo wadę?", "Kto go szuka?", "Jaki wątek otwiera?", "Do kogo należał wcześniej?", "Co się dzieje, gdy użyć go niewłaściwie?", "Czego potrzebuje, żeby działać?", "Co mówią o nim plotki albo legendy?"]}, {"category": "Zdarzenie lub scena", "questions": ["Co właśnie się dzieje?", "Kto albo co to wywołało?", "Kogo dotyczy najbardziej?", "Co jest stawką?", "Co komplikuje sytuację?", "Jak się skończy, jeśli bohaterowie się nie włączą?", "Kto na tym zyskuje?", "Co jest pierwszym sygnałem, że coś się dzieje?", "Ile zostało czasu, zanim będzie za późno?", "Co zostanie po tym zdarzeniu?"]}, {"category": "Zagrożenie lub przeciwnik", "questions": ["Jaki jest pierwszy znak jego obecności?", "Co nim kieruje?", "Jak działa?", "Gdzie ma słaby punkt?", "Kto mu pomaga albo na nim korzysta?", "Co się stanie, gdy wygra?", "Czego się boi albo czego unika?", "Co już zniszczyło albo zabrało?", "Skąd przychodzi albo gdzie się kryje?", "Czy da się z nim negocjować i za jaką cenę?"]}, {"category": "Tajemnica lub trop", "questions": ["Czego dotyczy prawda?", "Kto ją zna?", "Dlaczego jest ukryta?", "Jaki ślad do niej prowadzi?", "Jaki fałszywy trop się z nią wiąże?", "Co się zmieni, gdy wyjdzie na jaw?", "Kto pilnuje, żeby nie wyszła na jaw?", "Od kiedy trwa?", "Kto już za nią zapłacił?", "Co bohaterowie już wiedzą, nie zdając sobie z tego sprawy?"]}, {"category": "Społeczność lub kultura", "questions": ["Z czego żyje?", "Co ceni najbardziej?", "Co jest tabu?", "Kto ma realną władzę?", "Jak traktuje obcych?", "Co ją teraz niepokoi?", "Co i jak świętuje?", "Z kim jest skłócona?", "Jak karze tych, którzy łamią zasady?", "Czego potrzebuje od świata zewnętrznego?"]}];

// Hasła: połączona lista I Ching × Lenormand, posortowana wg użyteczności (hasło + rdzeń znaczenia).
const oracleKeywords = [{"main": "Klucz", "core": "rozwiązanie, dostęp, odblokowanie, pewność"}, {"main": "Góra", "core": "przeszkoda, bezruch, opóźnienie, niewzruszoność"}, {"main": "Rozstaje", "core": "wybór, alternatywy, rozejście się dróg"}, {"main": "Wąż", "core": "pokusa, zdrada, kręta droga, przebiegłość, mądrość"}, {"main": "Kosa", "core": "nagłe cięcie, decyzja, przełom, niebezpieczeństwo"}, {"main": "Lis", "core": "spryt, podstęp, fałsz, praca na własny rachunek"}, {"main": "Studnia", "core": "źródło, zasób wspólny, głębia, zaniedbanie"}, {"main": "Jeździec", "core": "nadejście, wieść, gość, pośpiech"}, {"main": "Statek", "core": "podróż, obcość, handel, oddalenie"}, {"main": "Niedźwiedź", "core": "siła, władza, opiekun, zasoby, zachłanność"}, {"main": "Księga", "core": "sekret, wiedza, nauka, coś nieodkrytego"}, {"main": "Ugięta belka", "core": "przeciążenie, wyjątkowa sytuacja, struktura na granicy"}, {"main": "Zepsuta misa", "core": "odziedziczone zepsucie, naprawa błędów przeszłości"}, {"main": "Ogon tygrysa", "core": "ryzyko wobec silniejszego, etykieta, ostrożny krok"}, {"main": "Myszy", "core": "erozja, ubytek, kradzież, drobne straty, niepokój"}, {"main": "Kocioł", "core": "przemiana przez ogień, rytuał, uczta, alchemia"}, {"main": "Wieża", "core": "instytucja, dystans, wgląd z wysoka, samotność"}, {"main": "Trumna", "core": "koniec, zamknięcie, choroba, rozpad"}, {"main": "Dom", "core": "dom, rodzina, bezpieczeństwo, prywatność"}, {"main": "Drzewo", "core": "wzrost, zdrowie, korzenie, pochodzenie, czas"}, {"main": "Serce", "core": "uczucie, przyciąganie, wpływ, pasja"}, {"main": "Pies", "core": "przyjaciel, lojalność, sojusznik, wspólnota"}, {"main": "Krzyż", "core": "brzemię, cierpienie, obowiązek, wiara, próba"}, {"main": "Grom", "core": "wstrząs, przebudzenie, nagłe zdarzenie, strach"}, {"main": "Przepaść", "core": "niebezpieczeństwo, powtarzająca się pułapka, nurt"}, {"main": "Przed przeprawą", "core": "próg, niedokończone, ostatni krok przed celem"}, {"main": "Chmury", "core": "niejasność, zamęt, napięcie wiszące w powietrzu"}, {"main": "Rózga", "core": "konflikt, kara, spór, dyscyplina, powtarzanie"}, {"main": "Pierścień", "core": "umowa, sojusz, zobowiązanie, cykl"}, {"main": "Dziecko", "core": "początek, niedojrzałość, nauka, trudne narodziny"}, {"main": "Bukiet", "core": "dar, piękno, uprzejmość, zaproszenie, pozór"}, {"main": "List", "core": "wiadomość, dokument, zapis, dowód"}, {"main": "Ptaki", "core": "rozmowy, plotki, nerwowość, drobne przekroczenie"}, {"main": "Ogień", "core": "blask, widoczność, zależność od paliwa, przywiązanie"}, {"main": "Wojsko", "core": "zorganizowana siła, dowództwo, mobilizacja"}, {"main": "Zrzucona skóra", "core": "rewolucja, gwałtowna zmiana, porzucenie starego"}, {"main": "Słońce", "core": "sukces, jasność, energia, szczyt, rozkwit"}, {"main": "Ryby", "core": "bogactwo, handel, przepływ, niezależność"}, {"main": "Koniczyna", "core": "szczęście, krótka okazja, przypadek, spontaniczność"}, {"main": "Księżyc", "core": "uznanie, emocje, intuicja, cykl, noc"}, {"main": "Gwiazdy", "core": "nadzieja, kierunek, wizja, sieć powiązań"}, {"main": "Ogród", "core": "zgromadzenie, publiczność, społeczność, wydarzenie"}, {"main": "Bocian", "core": "zmiana, przeprowadzka, poprawa krok po kroku"}, {"main": "Kotwica", "core": "stabilność, trwanie, przywiązanie, utknięcie"}, {"main": "Zaćmienie", "core": "ukryty blask, przetrwanie złych czasów, maskowanie"}, {"main": "Lilie", "core": "spokój, cnota, dojrzałość, starość, skromność"}, {"main": "Powrót", "core": "nowy początek, zawrócenie, cykl"}, {"main": "Wiatr", "core": "łagodny, ale stały wpływ, przenikanie, rozkaz"}, {"main": "Rozdźwięk", "core": "polaryzacja, obcość, dwie strony patrzą inaczej"}, {"main": "Tama", "core": "powstrzymana siła, zgromadzony potencjał, zapasy"}, {"main": "Niebo", "core": "inicjatywa, aktywna siła, ojciec, władca"}, {"main": "Ziemia", "core": "przyjmowanie, podpora, matka, nośnik"}, {"main": "Szczęki", "core": "odżywianie, to, co przyjmujesz, mowa, utrzymanie"}, {"main": "Jezioro", "core": "radość, rozmowa, wymiana, przyjemność"}, {"main": "Odwrót", "core": "dystans, wycofanie, strategiczna ucieczka"}, {"main": "Entuzjazm", "core": "porywanie innych, mobilizacja, muzyka, zapał"}, {"main": "Zastój", "core": "blokada, brak porozumienia, zamknięte wrota"}, {"main": "Po przeprawie", "core": "dopełnienie, porządek, który zaczyna się sypać"}, {"main": "Panna młoda", "core": "podporządkowana rola, układ bez równowagi"}, {"main": "Pokój", "core": "harmonia, porozumienie, dobry czas"}, {"main": "Oczekiwanie", "core": "cierpliwość, przygotowanie, czekanie na moment"}, {"main": "Podążanie", "core": "dostosowanie, naśladowanie, iść za kimś"}, {"main": "Rozproszenie", "core": "rozwianie, rozpuszczenie sztywności, rozpad grupy"}, {"main": "Umiar", "core": "granice, zasady, miara, artykulacja"}, {"main": "Szczerość", "core": "wewnętrzna prawda, zaufanie, więź"}, {"main": "Przyrost", "core": "korzyść, pomnażanie, dobry moment do działania"}];

// Rzut na odchylenie, skala standardowa na k20.
const oracleDeviation = [
  { max: 3,  main: 'Znacznie dodatnie',    alt: 'znacznie w górę / dużo więcej / wyraźnie lepiej / tak, i…' },
  { max: 7,  main: 'Nieznacznie dodatnie', alt: 'lekko w górę / trochę więcej / trochę lepiej / tak' },
  { max: 13, main: 'Zerowe',               alt: 'standard / tak, ale… / nie, ale… / remis' },
  { max: 17, main: 'Nieznacznie ujemne',   alt: 'lekko w dół / trochę mniej / trochę gorzej / nie' },
  { max: 20, main: 'Znacznie ujemne',      alt: 'znacznie w dół / dużo mniej / wyraźnie gorzej / nie, i…' }
];

// Test sceny: odchylenie na k20 rzucone na początku sceny.
const oracleScene = [
  { max: 3,  main: 'Scena przerwana', alt: 'dzieje się coś innego: ?💥 Zdarzenie + odpowiedź' },
  { max: 7,  main: 'Scena zmieniona', alt: 'coś jest inaczej: wylosuj odpowiedź i zapytaj, co' },
  { max: 13, main: 'Scena zgodna z oczekiwaniem', alt: 'graj tak, jak planowałeś' },
  { max: 17, main: 'Scena zmieniona', alt: 'coś jest inaczej: wylosuj odpowiedź i zapytaj, co' },
  { max: 20, main: 'Scena przerwana', alt: 'dzieje się coś innego: ?💥 Zdarzenie + odpowiedź' }
];

// Abstrakty I Ching: ichingGrid[X-1][Y-1] = { n: numer chiński, words: [3 słowa] }.
const ichingGrid = [[{"n": 2, "words": ["Uległość", "Otwartość", "Poddanie"]}, {"n": 16, "words": ["Entuzjazm", "Radość", "Przygotowanie"]}, {"n": 8, "words": ["Jedność", "Sojusz", "Trzymanie się razem"]}, {"n": 45, "words": ["Wspólnota", "Zbiórka", "Gromadzenie"]}, {"n": 23, "words": ["Rozpad", "Redukcja", "Obdzieranie"]}, {"n": 35, "words": ["Postęp", "Awans", "Rozkwit"]}, {"n": 20, "words": ["Obserwacja", "Wgląd", "Kontemplacja"]}, {"n": 12, "words": ["Stagnacja", "Przeszkoda", "Zastój"]}], [{"n": 24, "words": ["Nowy początek", "Zawrócenie", "Powrót"]}, {"n": 51, "words": ["Przebudzenie", "Grom", "Wstrząs"]}, {"n": 3, "words": ["Trudny początek", "Kiełkowanie", "Początkowe trudności"]}, {"n": 17, "words": ["Dostosowanie", "Naśladowanie", "Podążanie"]}, {"n": 27, "words": ["Utrzymanie", "Kącik ust", "Pokarm"]}, {"n": 21, "words": ["Przełamanie", "Kara", "Przegryzanie"]}, {"n": 42, "words": ["Wzrost", "Korzyść", "Pomnażanie"]}, {"n": 25, "words": ["Spontaniczność", "Brak knucia", "Niewinność"]}], [{"n": 7, "words": ["Dyscyplina", "Wojsko", "Prowadzenie"]}, {"n": 40, "words": ["Uwolnienie", "Odwilż", "Rozwiązanie"]}, {"n": 29, "words": ["Niebezpieczeństwo", "Powtórne niebezpieczeństwo", "Przepaść"]}, {"n": 47, "words": ["Ograniczenie", "Wyczerpanie", "Uciążliwość"]}, {"n": 4, "words": ["Nauka", "Niedoświadczenie", "Młodzieńcza głupota"]}, {"n": 64, "words": ["Niedokończone", "Próg", "Jeszcze nieprzeprawiony"]}, {"n": 59, "words": ["Rozwianie", "Rozpad", "Rozproszenie"]}, {"n": 6, "words": ["Konflikt", "Proces", "Spór"]}], [{"n": 19, "words": ["Nadejście", "Opieka", "Zbliżanie"]}, {"n": 54, "words": ["Podporządkowana rola", "Ostrożność", "Wydawanie panny"]}, {"n": 60, "words": ["Umiar", "Ograniczenie", "Artykulacja"]}, {"n": 58, "words": ["Wymiana", "Otwartość", "Radość"]}, {"n": 41, "words": ["Oszczędność", "Strata", "Zmniejszanie"]}, {"n": 38, "words": ["Rozdźwięk", "Sprzeciw", "Polaryzacja"]}, {"n": 61, "words": ["Szczerość", "Więź", "Wewnętrzna prawda"]}, {"n": 10, "words": ["Ostrożny krok", "Postępowanie", "Stąpanie"]}], [{"n": 15, "words": ["Pokora", "Umiar", "Skromność"]}, {"n": 62, "words": ["Ostrożność", "Drobny błąd", "Małe przekroczenie"]}, {"n": 39, "words": ["Trudność", "Przeszkoda", "Utykanie"]}, {"n": 31, "words": ["Wzajemność", "Wpływ", "Oddziaływanie"]}, {"n": 52, "words": ["Trwanie w bezruchu", "Znieruchomienie", "Medytujący (Góra)"]}, {"n": 56, "words": ["Przejściowość", "Tułaczka", "Wędrowanie"]}, {"n": 53, "words": ["Powolny postęp", "Stopniowy rozwój", "Stopniowy postęp"]}, {"n": 33, "words": ["Dystans", "Odwrót", "Wycofanie"]}], [{"n": 36, "words": ["Cierpienie", "Ukryty blask", "Przyćmienie światła"]}, {"n": 55, "words": ["Pełnia", "Szczyt", "Obfitość"]}, {"n": 63, "words": ["Dopełnienie", "Porządek", "Już przeprawiony"]}, {"n": 49, "words": ["Przemiana", "Rewolucja", "Odzieranie ze skóry"]}, {"n": 22, "words": ["Elegancja", "Forma", "Zdobienie"]}, {"n": 30, "words": ["Jasność", "Przyleganie", "Blask"]}, {"n": 37, "words": ["Wspólnota", "Rodzina", "Domownicy"]}, {"n": 13, "words": ["Jedność", "Współdziałanie", "Zgoda ludzi"]}], [{"n": 46, "words": ["Awans", "Pięcie się w górę", "Wznoszenie"]}, {"n": 32, "words": ["Stałość", "Trwałość", "Wytrwałość"]}, {"n": 48, "words": ["Źródło", "Zasób", "Studnia"]}, {"n": 28, "words": ["Przeciążenie", "Nadmiar", "Wielkie przekroczenie"]}, {"n": 18, "words": ["Usuwanie zepsucia", "Naprawianie", "Naprawianie zniszczeń"]}, {"n": 50, "words": ["Ugotowanie", "Przemiana", "Kocioł"]}, {"n": 57, "words": ["Przenikanie", "Wiatr", "Łagodność"]}, {"n": 44, "words": ["Natknięcie się", "Pokusa", "Spotkanie"]}], [{"n": 11, "words": ["Harmonia", "Pokój", "Przenikanie"]}, {"n": 34, "words": ["Siła", "Dojrzałość", "Wielka moc"]}, {"n": 5, "words": ["Cierpliwość", "Przygotowanie", "Oczekiwanie"]}, {"n": 43, "words": ["Usunięcie", "Zdecydowanie", "Przełom"]}, {"n": 26, "words": ["Powściągliwość", "Potencjał", "Wielkie gromadzenie"]}, {"n": 14, "words": ["Obfitość", "Władanie", "Wielkie posiadanie"]}, {"n": 9, "words": ["Drobne ograniczenie", "Małe gromadzenie", "Ćwiczenie powściągliwości"]}, {"n": 1, "words": ["Twórcza moc", "Inicjatywa", "Siła"]}]];

// Tabela przemiany, metoda k88 (k8 dziesiątki, k8 jedności).
// max = górna granica wyniku k88, map = nowa wartość X lub Y dla kolumn 1–8 (null = bez zmian).
const ichingTransform = [
  { max: 43, map: null },
  { max: 54, map: [2, 1, 4, 3, 6, 5, 8, 7] },
  { max: 65, map: [3, 4, 1, 2, 7, 8, 5, 6] },
  { max: 76, map: [5, 6, 7, 8, 1, 2, 3, 4] },
  { max: 81, map: [4, 3, 2, 1, 8, 7, 6, 5] },
  { max: 84, map: [6, 5, 8, 7, 2, 1, 4, 3] },
  { max: 87, map: [7, 8, 5, 6, 3, 4, 1, 2] },
  { max: 88, map: [8, 7, 6, 5, 4, 3, 2, 1] }
];

function oracleRandInt(max) { return Math.floor(Math.random() * max) + 1; }

// Bez argumentu losuje rodzaj elementu (k8); z argumentem (1–8) pyta tylko o ten rodzaj.
function rollOracleQuestion(category) {
  const c = category || oracleRandInt(8), q = oracleRandInt(10);
  const cat = oracleQuestions[c - 1];
  const type = category ? `oracle-q-${category}` : 'oracle-question';
  const alt = category ? `k10: ${q}` : `${cat.category} · k8: ${c}, k10: ${q}`;
  return { main: cat.questions[q - 1], alternative: alt, type };
}

function rollOracleKeyword() {
  const k = oracleKeywords[Math.floor(Math.random() * oracleKeywords.length)];
  return { main: k.main, alternative: k.core, type: 'oracle-keyword' };
}

function rollOnK20Table(table, type) {
  const v = oracleRandInt(20);
  const row = table.find(r => v <= r.max);
  return { main: row.main, alternative: `${row.alt} · k20: ${v}`, type };
}

function rollOracleDeviation() { return rollOnK20Table(oracleDeviation, 'oracle-deviation'); }
function rollOracleScene() { return rollOnK20Table(oracleScene, 'oracle-scene'); }

function ichingTransformValue(value) {
  const roll = oracleRandInt(8) * 10 + oracleRandInt(8);
  const row = ichingTransform.find(r => roll <= r.max);
  return row.map ? row.map[value - 1] : value;
}

function ichingLabel(x, y) {
  const h = ichingGrid[x - 1][y - 1];
  return `${h.words.join(', ')} [${x},${y}]`;
}

// Heksagram z przemianą: górna linia – jak jest teraz, dolna – dokąd to zmierza.
function rollIching() {
  const x = oracleRandInt(8), y = oracleRandInt(8);
  const nx = ichingTransformValue(x), ny = ichingTransformValue(y);
  const h = ichingGrid[x - 1][y - 1];
  const alt = (nx === x && ny === y)
    ? `[${x},${y}] → bez zmian: sytuacja trwa`
    : `[${x},${y}] → zmierza ku: ${ichingLabel(nx, ny)}`;
  return { main: h.words.join(', '), alternative: alt, type: 'oracle-iching' };
}

// Sam heksagram, bez przemiany.
function rollIchingSingle() {
  const x = oracleRandInt(8), y = oracleRandInt(8);
  const h = ichingGrid[x - 1][y - 1];
  return { main: h.words.join(', '), alternative: `[${x},${y}] · heksagram nr ${h.n}`, type: 'oracle-iching-single' };
}

// Taktyka: taktyka (k10) i sposób (k8) w jednym wyniku, np. „podstęp, cudzymi rękami”.
function rollTactic() {
  const t = tactics[Math.floor(Math.random() * tactics.length)];
  const m = manners[Math.floor(Math.random() * manners.length)];
  return { main: `${t.main}, ${m}`, alternative: t.alternative, type: 'tactic' };
}
