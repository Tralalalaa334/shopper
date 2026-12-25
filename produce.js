/*
 * "Fruit and vegetables", a step of the order. Is there a separate vegetable
 * delivery this week? Yes: offer to clear the vegetables from the list. No:
 * offer common ones to add. Then the same for fruit.
 */

const KILO = ['ק״ג', 'kg'];
// value, Hebrew, English, sold by weight, other ways to write it.
const VEGETABLES = [
  ['cucumber', 'מלפפון', 'Cucumber', true, 'מלפפונים, cucumbers'],
  ['tomato', 'עגבנייה', 'Tomato', true, 'עגבניה, עגבניות, עגבנייות, tomatoes'],
  ['pepper', 'גמבה', 'Red pepper', true, 'גמבות, פלפל אדום, red peppers'],
  ['onion', 'בצל', 'Onion', true, 'בצלים, בצל יבש, onions'],
  ['sweet-potato', 'בטטה', 'Sweet potato', true, 'בטטות, sweet potatoes'],
  ['lemon', 'לימון', 'Lemon', true, 'לימונים, lemons'],
  ['garlic', 'שום', 'Garlic', false, 'ראש שום, ראשי שום'],
  ['lettuce', 'חסה', 'Lettuce', false, 'חסות']
];
const FRUIT = [
  ['red-apple', 'תפוח אדום', 'Red apple', true, 'תפוחים אדומים, red apples'],
  ['green-apple', 'תפוח ירוק', 'Green apple', true, 'תפוחים ירוקים, green apples'],
  ['peach', 'אפרסק', 'Peach', true, 'אפרסקים, peaches'],
  ['plum', 'שזיף', 'Plum', true, 'שזיפים, plums'],
  ['orange', 'תפוז', 'Orange', true, 'תפוזים, oranges'],
  ['clementine', 'קלמנטינה', 'Clementine', true, 'קלמנטינות, clementines'],
  ['grapefruit', 'אשכולית', 'Grapefruit', true, 'אשכוליות, grapefruits']
];
// Known, but not offered. A name that is in neither list, such as avocado, is never chosen for deleting.
const MORE_VEGETABLES = 'עגבניות שרי, פלפל, פלפלים, פלפל צהוב, פלפל ירוק, בצל ירוק, בצל סגול, תפוח אדמה, תפוחי אדמה, תפוד, תפודים, גזר, גזרים, כרוב, כרוב סגול, כרובית, ברוקולי, קישוא, קישואים, חציל, חצילים, פטריות, פטרוזיליה, כוסברה, נענע, שמיר, בזיליקום, סלרי, תרד, סלק, צנון, צנוניות, דלעת, דלורית, קולורבי, שומר, כרישה, רוקט, עירית, ירק, ירקות, ' +
  'cherry tomatoes, peppers, potato, potatoes, carrot, carrots, cabbage, cauliflower, broccoli, zucchini, eggplant, mushrooms, parsley, coriander, cilantro, mint, dill, basil, celery, spinach, vegetables';
const MORE_FRUIT = 'תפוח, תפוחים, תפוח עץ, תפוחי עץ, בננה, בננות, אגס, אגסים, ענבים, תות, תותים, אבטיח, מלון, נקטרינה, נקטרינות, מנגו, רימון, רימונים, תמרים, קיווי, אננס, פומלה, אפרסמון, אפרסמונים, משמש, משמשים, דובדבנים, אוכמניות, תאנים, פירות, ' +
  'apple, apples, banana, bananas, pear, pears, grapes, strawberries, watermelon, melon, nectarine, mango, pomegranate, dates, kiwi, pineapple, cherries, blueberries, fruit';
const wordsOf = ([, he, en, , more]) => [he, en, ...more.split(',')].map(sortKey);
const wordsIn = (part) => [
  ...(part === 'fruit' ? FRUIT : VEGETABLES).flatMap(wordsOf), ...splitWords(part === 'fruit' ? MORE_FRUIT : MORE_VEGETABLES),
  ...favorites(part).flatMap((entry) => [sortKey(entry.labelHe), sortKey(entry.labelEn)])
];
/** A favorite can also be on the list under another spelling. */
const allNames = (entry) => [entry.labelHe, entry.labelEn].flatMap((name) => [sortKey(name), ...otherNames(name)]);
const withoutNumbers = (title) => sortKey(title).replace(/(^| )\d+(?= |$)/g, '').trim();
const isExactly = (title, part) => wordsIn(part).includes(withoutNumbers(title));

