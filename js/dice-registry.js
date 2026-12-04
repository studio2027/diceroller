// Rejestr kości: definicje, szablony kreatora, domyślna pula i style kształtów.

function rollInt(max) { return String(Math.floor(Math.random() * max) + 1); }
function rollWord(table, explicitType = null) {
  const picked = table[Math.floor(Math.random() * table.length)];
  // Hasło z wariantami settingu: realny / fantasy / SF.
  const alternative = picked.real ? `${picked.real} / ${picked.fantasy} / ${picked.sf}` : picked.alternative;
  return { main: picked.main, alternative, type: explicitType };
}

// Mix: najpierw losuje tabelę (każda z równą szansą), potem słowo. Konsekwencje są poza Mixem.
const mixTypes = ['place', 'item', 'person', 'verb', 'abstract', 'community', 'faction', 'phenomenon'];

// Kości zbiorcze: losują jedno hasło z sumy haseł kilku tabel (każde hasło ma tę samą szansę),
// więc większe tabele wypadają częściej. Wynik ma typ tabeli źródłowej, tak jak w Mixie.
const unionDice = {
  'motive':   { emoji: '🎯', caption: 'Motyw',   label: 'Motyw',   sources: ['abstract', 'verb'] },
  'who':      { emoji: '🎭', caption: 'Kto?',    label: 'Kto?',    sources: ['person', 'faction', 'community'] },
  'concrete': { emoji: '🧱', caption: 'Konkret', label: 'Konkret', sources: ['place', 'item', 'person'] }
};
function wordTableFor(key) {
  return { place: places, item: items, person: people, verb: verbs, abstract: abstracts,
           community: communities, faction: factions, phenomenon: phenomena }[key];
}
function rollUnion(sources) {
  const total = sources.reduce((sum, k) => sum + wordTableFor(k).length, 0);
  let i = Math.floor(Math.random() * total);
  for (const k of sources) {
    const t = wordTableFor(k);
    if (i < t.length) {
      const e = t[i];
      const alternative = e.real ? `${e.real} / ${e.fantasy} / ${e.sf}` : e.alternative;
      return { main: e.main, alternative, type: k };
    }
    i -= t.length;
  }
}

