// Strona „Tabele i opisy kości”: buduje treść z tych samych danych co aplikacja
// (js/words.js, js/oracle.js, js/dice-registry.js).

// Odmiana: 1 hasło, 2–4 hasła (poza 12–14), reszta haseł.
function hasel(n) {
  if (n === 1) return '1 hasło';
  const d = n % 10, dd = n % 100;
  return `${n} ${d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? 'hasła' : 'haseł'}`;
}

function esc(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

// Ikona kości tak, jak w aplikacji: kolor, emoji i ewentualny prefiks „?”.
function badge(key) {
  const c = diceRegistry[key];
  if (!c) return '';
  if (c.type !== 'word') {
    const text = key === '6dots' ? '⚅' : (c.label || c.defaultSvgText || key);
    const dark = ['#ffffff', '#aaaaaa'].includes(c.color);
    return `<span class="badge" style="background:${c.color};color:${dark ? '#1a1a2a' : '#fff'}">${esc(text)}</span>`;
  }
  const icon = c.iconParts ? c.iconParts.join('+') : `${esc(c.iconPrefix || '')}${c.iconText || ''}`;
  return `<span class="badge" style="background:${c.color}">${icon}</span>`;
}

// Numeracja wierszy zależna od wielkości tabeli, tak żeby dało się rzucać kośćmi papierowymi.
function diceScheme(n) {
  if (n === 100) return { label: 'k100', num: i => String(i + 1) };
  if (n === 64) return { label: 'k8×k8', num: i => `${Math.floor(i / 8) + 1}${(i % 8) + 1}` };
  if (n === 48) return { label: 'k8×k6', num: i => `${Math.floor(i / 6) + 1}${(i % 6) + 1}` };
  if (n === 36) return { label: 'k6×k6', num: i => `${Math.floor(i / 6) + 1}${(i % 6) + 1}` };
  if (n === 8) return { label: 'k8', num: i => String(i + 1) };
  return { label: `1–${n}`, num: i => String(i + 1) };
}

function variantsHtml(entry) {
  if (entry.real) {
    return `<span class="v"><span class="tag real">realny</span>${esc(entry.real)}</span>` +
           `<span class="v"><span class="tag fantasy">fantasy</span>${esc(entry.fantasy)}</span>` +
           `<span class="v"><span class="tag sf">SF</span>${esc(entry.sf)}</span>`;
  }
  return esc(entry.alternative || '');
}

function wordTable(table, firstHeader, secondHeader = 'Alternatywa albo warianty') {
  const s = diceScheme(table.length);
  const rows = table.map((e, i) => `<tr><td class="num">${s.num(i)}</td><td class="main">${esc(e.main)}</td><td>${variantsHtml(e)}</td></tr>`).join('');
  return `<table><thead><tr><th>${s.label}</th><th>${esc(firstHeader)}</th><th>${esc(secondHeader)}</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function section(id, key, title, metaText, bodyHtml) {
  return `<h3 id="${id}">${badge(key)}<span>${esc(title)} <span class="meta">${esc(metaText)}</span></span></h3>${bodyHtml}`;
}

function rangeRows(table) {
  let from = 1;
  return table.map(r => {
    const range = from === r.max ? `${r.max}` : `${from}–${r.max}`;
    from = r.max + 1;
    return { range, ...r };
  });
}

// --- Kości nietypowe ---
const special = [];

special.push(section('pytania', 'oracle-question', 'Pytania', `8 rodzajów × ${oracleQuestions[0].questions.length} pytań`,
  `<p>Kości pytań nie dają odpowiedzi, tylko podpowiadają, <em>o co zapytać</em> wyrocznię. ❓ Pytanie losuje rodzaj elementu (k8)
   i pytanie (k${oracleQuestions[0].questions.length}); kości ze znakiem „?” (np. ?👤 Osoba) losują pytanie tylko o wybrany rodzaj.
   Odpowiedź losujesz potem kością odpowiedzi.</p>` +
  oracleQuestions.map((cat, i) => {
    const key = `oracle-q-${i + 1}`;
    return `<details><summary>${badge(key)} ${i + 1}. ${esc(cat.category)}</summary><ol class="qs">${cat.questions.map(q => `<li>${esc(q)}</li>`).join('')}</ol></details>`;
  }).join('')));

special.push(section('odchylenie', 'oracle-deviation', 'Odchylenie', 'k20, skala standardowa',
  `<p>Najpierw ustal <strong>standard</strong>: najbardziej oczekiwany wariant tego, co chcesz ustalić (ilość, jakość, reakcja, pogoda…).
   Rzut mówi, o ile wynik odbiega od standardu. Wynik zerowy nie znaczy „nic się nie dzieje”, tylko „dzieje się to, czego można się spodziewać”.
   Działa też jako wyrocznia tak/nie.</p>` +
  `<table><thead><tr><th>k20</th><th>Odchylenie</th><th>Znaczenie</th></tr></thead><tbody>` +
  rangeRows(oracleDeviation).map(r => `<tr><td class="num">${r.range}</td><td class="main">${esc(r.main)}</td><td>${esc(r.alt)}</td></tr>`).join('') +
  `</tbody></table>`));

special.push(section('test-sceny', 'oracle-scene', 'Test sceny', 'k20 na początku sceny',
  `<p>Rzuć na początku sceny, żeby sprawdzić, czy idzie zgodnie z planem. Scena zmieniona: rzuć kość odpowiedzi i zapytaj, co jest inaczej.
   Scena przerwana: dzieje się coś innego – wylosuj pytanie o zdarzenie i odpowiedź.</p>` +
  `<table><thead><tr><th>k20</th><th>Wynik</th><th>Co robić</th></tr></thead><tbody>` +
  rangeRows(oracleScene).map(r => `<tr><td class="num">${r.range}</td><td class="main">${esc(r.main)}</td><td>${esc(r.alt)}</td></tr>`).join('') +
  `</tbody></table>`));

special.push(section('i-ching', 'oracle-iching-single', 'I Ching: heksagram i przemiana', 'dwie kości: ☯️ Heksagram i ☯️ Przemiana',
  `<p><strong>☯️ Heksagram</strong> losuje jeden heksagram: rzut k8 na X i k8 na Y daje pole [X,Y] w tabeli niżej
   (liczba przy nazwie to numer w tradycyjnej numeracji I Ching). Trzy słowa opisują sytuację.</p>
   <p><strong>☯️ Przemiana</strong> robi to samo, a potem osobno dla X i dla Y rzuca k88 (k8 na dziesiątki, k8 na jedności)
   i sprawdza w tabeli przemiany, czy liczba się zmienia. Górna linia wyniku to <em>jak jest teraz</em>,
   dolna to <em>dokąd to zmierza</em>, np. „[3,5] → zmierza ku: Rozwianie, Rozpad, Rozproszenie [3,7]”.
   W około 18% rzutów nic się nie zmienia: „→ bez zmian: sytuacja trwa”.</p>` +
  `<table><thead><tr><th>k88</th>${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<th>${n}</th>`).join('')}</tr></thead><tbody>` +
  (() => { let from = 11; return ichingTransform.map(r => { const range = from === r.max ? `${r.max}` : `${from}–${r.max}`; from = r.max + 1;
    return `<tr><td class="num">${range}</td>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<td>${r.map ? r.map[i] : 'bz.'}</td>`).join('')}</tr>`; }).join(''); })() +
  `</tbody></table><p class="meta">Kolumna to obecna wartość X albo Y, „bz.” – bez zmian.</p>` +
  `<details><summary>Tabela heksagramów [X,Y]</summary><table class="grid8"><thead><tr><th>X\\Y</th>${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<th>${n}</th>`).join('')}</tr></thead><tbody>` +
  ichingGrid.map((row, x) => `<tr><td class="num">${x + 1}</td>${row.map(h => `<td><small>${h.n}</small><br>${h.words.map(esc).join('<br>')}</td>`).join('')}</tr>`).join('') +
  `</tbody></table></details>`));

special.push(section('haslo', 'oracle-keyword', 'Hasło', `${hasel(oracleKeywords.length)} I Ching × Lenormand – tylko w kreatorze`,
  `<p>Obraz-symbol z gotowym znaczeniem (rdzeniem). Działa podobnie jak para kości Dowolne + Abstrakt, ale połączenie obrazu i znaczenia jest stałe. Nie ma jej w domyślnej puli – dodasz ją z kreatora.</p>` +
  `<details><summary>Pokaż wszystkie hasła</summary>${wordTable(oracleKeywords.map(k => ({ main: k.main, alternative: k.core })), 'Hasło', 'Rdzeń znaczenia')}</details>`));

special.push(section('dowolne', 'anyword', 'Dowolne', `${mixTypes.length} tabel`,
  `<p>Najpierw losuje tabelę – każda ma równą szansę, niezależnie od liczby haseł – a potem słowo z tej tabeli.
   Wynik pokazuje, z której tabeli pochodzi. Losuje z: ${mixTypes.map(k => `${badge(k)} ${esc(diceRegistry[k].wordTypeLabel)}`).join(', ')}.
   Konsekwencji nie losuje.</p>`));

const tableNames = { place: 'Miejsce', item: 'Przedmiot', person: 'Postać', verb: 'Czasownik', abstract: 'Abstrakt',
  community: 'Społeczność', faction: 'Frakcja', phenomenon: 'Zjawisko' };
special.push(Object.entries(unionDice).map(([key, d]) => {
  const total = d.sources.reduce((sum, k) => sum + wordTableFor(k).length, 0);
  const parts = d.sources.map(k => {
    const n = wordTableFor(k).length;
    return `${badge(k)} ${esc(tableNames[k])} (${hasel(n)}, ok. ${Math.round(100 * n / total)}%)`;
  }).join(', ');
  return section(`zbiorcza-${key}`, key, d.label, `kość zbiorcza, ${hasel(total)}`,
    `<p>Losuje jedno hasło z sumy haseł kilku tabel – każde hasło ma tę samą szansę, więc większe tabele wypadają częściej.
     Wynik pokazuje, z której tabeli pochodzi. Zbiór: ${parts}.</p>`);
}).join(''));

special.push(section('konsekwencje', 'consequence', 'Konsekwencja', '8 aspektów',
  `<p>Kość do testów, nie do wyroczni: mówi, <em>czego dotyczy</em> skutek porażki albo sukcesu.</p>` +
  wordTable(consequences, 'Aspekt', 'Co obejmuje')));

document.getElementById('special').innerHTML = special.join('');

// --- Kości z cyframi i symbolami ---
const numeric = [];
numeric.push(section('liczbowe', '6dots', 'Kości liczbowe', 'co nie jest oczywiste',
  `<p>${badge('6dots')} to k6 z oczkami zamiast cyfry. Tylko w kreatorze są k7, k16, k1000 i kości „od–do”:
   gotowe 0–9 i 00–99 (k100 liczona od 00) albo własny zakres z pola „kość od–do” w edytorze puli.</p>`));
numeric.push(section('fudge', 'fudge', 'F± (kość Fudge / FATE)', 'minus, puste, plus – po 1/3',
  `<p>Każdy wynik ma tę samą szansę: <strong>−</strong> (−1), <strong>puste</strong> (0) albo <strong>+</strong> (+1).
   Zwykle rzuca się czterema naraz i sumuje: wynik od −4 do +4, najczęściej 0. W kreatorze jest też
   ${badge('fudge-weak')} – słabsza wersja: minus i plus po 1/6, puste w 4/6 rzutów.</p>`));
numeric.push(section('fu', 'fu', 'FU', 'k6 jako wyrocznia tak/nie',
  `<p>Rzut k6, który od razu pokazuje odpowiedź wyroczni w stylu gry FU. Najpierw zadaj pytanie tak/nie, potem rzuć.</p>
   <table><thead><tr><th>k6</th><th>Odpowiedź</th></tr></thead><tbody>` +
  [6, 5, 4, 3, 2, 1].map(n => `<tr><td class="num">${n}</td><td class="main">${esc(fuMap[n].main)}</td></tr>`).join('') +
  `</tbody></table><p class="meta">„i…” wzmacnia odpowiedź (dzieje się coś jeszcze w tę samą stronę), „ale…” dodaje komplikację.
   Działa podobnie jak ⚖️ Odchylenie, tylko na k6 i bez kroku „standard”.</p>`));
const bonusDice = [['ed_bonus_1_6', 'ed_penalty_1_6', '1 na k6', '≈17%'], ['ed_bonus', 'ed_penalty', '1–2 na k6', '≈33%'],
  ['ed_bonus_half', 'ed_penalty_half', '1–3 na k6', '50%'], ['ed_bonus_2_3', 'ed_penalty_2_3', '1–4 na k6', '≈67%']];
numeric.push(section('premie', 'ed_bonus', 'Kości premii i kary', '1/6+ … 2/3−',
  `<p>Pokazują <strong>+</strong> (premia) albo <strong>−</strong> (kara) z podaną szansą, a w pozostałych rzutach są puste.
   Liczba na kości to szansa: „1/3+” daje plus w co trzecim rzucie. Rzucasz je obok zwykłego testu,
   gdy okoliczności mogą, ale nie muszą pomóc albo przeszkodzić – np. dobry sprzęt to kość premii, mgła to kość kary.
   Ile znaczy plus albo minus (+1, dodatkowa kość, przesunięcie o stopień), ustalasz według swoich zasad.</p>
   <table><thead><tr><th>Premia</th><th>Kara</th><th>Plus/minus, gdy na k6 wypadnie</th><th>Szansa</th></tr></thead><tbody>` +
  bonusDice.map(([b, p, when, chance]) => `<tr><td>${badge(b)}</td><td>${badge(p)}</td><td>${when}</td><td>${chance}</td></tr>`).join('') +
  `</tbody></table><p class="meta">Kości 1/6+ i 1/6− są tylko w kreatorze.</p>`));
document.getElementById('numeric').innerHTML = numeric.join('');

// --- Zestawy kości na tackach ---
const combos = [
  [['verb', 'abstract'], 'Co się dzieje i po co?', 'Klasyczna para „działanie + temat”, najbardziej uniwersalna.', 'zdradzić + dług'],
  [['person', 'abstract'], 'Kto i czego chce?', 'NPC na szybko z motywacją.', 'przemytnik + zemsta'],
  [['place', 'phenomenon'], 'Jak wygląda scena?', 'Miejsce i to, co w nim zwraca uwagę.', 'most + mgła, krypta + przeciąg'],
  [['community', 'phenomenon'], 'Gdzie jest problem?', 'Gotowy zaczep przygody.', 'osada rybacka + zaraza'],
  [['oracle-iching', 'oracle-deviation'], 'Dokąd to zmierza i jak mocno?', 'Kierunek z I Ching, siła z odchylenia.', 'Rozkwit → Stagnacja, nieznacznie ujemne'],
  [['person', 'verb', 'item'], 'Co się wydarzyło?', 'Zdarzenie albo zaczep sceny.', 'kapłan ukrywa list'],
  [['faction', 'verb', 'abstract'], 'Co knuje frakcja?', 'Plotka albo ruch frakcji między sesjami.', 'gildia przejmuje władzę'],
  [['place', 'person', 'item'], 'Zalążek przygody', 'Gdzie, kto, co.', 'latarnia, wdowa, klucz'],
  [['person', 'relation', 'abstract'], 'Kim jest dla kogoś i czego chce?', 'NPC z powiązaniem i motywacją.', 'przemytnik, wspólna przeszłość, zemsta'],
  [['faction', 'motive', 'tactic'], 'Co frakcja robi i jak?', 'Ruch frakcji: cel i sposób działania.', 'sekta, władza, sabotaż w sekrecie']
];
document.getElementById('combos').innerHTML = `<table><thead><tr><th>Kości</th><th>Odpowiada na</th><th>Przykład</th></tr></thead><tbody>` +
  combos.map(([keys, q, note, ex]) => `<tr><td>${keys.map(k => `<span style="white-space:nowrap">${badge(k)} ${esc(diceRegistry[k].wordTypeLabel)}</span>`).join('<br>')}</td><td><strong>${esc(q)}</strong><br><span class="meta">${esc(note)}</span></td><td>${esc(ex)}</td></tr>`).join('') +
  `</tbody></table>`;

// --- Tabele odpowiedzi ---
const answerTables = [
  ['miejsce', 'place', 'Miejsce', places, 'tylko miejsca w skali sceny'],
  ['przedmiot', 'item', 'Przedmiot', items, ''],
  ['postac', 'person', 'Postać', people, 'role i istoty'],
  ['czasownik', 'verb', 'Czasownik', verbs, ''],
  ['abstrakt', 'abstract', 'Abstrakt', abstracts, 'alternatywa to przewrotka'],
  ['spolecznosc', 'community', 'Społeczność', communities, ''],
  ['frakcja', 'faction', 'Frakcja', factions, ''],
  ['zjawisko', 'phenomenon', 'Zjawisko', phenomena, 'w skali sceny, bez pogody'],
  ['powiazanie', 'relation', 'Powiązanie', relations, 'kim jedna postać jest dla drugiej – bohatera albo NPC; „tamten” to ta druga', 'Opis']
];

const tacticSection = section('taktyka', 'tactic', 'Taktyka', `taktyka k${tactics.length} + sposób k${manners.length}, ${tactics.length * manners.length} kombinacji`,
  `<p>Jak ktoś działa tu i teraz – NPC, frakcja, złoczyńca. Jeden rzut daje taktykę i sposób, np. „podstęp, cudzymi rękami”.
   Cel na dłuższą metę podpowiada raczej 🎯 Motyw.</p>
   <details><summary>Pokaż tabele</summary>
   <table><thead><tr><th>k${tactics.length}</th><th>Taktyka</th><th>Na czym polega</th></tr></thead><tbody>` +
  tactics.map((t, i) => `<tr><td class="num">${i + 1}</td><td class="main">${esc(t.main)}</td><td>${esc(t.alternative)}</td></tr>`).join('') +
  `</tbody></table><table><thead><tr><th>k${manners.length}</th><th>Sposób</th></tr></thead><tbody>` +
  manners.map((m, i) => `<tr><td class="num">${i + 1}</td><td class="main">${esc(m)}</td></tr>`).join('') +
  `</tbody></table></details>`);

document.getElementById('tables').innerHTML = answerTables.map(([id, key, title, data, note, secondHeader]) => {
  const s = diceScheme(data.length);
  const meta = `${hasel(data.length)}, ${s.label}${note ? ' – ' + note : ''}`;
  return section(id, key, title, meta, `<details><summary>Pokaż tabelę</summary>${wordTable(data, title, secondHeader)}</details>`);
}).join('') + tacticSection;

// --- Spis treści ---
document.getElementById('toc').innerHTML = [...document.querySelectorAll('h3[id]')]
  .map(h => `<a href="#${h.id}">${h.querySelector('.badge')?.outerHTML || ''} ${esc(h.querySelector('span:last-child').firstChild.textContent.trim())}</a>`)
  .join('');