/** 'vegetables', 'fruit' or '' when it is not clear. "תפוח אדמה" is a vegetable although "תפוח" is a fruit. */
function produceKind(title) {
  const longest = (part) => wordsIn(part).filter((word) => mentions(title, word)).sort((a, b) => b.length - a.length)[0] || '';
  const vegetable = longest('vegetables');
  const fruit = longest('fruit');
  if (vegetable && fruit) return mentions(vegetable, fruit) ? 'vegetables' : mentions(fruit, vegetable) ? 'fruit' : '';
  return vegetable ? 'vegetables' : fruit ? 'fruit' : '';
}

// The stores and Ramzii know Hebrew names. These are common ones, besides what is in the favorites.
const HEBREW_NAMES = {
  milk: 'חלב', 'oat milk': 'חלב שיבולת שועל', 'almond milk': 'חלב שקדים', 'soy milk': 'חלב סויה', eggs: 'ביצים', egg: 'ביצים', bread: 'לחם',
  'whole wheat bread': 'לחם מחיטה מלאה', 'white bread': 'לחם לבן', pita: 'פיתות', rolls: 'לחמניות', butter: 'חמאה', cheese: 'גבינה', 'yellow cheese': 'גבינה צהובה',
  'white cheese': 'גבינה לבנה', 'cream cheese': 'גבינת שמנת', cottage: "קוטג'", 'cottage cheese': "קוטג'", yogurt: 'יוגורט', yoghurt: 'יוגורט', cream: 'שמנת',
  rice: 'אורז', pasta: 'פסטה', spaghetti: 'ספגטי', flour: 'קמח', sugar: 'סוכר', salt: 'מלח', oil: 'שמן', 'olive oil': 'שמן זית', vinegar: 'חומץ', ketchup: 'קטשופ',
  coffee: 'קפה', tea: 'תה', honey: 'דבש', jam: 'ריבה', tahini: 'טחינה', hummus: 'חומוס', tofu: 'טופו', tuna: 'טונה', fish: 'דגים', salmon: 'סלמון', corn: 'תירס',
  lentils: 'עדשים', beans: 'שעועית', chickpeas: 'גרגרי חומוס', quinoa: 'קינואה', cereal: 'דגני בוקר', chocolate: 'שוקולד', cookies: 'עוגיות', juice: 'מיץ',
  'orange juice': 'מיץ תפוזים', water: 'מים', soda: 'סודה', beer: 'בירה', wine: 'יין', 'ice cream': 'גלידה', carrot: 'גזר', carrots: 'גזר', potato: 'תפוחי אדמה', potatoes: 'תפוחי אדמה',
  cabbage: 'כרוב', broccoli: 'ברוקולי', mushrooms: 'פטריות', parsley: 'פטרוזיליה', bananas: 'בננות', banana: 'בננות', grapes: 'ענבים', avocado: 'אבוקדו',
  'dish soap': 'סבון כלים', 'hand soap': 'סבון ידיים', 'laundry detergent': 'נוזל כביסה', 'toilet paper': 'נייר טואלט', 'paper towels': 'מגבות נייר',
  diapers: 'חיתולים', wipes: 'מגבונים', shampoo: 'שמפו', bleach: 'אקונומיקה', 'trash bags': 'שקיות זבל'
};
const inLatin = (title) => /[a-z]/i.test(title) && !/[\u05D0-\u05EA]/.test(title);

