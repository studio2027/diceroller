# 🎲 Generator rzutów kośćmi

Statyczna aplikacja (HTML + CSS + JS) do rzucania kośćmi z edytorem puli kości.
Działa na GitHub Pages oraz po otwarciu `index.html` bezpośrednio z dysku (`file://`).
Brak bundlera, Node'a i zależności.

## Struktura

```
index.html            szkielet HTML
tabele.html           strona „Tabele i opisy kości”
css/style.css         style aplikacji
css/tabele.css        style strony z tabelami
js/
  words.js            tabele słów (miejsca, przedmioty, postaci, czasowniki, abstrakty, konsekwencje, społeczności, frakcje, zjawiska, powiązania)
  oracle.js           zestaw „Wyrocznia”: pytania, hasła, odchylenie, test sceny, I Ching
  dice-svg.js         generatory ikon SVG kości + render wyników słownych
  dice-registry.js    rejestr kości (diceRegistry), szablony kreatora, domyślna pula
  palette.js          paleta kolorów, tryb malowania, narzędzia kolorów
  pool.js             pula kości, edytor/kreator, przeciąganie, kolorowanie
  panels.js           tacki z wynikami: tworzenie, rzut, przerzut
  main.js             inicjalizacja aplikacji
  tabele.js           buduje stronę z tabelami z danych powyżej
```

## Ważne

- Skrypty są **klasycznymi** `<script src>` (nie modułami ES) — dzięki temu działają przez `file://`.
  Współdzielą globalny zakres, więc **kolejność w `index.html` ma znaczenie**
  (od najbardziej podstawowych do `main.js`, który uruchamia aplikację).
- Chcesz dodać nową kość? Dodaj wpis do `diceRegistry` w `js/dice-registry.js`
  (i ewentualnie do `initialCreatorTemplates` / `initialActivePool`).
  Dla kości SVG dopisz generator w `js/dice-svg.js`.
- Chcesz dodać nowe słowa? Edytuj `js/words.js`.

## Miejsca, przedmioty i postaci

Trzy kości odpowiedzi po 100 haseł (k100), dane w `js/words.js`, ułożone w grupach po 10:

- 📍 Miejsce – tylko miejsca w skali sceny, do których można wejść (most, piwnica, karczma, krypta, wrak…)
- 🗝️ Przedmiot – narzędzia, broń, pojemniki, dokumenty, wartości, ubiór, ślady, substancje, mechanizmy…
- 👤 Postać – role, a nie zawody z jednej epoki (strażnik, przemytnik, uczony, kapłan…) oraz istoty

Hasła zależne od settingu mają warianty realny / fantasy / SF, np. „stacja – dworzec / stacja dyliżansów / terminal promów”.
Te kości zastąpiły dawną kość 📦 Rzeczownik (usuniętą; jej hasła są w nowych tabelach albo pominięte celowo – pogoda, skala świata, zbyt ogólne).

## Nastrój

😐 Nastrój – nastrój NPC, 36 haseł (k6×k6) jako rzeczowniki (pasują do każdej płci), z opisem zachowania i zaczepem,
np. „wstyd – czerwieni się, zmienia temat; co ukrywa?”. 6 haseł to silne emocje, więc skrajny nastrój wypada w ok. 1/6 rzutów.
Nie wchodzi do 🔀 Dowolne.

## Stan miejsca

🏚️ Stan miejsca – 36 haseł (k6×k6), w jakim stanie jest miejsce, z krótkim szczegółem i zaczepem, np. „opuszczone niedawno –
jedzenie jeszcze na stole; co ich wypłoszyło?”. 24 hasła to zwykła scenografia, 12 to stany nietypowe, więc ok. 1/3 rzutów
daje coś niezwykłego. Nie wchodzi do 🔀 Dowolne.

## Społeczności i frakcje

Dwie kości odpowiedzi, po 36 haseł (kolejność k6×k6), dane w `js/words.js`:

- 🏘️ Społeczność – gdzie i jak ludzie żyją razem (wioska, kamienica, załoga statku, fandom…)
- 👥 Frakcja – grupa zorganizowana wokół celu (gildia, przemytnicy, tajna policja, rebelianci…)

Mają te same emoji co kości pytań ?🏘️ i ?👥, tylko bez znaku „?”.

## Zjawiska

🌀 Zjawisko – 48 zjawisk w skali sceny, bez pogody (kolejność k8×k6), np. przeciąg, echo, zapadlisko, skażenie.
Hasła zależne od settingu mają zamiast jednej alternatywy trzy warianty: `real` / `fantasy` / `sf`
(np. „zjawa – przywidzenie / duch / hologram”); wynik pokazuje wszystkie trzy.