// --- CENTRAL REGISTRY ---
const diceRegistry = {
  '3': {
    label: 'k3', color: '#8844aa', type: 'standard', roll: () => rollInt(3), styleBtn: 'border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; padding: 17px 22px; transform: rotate(-5deg);', styleChip: 'border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; padding: 10px 16px; transform: rotate(-5deg);'
  },
  '4': {
    label: 'k4', color: '#33aa55', type: 'svg', defaultSvgText: 'k4', roll: () => rollInt(4), renderSvg: generateK4Svg },
  '5': {
    label: 'k5', color: '#dd7733', type: 'standard', roll: () => rollInt(5), styleBtn: 'border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%; padding: 17px 22px; transform: rotate(5deg);', styleChip: 'border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%; padding: 10px 16px; transform: rotate(5deg);'
  },
  '6': {
    label: 'k6', color: '#3366cc', type: 'svg', defaultSvgText: 'k6', roll: () => rollInt(6), renderSvg: generateK6Svg
  },
  '6dots': {
    label: '', color: '#ffffff', type: 'svg', defaultSvgText: '', roll: () => rollInt(6), renderSvg: generateK6DotsSvg
  },
  'fudge': {
    label: '', color: '#ffffff', type: 'svg', defaultSvgText: 'F±', roll: () => ['-', ' ', '+'][Math.floor(Math.random() * 3)], renderSvg: generateFudgeSvg
  },
  'fudge-weak': {
    label: '', color: '#aaaaaa', type: 'svg', defaultSvgText: '1/6±', roll: () => ['-', ' ', ' ', ' ', ' ', '+'][Math.floor(Math.random() * 6)], renderSvg: generateFudgeSvg
  },
  'ed_bonus_1_6':   {
    label: '', color: '#057669', type: 'svg', defaultSvgText: '1/6+', roll: () => rollInt(6) <= 1 ? '+' : ' ', renderSvg: generateEarthdawnSvg
  },
  'ed_penalty_1_6': {
    label: '', color: '#c11d48', type: 'svg', defaultSvgText: '1/6-', roll: () => rollInt(6) <= 1 ? '−' : ' ', renderSvg: generateEarthdawnSvg
  },

  'fu': {
    label: '', color: '#1d4ed8', type: 'svg', defaultSvgText: 'FU', roll: () => rollInt(6), renderSvg: generateFuSvg
  },
  'ed_bonus': {
    label: '', color: '#2e8b57', type: 'svg', defaultSvgText: '1/3+', roll: () => rollInt(6) <= 2 ? '+' : ' ', renderSvg: generateEarthdawnSvg
  },
  'ed_penalty': {
    label: '', color: '#b22222', type: 'svg', defaultSvgText: '1/3-', roll: () => rollInt(6) <= 2 ? '−' : ' ', renderSvg: generateEarthdawnSvg
  },
  'ed_bonus_half': {
    label: '', color: '#10b981', type: 'svg', defaultSvgText: '1/2+', roll: () => rollInt(6) <= 3 ? '+' : ' ', renderSvg: generateEarthdawnSvg
  },
  'ed_penalty_half': {
    label: '', color: '#f43f5e', type: 'svg', defaultSvgText: '1/2-', roll: () => rollInt(6) <= 3 ? '−' : ' ', renderSvg: generateEarthdawnSvg
  },
  'ed_bonus_2_3': {
    label: '', color: '#059669', type: 'svg', defaultSvgText: '2/3+', roll: () => rollInt(6) <= 4 ? '+' : ' ', renderSvg: generateEarthdawnSvg
  },
  'ed_penalty_2_3': {
    label: '', color: '#e11d48', type: 'svg', defaultSvgText: '2/3-', roll: () => rollInt(6) <= 4 ? '−' : ' ', renderSvg: generateEarthdawnSvg
  },
  '7': { label: 'k7', color: '#8b6b4a', type: 'standard', roll: () => rollInt(7), styleBtn: 'border-radius: 50% 50% 50% 50% / 30% 30% 70% 70%; padding: 17px 22px; transform: rotate(-3deg);', styleChip: 'border-radius: 50% 50% 50% 50% / 30% 30% 70% 70%; padding: 10px 16px; transform: rotate(-3deg);' },
  '8': { label: 'k8', color: '#8844aa', type: 'svg', defaultSvgText: 'k8', roll: () => rollInt(8), renderSvg: generateK8Svg },
  '10': { label: 'k10', color: '#dd7733', type: 'svg', defaultSvgText: 'k10', roll: () => rollInt(10), renderSvg: generateK10Svg },
  '12': { label: 'k12', color: '#8844aa', type: 'standard', roll: () => rollInt(12), styleBtn: 'clip-path: polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%); border-radius: 0; padding: 17px 14px;', styleChip: 'clip-path:       polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%); border-radius: 0; padding: 8px 6px; min-width: 48px; min-height: 48px;' },
  '16': { label: 'k16', color: '#33aa55', type: 'standard', roll: () => rollInt(16), styleBtn: 'border-radius: 50% 50% 50% 50% / 70% 70% 30% 30%; padding: 17px 22px; transform: rotate(3deg);', styleChip: 'border-radius: 50% 50% 50% 50% / 70% 70% 30% 30%; padding: 8px 14px; transform: rotate(3deg);' },
  '20': { label: 'k20', color: '#cc3333', type: 'standard', roll: () => rollInt(20), styleBtn: 'clip-path: polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%); border-radius: 0; padding: 17px 14px;', styleChip: 'clip-path: polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%); border-radius: 0; padding: 8px 6px; min-width: 48px; min-height: 48px;' },
  '100': { label: 'k100', color: '#3366cc', type: 'standard', roll: () => rollInt(100), styleBtn: 'border-radius: 50% 50% 50% 50% / 60% 40% 60% 40%; padding: 17px 22px;', styleChip: 'border-radius: 50% 50% 50% 50% / 60% 40% 60% 40%; padding: 8px 14px;' },
  '1000': { label: 'k1000', color: '#8b6b4a', type: 'standard', roll: () => rollInt(1000), styleBtn: 'border-radius: 50% 50% 50% 50% / 40% 60% 40% 60%; padding: 17px 22px;', styleChip: 'border-radius: 50% 50% 50% 50% / 40% 60% 40% 60%; padding: 8px 14px;' },
  'range': { label: '0-9', color: '#dd7733', type: 'range', styleBtn: 'border-radius: 16px; padding: 15px 20px;', styleChip: 'border-radius: 12px; padding: 6px 10px;', roll: (item) => { const min = item.min ?? 0; const max = item.max ?? 9; const val = Math.floor(Math.random() * (max - min + 1)) + min; return (item.pad && item.pad > 1) ? String(val).padStart(item.pad, '0') : String(val); } },
  'verb': { label: '', color: '#c2632f', type: 'word', iconText: '🏃', iconCaption: 'Czasownik', wordTypeLabel: 'Czasownik', roll: () => rollWord(verbs, 'verb') },
  'abstract': { label: '', color: '#7a4fae', type: 'word', iconText: '💭', iconCaption: 'Abstrakt', wordTypeLabel: 'Abstrakt', roll: () => rollWord(abstracts, 'abstract') },
  'place': { label: '', color: '#1d6fa5', type: 'word', iconText: '📍', iconCaption: 'Miejsce', wordTypeLabel: 'Miejsce', roll: () => rollWord(places, 'place') },
  'condition': { label: '', color: '#6b4f3a', type: 'word', iconText: '🏚️', iconCaption: 'Stan miejsca', wordTypeLabel: 'Stan miejsca', roll: () => rollWord(conditions, 'condition') },
  'item': { label: '', color: '#8a6d1e', type: 'word', iconText: '🗝️', iconCaption: 'Przedmiot', wordTypeLabel: 'Przedmiot', roll: () => rollWord(items, 'item') },
  'person': { label: '', color: '#9d3b6b', type: 'word', iconText: '👤', iconCaption: 'Postać', wordTypeLabel: 'Postać', roll: () => rollWord(people, 'person') },
  'relation': { label: '', color: '#5b4a8a', type: 'word', iconText: '🔗', iconCaption: 'Powiązanie', wordTypeLabel: 'Powiązanie', roll: () => rollWord(relations, 'relation') },
  'tactic': { label: '', color: '#2f5d62', type: 'word', iconText: '🧭', iconCaption: 'Taktyka', wordTypeLabel: 'Taktyka', roll: () => rollWord(tactics, 'tactic') },
  'manner': { label: '', color: '#6b5a2e', type: 'word', iconText: '🎚️', iconCaption: 'Sposób', wordTypeLabel: 'Sposób', roll: () => rollWord(manners, 'manner') },
  'mood': { label: '', color: '#8a4b5c', type: 'word', iconText: '😐', iconCaption: 'Nastrój', wordTypeLabel: 'Nastrój', roll: () => rollWord(moods, 'mood') },
  'community': { label: '', color: '#2d6a4f', type: 'word', iconText: '🏘️', iconCaption: 'Społeczność', wordTypeLabel: 'Społeczność', roll: () => rollWord(communities, 'community') },
  'faction': { label: '', color: '#7c3a2d', type: 'word', iconText: '👥', iconCaption: 'Frakcja', wordTypeLabel: 'Frakcja', roll: () => rollWord(factions, 'faction') },
  'phenomenon': { label: '', color: '#0e7490', type: 'word', iconText: '🌀', iconCaption: 'Zjawisko', wordTypeLabel: 'Zjawisko', roll: () => rollWord(phenomena, 'phenomenon') },
  'consequence': { label: '', color: '#b91c1c', type: 'word', iconText: '⚠️', iconCaption: 'Konsekwencja', wordTypeLabel: 'Konsekwencja', roll: () => rollWord(consequences, 'consequence') },
  // Zestaw „Wyrocznia” (dane i losowania w js/oracle.js)
  'oracle-question':  { label: '', color: '#2f6f8f', type: 'word', iconText: '❓', iconCaption: 'Pytanie', wordTypeLabel: 'Pytanie', roll: () => rollOracleQuestion() },
  'oracle-keyword':   { label: '', color: '#8a5a1e', type: 'word', iconText: '🔮', iconCaption: 'Hasło', wordTypeLabel: 'Hasło', roll: () => rollOracleKeyword() },
  'oracle-deviation': { label: '', color: '#4b5563', type: 'word', iconText: '⚖️', iconCaption: 'Odchylenie', wordTypeLabel: 'Odchylenie', roll: () => rollOracleDeviation() },
  'oracle-scene':     { label: '', color: '#6d28d9', type: 'word', iconText: '🎬', iconCaption: 'Scena', wordTypeLabel: 'Test sceny', roll: () => rollOracleScene() },
  'oracle-iching-single': { label: '', color: '#9f1239', type: 'word', iconText: '☯️', iconCaption: 'Heksagram', wordTypeLabel: 'I Ching: heksagram', roll: () => rollIchingSingle() },
  'oracle-iching':    { label: '', color: '#6b0f2a', type: 'word', iconText: '☯️', iconCaption: 'Przemiana', wordTypeLabel: 'I Ching: przemiana', roll: () => rollIching() },
  'anyword': { label: '', color: '#4a4a70', type: 'word', iconText: '🔀', iconCaption: 'Dowolne', wordTypeLabel: '', roll: () => {
  const types = mixTypes;
  const type = types[Math.floor(Math.random() * types.length)];
  return diceRegistry[type].roll();
  }}
};