/** "Milk 3%" becomes "חלב 3%". A name with a word that is not known, such as a brand, stays as it is. */
function hebrewName(title) {
  if (!inLatin(title)) return title;
  const known = new Map(Object.entries(HEBREW_NAMES));
  for (const [, he, en, , more] of [...VEGETABLES, ...FRUIT]) wordsOf([, he, en, , more]).forEach((word) => known.set(word, he));
  for (const entry of ['staples', 'vegetables', 'fruit'].flatMap(favorites)) {
    if (!inLatin(entry.labelHe)) known.set(sortKey(entry.labelEn), entry.labelHe);
  }
  const [, words, rest] = /^([a-z][a-z' -]*?)[\s,]*([\d%.,\s]*)$/i.exec(title.trim()) || [];
  const hebrew = words && known.get(sortKey(words));
  return hebrew ? [hebrew, rest.trim()].filter(Boolean).join(' ') : title;
}

/** Other ways to write a name, because stores write "עגבניה" and the list says "עגבנייה". */
const otherNames = (title) => {
  const same = [...VEGETABLES, ...FRUIT].map(wordsOf).find((words) => words.includes(sortKey(title)));
  const hebrew = hebrewName(title);
  return [...(same || []), ...(hebrew === title ? [] : [sortKey(hebrew)])].filter((word) => word !== sortKey(title));
};

/** The question in Config about a separate delivery. Without it this part is not there. */
const produceQuestion = () => forOrder(config().questions).find((entry) => entry.category === 'produce');
const newProduce = () => ({ delivery: null, fruit: null, picked: new Map(), typing: new Set(), typed: {}, keep: null, removed: [] });

/** Vegetables on the list, and what might be one. Only a sure name starts ticked. */
const vegetablesOnList = () => orderable().filter((item) => isExactly(item.title, 'vegetables') ||
  (categoryOf(item) === 'produce' && produceKind(item.title) !== 'fruit'));

/** What an answer keeps out of this order. It stays on the list. */
function producesStaysOut(entry) {
  const { delivery, fruit } = order.produce;
  if (entry.category !== 'produce' && !isExactly(entry.title, 'vegetables')) return false;
  if (order.cooking.added.has(entry.id)) return false; // Chosen for a dish.
  return produceKind(entry.title) === 'fruit' ? fruit === false : delivery === true;
}

function drawProduce() {
  const state = order.produce;
  const question = produceQuestion();
  const ask = (text, value, choose) => choiceRow(text, [['yes', t('yes')], ['no', t('no')]],
    value === null ? '' : value ? 'yes' : 'no', (key) => choose(key === 'yes'), '', 'single');
  return [
    STORE_PICTURES.includes(question.value) && h('img', { class: 'question-picture', src: `art/store-${question.value}.webp`, alt: '' }),
    h('h3', { class: 'question' }, label(question)),
    ask(label(question), state.delivery, (yes) => { state.delivery = yes; }),
    state.delivery === true && drawRemoving(),
    state.delivery === false && drawOffers('vegetables'),
    h('h3', { class: 'question second' }, t('fruitToo')),
    ask(t('fruitToo'), state.fruit, (yes) => { state.fruit = yes; }),
    state.fruit === true && drawOffers('fruit'),
    (state.delivery === false || state.fruit === true) && editFavorites('vegetables')
  ].filter(Boolean);
}

/** Nothing is deleted before the button is tapped, and it can be undone right here. */
function drawRemoving() {
  const state = order.produce;
  const found = vegetablesOnList();
  state.keep ||= new Set(found.filter((item) => !isExactly(item.title, 'vegetables')).map((item) => item.id));
  const chosen = found.filter((item) => !state.keep.has(item.id));
  return h('div', { class: 'produce' },
    state.removed.length > 0 && h('p', { class: 'removed', role: 'status' },
      t('vegetablesRemoved', { titles: state.removed.map((item) => item.title).join(', ') }), ' ',
      quiet('produce:undo', t('undo'), () => {
        restoreItems(state.removed);
        state.removed = [];
        renderOrder();
      })),
    ...(found.length ? [
      h('p', {}, t('vegetablesRemove')),
      h('ul', {}, ...found.map((item) => tickRow('remove:' + item.id, !state.keep.has(item.id), item.title, item.quantity, () => {
        if (!state.keep.delete(item.id)) state.keep.add(item.id);
        renderOrder();
      }))),
      h('button', {
        type: 'button', class: 'danger wide', 'data-key': 'produce:remove', disabled: !chosen.length,
        onclick: () => {
          removeItems(chosen);
          state.removed.push(...chosen);
          renderOrder();
        }
      }, t('vegetablesRemoveNow', { count: chosen.length })),
      h('p', { class: 'hint' }, t('vegetablesStay'))
    ] : []),
    !found.length && !state.removed.length && h('p', { class: 'hint' }, t('vegetablesNone')));
}

const inLanguage = (amount) => (prefs.lang === 'he' ? amount : amount.replace(KILO[0], KILO[1]));
/** How much to start with: as set in the favorites, else half a kilo of what is sold by weight. */
const firstAmount = (title, part) => {
  const favorite = favorites(part).find((entry) => allNames(entry).includes(sortKey(title)));
  const known = [...VEGETABLES, ...FRUIT].find((one) => wordsOf(one).includes(sortKey(title)));
  return inLanguage(favorite?.amount || (known?.[3] ? '0.5 ' + KILO[0] : '1'));
};

/**
 * One picture to tap: grey until it is chosen, then in colour with the amount on it.
 * there = on the list already, so there is nothing to choose. band = text instead of an amount.
 */
function pickTile({ key, title, picture, on, there = false, amount = '', band = null, choose, step }) {
  const button = (name, sign, by) => h('button', { type: 'button', 'data-key': `${name}:${key}`, 'aria-label': `${t(name)}: ${title}`, onclick: () => step(by) }, sign);
  return h('div', { class: there ? 'tile there' : on ? 'tile on' : 'tile' },
    h('button', { type: 'button', class: 'tile-name', 'data-key': key, 'aria-pressed': String(on || there), disabled: there, onclick: choose },
      picture, h('span', {}, h('bdi', {}, title))),
    there ? h('small', {}, t('onList')) : on && (band || h('div', { class: 'band stepper' }, button('less', '−', -1), h('bdi', {}, amount), button('more', '+', 1))));
}

/** Common ones to tap, and a line for something else. */
function drawOffers(part) {
  const { picked, typing, typed } = order.produce;
  const step = (key, by) => {
    const entry = picked.get(key);
    const next = stepAmount(entry.amount, by);
    if (by < 0 && next === entry.amount) picked.delete(key); // Less than the smallest amount is none.
    entry.amount = next;
    renderOrder();
  };
  const tile = (key, title, picture, words) => {
    const entry = picked.get(key);
    return pickTile({
      key: 'tile:' + key, title, picture, on: Boolean(entry), amount: entry?.amount,
      there: orderable().some((item) => words.includes(withoutNumbers(item.title))),
      choose: () => {
        if (!picked.delete(key)) picked.set(key, { title, part, amount: firstAmount(title, part) });
        renderOrder();
      },
      step: (by) => step(key, by)
    });
  };
  const own = [...picked].filter(([key, entry]) => entry.part === part && key.startsWith('own:'));
  return h('div', { class: 'produce' },
    h('p', {}, t('addThese')),
    h('div', { class: 'tiles' },
      ...favorites(part).map((entry) => tile(entry.value, label(entry), favoritePicture(entry, part), allNames(entry))),
      ...own.map(([key, entry]) => tile(key, entry.title, favoritePicture({ labelHe: entry.title }, part), [sortKey(entry.title)])),
      h('div', { class: typing.has(part) ? 'tile other open' : 'tile other' }, h('button', {
        type: 'button', class: 'tile-name', 'data-key': 'tile:other-' + part, 'aria-expanded': String(typing.has(part)),
        onclick: () => {
          if (!typing.delete(part)) typing.add(part);
          renderOrder();
          document.querySelector(`[data-key="typed:${part}"]`)?.focus();
        }
      }, pictureOf('other-' + part), h('span', {}, t('somethingElse'))))),
    typing.has(part) && h('div', { class: 'typed' },
      h('input', {
        type: 'text', maxlength: '120', autocomplete: 'off', dir: 'auto', enterkeyhint: 'done', value: typed[part] || '', 'data-key': 'typed:' + part,
        placeholder: t('somethingElseHint'), 'aria-label': t('somethingElseHint'),
        oninput: (event) => { typed[part] = event.target.value; },
        onkeydown: (event) => {
          if (event.key !== 'Enter') return;
          event.preventDefault(); // Not the next step yet.
          takeTyped(part);
          renderOrder();
        }
      }),
      quiet('typed-add:' + part, t('add'), () => {
        takeTyped(part);
        renderOrder();
      })));
}

function takeTyped(part) {
  const { picked, typed } = order.produce;
  for (const title of (typed[part] || '').split(/[\n;,]/).map((text) => text.trim()).filter(Boolean)) {
    const offer = favorites(part).find((entry) => allNames(entry).includes(sortKey(title)));
    const key = offer ? offer.value : 'own:' + sortKey(title);
    if (!picked.has(key)) picked.set(key, { title, part, amount: firstAmount(title, part) });
  }
  typed[part] = '';
}

/** On "Next": what was chosen goes on the grocery list, once. */
function addProduce() {
  const state = order.produce;
  const wanted = { vegetables: state.delivery === false, fruit: state.fruit === true };
  Object.keys(wanted).filter((part) => wanted[part]).forEach(takeTyped);
  for (const entry of state.picked.values()) {
    if (!wanted[entry.part]) continue;
    const fields = { status: 'needed', quantity: entry.amount };
    const same = shoppingItems().filter((item) => listOf(item) === ORDER_LIST && sameText(item.title, entry.title));
    if (same.some((item) => item.status === 'needed')) continue;
    if (same.length) updateItem(same[0], fields); // Bought before: back on the list.
    else createItem({ list: ORDER_LIST, title: entry.title, category: 'produce', assignedTo: '', notes: '', ...fields });
  }
  state.picked.clear();
}