🔀 Dowolne (Mix) losuje najpierw tabelę (miejsce, przedmiot, postać, czasownik, abstrakt, społeczność, frakcja,
zjawisko – każda z równą szansą), a potem słowo; konsekwencje są poza Mixem.

## Powiązanie

🔗 Powiązanie – kim jedna postać jest dla drugiej (bohatera albo NPC). 36 haseł (k6×k6); zamiast alternatywy każde hasło ma krótki opis
z kilkoma możliwymi kontekstami, np. „sąsiad – widzi, kto przychodzi i wychodzi; plotkarz, świadek, pomocna dłoń
albo intruz”. Nie wchodzi do 🔀 Dowolne.

## Taktyka i Sposób

Dwie osobne kości o tym, jak ktoś działa tu i teraz (NPC, frakcja, złoczyńca); dane w `js/words.js` (`tactics`, `manners`):

- 🧭 Taktyka (k10): obserwacja, dociekanie, konfrontacja, zastraszenie, negocjacja, zjednanie, podstęp, sabotaż,
  szukanie pomocy, wycofanie – z opisem, na czym polega.
- 🎚️ Sposób (k8): ostrożnie, brawurowo, w sekrecie, publicznie, cudzymi rękami, po przygotowaniu, bez skrupułów, uczciwie.

## Kości zbiorcze

Losują jedno hasło z sumy haseł kilku tabel (każde hasło ma tę samą szansę, więc większe tabele wypadają częściej);
wynik pokazuje tabelę źródłową. Ikona to emoji tabel źródłowych połączone plusem (np. 💭+🏃) z podpisem,
a podpowiedź po najechaniu kursorem pokazuje skład. Definicje w stałej `unionDice` w `js/dice-registry.js`:

| Kość | Zbiór | Haseł |
| --- | --- | --- |
| 🎯 Motyw | Abstrakt + Czasownik | 164 |
| 🎭 Kto? | Postać + Frakcja + Społeczność | 172 |
| 🧱 Konkret | Miejsce + Przedmiot + Postać | 300 |

## Zestaw „Wyrocznia”

Kości słowne z danymi w `js/oracle.js`:

| Kość | Ikona | Co losuje |
| --- | --- | --- |
| Pytanie | ❓ | losowy rodzaj elementu (k8) × pytanie (k10) |
| Pytanie: Miejsce, Osoba, Frakcja, Przedmiot, Zdarzenie, Zagrożenie, Tajemnica, Społeczność | 📍 👤 👥 🗝️ 💥 ⚔️ 🔍 🏘️ | pytanie (k10) tylko o wybrany rodzaj elementu |
| Hasło | 🔮 | jedno z 66 haseł (I Ching × Lenormand) z rdzeniem znaczenia; tylko w kreatorze, poza domyślną pulą |
| Odchylenie | ⚖️ | rzut na odchylenie, skala standardowa k20 (od „znacznie dodatnie” do „znacznie ujemne”) |
| Test sceny | 🎬 | k20 na start sceny: zgodna (8–13), zmieniona (4–7, 14–17), przerwana (1–3, 18–20) |
| I Ching: heksagram | ☯️ Heksagram | jeden abstrakt [X,Y] (k8 × k8) bez przemiany |
| I Ching: przemiana | ☯️ Przemiana | abstrakt [X,Y] i to, w co się zmienia (k88 osobno dla X i Y); dolna linia: „→ zmierza ku: …” albo „→ bez zmian: sytuacja trwa” |

Typowe użycie: Pytanie → Hasło (o co chodzi) → Odchylenie (w którą stronę i jak mocno).

Kości słowne mają emoji z podpisem (`iconText` + `iconCaption` w rejestrze); kości pytań mają przed emoji znak „?” (`iconPrefix`), a pełna nazwa pokazuje się po najechaniu kursorem.

## Strona „Instrukcja i tabele”

`tabele.html` (link „📖 instrukcja i tabele” na stronie głównej) to instrukcja: obsługa aplikacji, opis kości z symbolami
(F±, FU, kości premii i kary), kości wyroczni, zestawy kości na tackach i treść wszystkich kości słownych.
Strona buduje się w `js/tabele.js` z tych samych plików danych co aplikacja, więc nie trzeba jej osobno aktualizować.
Lista tabel w Mixie jest w stałej `mixTypes` w `js/dice-registry.js`.

## Wersjonowanie plików

Pliki CSS i JS są dołączane w `index.html` z parametrem `?v=…`. Po każdej zmianie podbij tę wartość we wszystkich tagach,
żeby przeglądarki po wdrożeniu na GitHub Pages pobrały nowe pliki zamiast starych z pamięci podręcznej.