// Ikona kości zbiorczej to emoji tabel źródłowych połączone plusem, a podpowiedź pokazuje skład.
Object.entries(unionDice).forEach(([key, d]) => {
  const parts = d.sources.map(k => diceRegistry[k].iconText);
  const names = d.sources.map(k => diceRegistry[k].wordTypeLabel).join(' + ');
  diceRegistry[key] = {
    label: '', color: '#3f4a63', type: 'word', iconText: d.emoji, iconParts: parts, iconCaption: d.caption,
    wordTypeLabel: `${d.label} (${names})`, roll: () => rollUnion(d.sources)
  };
});

// Pytania zawężone do jednego rodzaju elementu (Miejsce, Osoba…), w kolejności oracleQuestions.
const oracleQuestionDice = [
  { emoji: '📍', short: 'Miejsce' },
  { emoji: '👤', short: 'Osoba' },
  { emoji: '👥', short: 'Frakcja' },
  { emoji: '🗝️', short: 'Przedmiot' },
  { emoji: '💥', short: 'Zdarzenie' },
  { emoji: '⚔️', short: 'Zagrożenie' },
  { emoji: '🔍', short: 'Tajemnica' },
  { emoji: '🏘️', short: 'Społeczność' }
];
oracleQuestionDice.forEach((d, i) => {
  diceRegistry[`oracle-q-${i + 1}`] = {
    label: '', color: '#2f6f8f', type: 'word', iconText: d.emoji, iconPrefix: '?', iconCaption: d.short,
    wordTypeLabel: `Pytanie: ${d.short}`, roll: () => rollOracleQuestion(i + 1)
  };
});
const oracleQuestionSlots = oracleQuestionDice.map((_, i) => ({ sides: `oracle-q-${i + 1}` }));

