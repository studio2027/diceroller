# 🎲 Generator rzutów kośćmi

Statyczna aplikacja (HTML + CSS + JS) do rzucania kośćmi z edytorem puli kości.
Działa na GitHub Pages oraz po otwarciu `index.html` bezpośrednio z dysku (`file://`).
Brak bundlera, Node'a i zależności.

## Struktura

```
index.html            szkielet HTML
css/style.css         wszystkie style
js/
  words.js            tabele słów (miejsca, przedmioty, postaci, rzeczowniki, czasowniki, abstrakty, konsekwencje, społeczności, frakcje, zjawiska)
  oracle.js           zestaw „Wyrocznia”: pytania, hasła, odchylenie, test sceny, I Ching
  dice-svg.js         generatory ikon SVG kości + render wyników słownych
  dice-registry.js    rejestr kości (diceRegistry), szablony kreatora, domyślna pula
  palette.js          paleta kolorów, tryb malowania, narzędzia kolorów
  pool.js             pula kości, edytor/kreator, przeciąganie, kolorowanie
  panels.js           tacki z wynikami: tworzenie, rzut, przerzut
  main.js             inicjalizacja aplikacji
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
Te kości zastępują 📦 Rzeczownik: stara kość jest nadal w kreatorze, ale nie ma jej w domyślnej puli ani w Mixie.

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
zjawisko – każda z równą szansą), a potem słowo; konsekwencje i stare rzeczowniki są poza Mixem.

## Zestaw „Wyrocznia”

Kości słowne z danymi w `js/oracle.js`:

| Kość | Ikona | Co losuje |
| --- | --- | --- |
| Pytanie | ❓ | losowy rodzaj elementu (k8) × pytanie (k10) |
| Pytanie: Miejsce, Osoba, Frakcja, Przedmiot, Zdarzenie, Zagrożenie, Tajemnica, Społeczność | 📍 👤 👥 🗝️ 💥 ⚔️ 🔍 🏘️ | pytanie (k10) tylko o wybrany rodzaj elementu |
| Hasło | 🔮 | jedno z 66 haseł (I Ching × Lenormand) z rdzeniem znaczenia |
| Odchylenie | ⚖️ | rzut na odchylenie, skala standardowa k20 (od „znacznie dodatnie” do „znacznie ujemne”) |
| Test sceny | 🎬 | k20 na start sceny: zgodna (8–13), zmieniona (4–7, 14–17), przerwana (1–3, 18–20) |
| I Ching | ☯️ | abstrakt [X,Y] (k8 × k8) z przemianą metodą k88, osobno dla X i Y |

Typowe użycie: Pytanie → Hasło (o co chodzi) → Odchylenie (w którą stronę i jak mocno).

Kości słowne mają emoji z podpisem (`iconText` + `iconCaption` w rejestrze); kości pytań mają przed emoji znak „?” (`iconPrefix`), a pełna nazwa pokazuje się po najechaniu kursorem.

## Wersjonowanie plików

Pliki CSS i JS są dołączane w `index.html` z parametrem `?v=…`. Po każdej zmianie podbij tę wartość we wszystkich tagach,
żeby przeglądarki po wdrożeniu na GitHub Pages pobrały nowe pliki zamiast starych z pamięci podręcznej.