const initialCreatorTemplates = [
  { sides: '3' }, { sides: '4' }, { sides: '5' }, { sides: '6' }, { sides: '6dots' },
  { sides: 'fudge' }, { sides: 'fu' },
  
  { sides: 'fudge-weak' },
  { sides: 'ed_bonus_1_6' }, { sides: 'ed_penalty_1_6' },
  { sides: 'ed_bonus' }, { sides: 'ed_penalty' },
  { sides: 'ed_bonus_half' }, { sides: 'ed_penalty_half' },
  { sides: 'ed_bonus_2_3' }, { sides: 'ed_penalty_2_3' },
  { sides: '7' }, { sides: '8' }, { sides: '10' }, { sides: '12' }, { sides: '16' }, { sides: '20' }, { sides: '100' }, { sides: '1000' },
  { sides: 'range', min: 0, max: 9, label: '0-9' },
  { sides: 'range', min: 0, max: 99, label: '00-99', pad: 2, color: '#3366cc' },
  { sides: 'place' }, { sides: 'condition' }, { sides: 'item' }, { sides: 'person' }, { sides: 'mood' }, { sides: 'verb' }, { sides: 'abstract' }, { sides: 'community' }, { sides: 'faction' }, { sides: 'phenomenon' }, { sides: 'consequence' }, { sides: 'anyword' }, { sides: 'motive' }, { sides: 'who' }, { sides: 'concrete' }, { sides: 'relation' }, { sides: 'tactic' }, { sides: 'manner' },
  { sides: 'oracle-question' }, ...oracleQuestionSlots, { sides: 'oracle-keyword' }, { sides: 'oracle-deviation' }, { sides: 'oracle-scene' }, { sides: 'oracle-iching-single' }, { sides: 'oracle-iching' }
];

const initialActivePool = [
  { sides: '3' }, { sides: '4' }, { sides: '5' }, { sides: '6' }, { sides: '6dots' },
  { sides: '8' }, { sides: '10' }, { sides: '12' }, { sides: '20' }, { sides: '100' },
  { sides: 'place' }, { sides: 'condition' }, { sides: 'item' }, { sides: 'person' }, { sides: 'mood' }, { sides: 'verb' }, { sides: 'abstract' }, { sides: 'community' }, { sides: 'faction' }, { sides: 'phenomenon' }, { sides: 'consequence' }, { sides: 'anyword' }, { sides: 'motive' }, { sides: 'who' }, { sides: 'concrete' }, { sides: 'relation' }, { sides: 'tactic' }, { sides: 'manner' },
  { sides: 'oracle-question' }, ...oracleQuestionSlots, { sides: 'oracle-deviation' }, { sides: 'oracle-scene' }, { sides: 'oracle-iching-single' }, { sides: 'oracle-iching' },
  { sides: 'fudge' }, { sides: 'fu' }, { sides: 'ed_bonus' }, { sides: 'ed_penalty' },
  { sides: 'ed_bonus_half' }, { sides: 'ed_penalty_half' }, { sides: 'ed_bonus_2_3' }, { sides: 'ed_penalty_2_3' }
];

function injectDiceStyles() {
  let css = '';
  for (const [id, config] of Object.entries(diceRegistry)) {
     if (config.styleBtn) css += `.dice-btn[data-dice="${id}"] { ${config.styleBtn} }\n`;
     if (config.styleChip) css += `.panel-output .roll-chip[data-dice="${id}"] { ${config.styleChip} }\n`;
  }
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
}
