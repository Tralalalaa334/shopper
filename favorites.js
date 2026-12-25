/*
 * Favorites (owner only): what an order offers or asks about. Three groups:
 * vegetables, fruit, and the regular items of "at home, or restock?". They are
 * kept in the Config tab, so every phone has the same ones. Always groceries.
 */

// Pictures in art/, as produce-<name>.webp. The last of each part is the general one: other-vegetables, other-fruit.
const PRODUCE_PICTURES = [
  'cucumber', 'tomato', 'pepper', 'onion', 'sweet-potato', 'lemon', 'garlic', 'lettuce', 'other-vegetables',
  'red-apple', 'green-apple', 'peach', 'plum', 'orange', 'clementine', 'grapefruit', 'other-fruit'
];
// Pictures of regular items, and the words that choose them, in art/ as staple-<name>.webp.
const STAPLE_PICTURES = {
  'toilet-paper': 'נייר טואלט, toilet paper', 'paper-towels': 'מגבות נייר, מגבת נייר, נייר סופג, paper towels, paper towel',
  diapers: 'חיתולים, חיתול, טיטולים, diapers, nappies', wipes: 'מגבונים, wipes', pasta: 'פסטה, ספגטי, פתיתים, pasta, spaghetti',
  rice: 'אורז, rice', milk: 'חלב, חלב סויה, חלב שיבולת שועל, חלב שקדים, משקה שיבולת שועל, milk, soy milk, oat milk, almond milk', eggs: 'ביצים, eggs', bread: 'לחם, לחמניות, פיתות, bread, rolls',
  cheese: 'גבינה, גבינה צהובה, גבינות, cheese', cottage: "קוטג', cottage, cottage cheese", 'white-cheese': 'גבינה לבנה, גבינת שמנת, white cheese, cream cheese',
  coffee: 'קפה, coffee', 'dish-soap': 'סבון כלים, נוזל כלים, dish soap', 'hand-soap': 'סבון ידיים, סבון, hand soap, soap',
  laundry: 'נוזל כביסה, אבקת כביסה, מרכך כביסה, כביסה, laundry, laundry detergent', 'laundry-capsules': 'קפסולות כביסה, laundry capsules',
  'dishwasher-capsules': 'קפסולות למדיח, טבליות למדיח, מדיח, למדיח, dishwasher, dishwasher capsules, dishwasher tablets',
  'cleaning-spray': 'ניקוי, אקונומיקה, תרסיס ניקוי, ספריי ניקוי, חומר ניקוי, נוזל רצפות, cleaning, cleaner, bleach',
  can: 'שימורים, שימורי, טונה, canned, tuna', jar: 'מיונז, ממרח, חמאת בוטנים, mayonnaise, peanut butter',
  bottle: 'שמן, שמן זית, רוטב, קטשופ, oil, olive oil, sauce, ketchup', box: 'קופסה, box',
  snack: "חטיף, חטיפים, במבה, ביסלי, צ'יפס, snack, snacks, chips", juice: 'מיץ, מיץ תפוזים, מיץ תפוחים, juice, orange juice, apple juice', drink: 'סודה, קולה, בירה, משקה, soda, cola, beer',
  frozen: 'קפוא, קפואה, קפואים, קפואות, frozen', yogurt: 'יוגורט, יוגורטים, מעדן, מעדנים, שמנת, yogurt, yoghurt, cream', butter: 'חמאה, מרגרינה, butter',
  tofu: 'טופו, tofu', hummus: 'חומוס, hummus', patties: 'קציצות, קציצות ירק, המבורגר צמחי, שניצל צמחי, שניצל תירס, טבעול, veggie burger',
  legumes: 'עדשים, שעועית, בורגול, קטניות, lentils, beans',
  herbs: 'פטרוזיליה, כוסברה, שמיר, עשבי תיבול, parsley, coriander, cilantro, dill',
  chocolate: 'שוקולד, chocolate', cookies: 'עוגיות, ביסקוויטים, ופלים, cookies, biscuits', spice: 'כמון, בהרט, זעתר, צ\'ילי גרוס, פפריקה, קינמון, כורכום, תבלין, תבלינים, spice, spices, cinnamon',
  shampoo: 'שמפו, מרכך שיער, סבון גוף, shampoo, conditioner', 'trash-bags': 'שקיות זבל, שקיות אשפה, שקיות, trash bags, garbage bags', fish: 'דג, דגים, סלמון, fish, salmon',
  challah: 'חלה, חלות, חלה לשבת, challah', 'stir-fry': 'מוקפץ, מוקפצת, פאד תאי, stir fry, pad thai', chilli: "צ'ילי קון קרנה, צ'ילי צמחי, chilli, chilli con carne",
  lasagna: 'לזניה, lasagna, lasagne', 'orange-soup': 'מרק כתום, מרק דלעת, מרק בטטה, מרק, orange soup, pumpkin soup, soup', 'barley-soup': 'מרק גריסים, מרק פטריות, מרק ירקות, barley soup, mushroom soup',
  pie: 'פשטידה, פשטידת, קיש, פאי, pie, quiche', 'quinoa-salad': 'סלט קינואה, סלט, סלטים, quinoa salad, salad', 'kubbeh-soup': 'קובה, מרק קובה, מרק סלק, kubbeh, kubbeh soup', 'cheese-bites': 'גביניות, כדורי גבינה, cheese bites',
  carrot: 'גזר, גזרים, carrot, carrots', broccoli: 'ברוקולי, broccoli', mushrooms: 'פטריות, פטרייה, mushroom, mushrooms', butternut: 'דלורית, butternut, butternut squash', pumpkin: 'דלעת, pumpkin',
  ginger: "ג'ינג'ר, זנגביל, ginger", celery: 'סלרי, celery', potato: 'תפוח אדמה, תפוחי אדמה, תפוד, תפודים, potato, potatoes', leek: 'כרישה, leek, leeks', spinach: 'תרד, spinach', 'red-onion': 'בצל סגול, בצל אדום, red onion',
  beetroot: 'סלק, סלקים, beet, beets, beetroot', basil: 'בזיליקום, basil', mint: 'נענע, mint', 'bay-leaves': 'עלי דפנה, עלה דפנה, bay leaves, bay leaf',
  flour: 'קמח, flour', sugar: 'סוכר, סוכר לבן, sugar', yeast: 'שמרים, yeast', 'baking-powder': 'אבקת אפייה, אבקת אפיה, סוכר וניל, baking powder',
  salt: 'מלח, מלח גס, salt, coarse salt', cornflour: 'קורנפלור, קונפלור, עמילן תירס, cornflour, cornstarch', semolina: 'סולת, semolina', oats: 'שיבולת שועל, שבולת שועל, קוואקר, oats, oatmeal',
  barley: 'גריסים, גריסי פנינה, barley, pearl barley', quinoa: 'קינואה, quinoa', chickpeas: 'חומוס יבש, גרגרי חומוס, גרגירי חומוס, chickpeas', 'black-beans': 'שעועית שחורה, black beans', 'red-beans': 'שעועית אדומה, red beans, kidney beans',
  noodles: 'אטריות, אטריות להקפצה, אטריות אורז, נודלס, noodles', 'lasagna-sheets': 'עלי לזניה, דפי לזניה, lasagna sheets', tortillas: 'טורטייה, טורטיות, טורטיה, טורטייות, tortilla, tortillas',
  'soy-sauce': 'סויה, רוטב סויה, soy sauce', vinegar: 'חומץ, חומץ אורז, חומץ תפוחים, rice vinegar, vinegar', 'sesame-oil': 'שמן שומשום, sesame oil', tahini: 'טחינה, טחינה גולמית, tahini', honey: 'דבש, סילאן, מייפל, honey, maple syrup',
  'tomato-paste': 'רסק עגבניות, רסק, tomato paste', 'coconut-milk': 'חלב קוקוס, קרם קוקוס, coconut milk', 'canned-mushrooms': 'פטריות משומרות, פטריות בקופסה, שימורי פטריות, canned mushrooms',
  'sour-cream': 'שמנת חמוצה, sour cream', 'grated-cheese': 'גבינה מגורדת, גבינה צהובה מגורדת, grated cheese', walnuts: 'אגוזי מלך, אגוזים, אגוזי מלח, אגוזי מלח טחונים, walnuts, nuts', cranberries: 'חמוציות, cranberries',
  'chocolate-chips': "שוקולד צ'יפס, chocolate chips", 'black-pepper': 'פלפל שחור, פלפל לבן, black pepper',
  'white-wine': 'יין לבן, white wine', 'red-wine': 'יין, יין אדום, wine, red wine', 'grape-juice': 'מיץ ענבים, תירוש, grape juice',
  'brown-sugar': 'סוכר חום, brown sugar', vanilla: 'תמצית וניל, וניל, vanilla, vanilla extract', 'baking-soda': 'סודה לשתייה, סודה לשתיה, baking soda',
  water: 'מים, מים מינרליים, water, mineral water', tea: 'תה, tea', cereal: 'דגני בוקר, קורנפלקס, גרנולה, cereal, corn flakes', jam: 'ריבה, ריבת תות, jam',
  olives: 'זיתים, olives', pickles: 'חמוצים, מלפפון חמוץ, מלפפונים חמוצים, pickles', corn: 'תירס, תירס בקופסה, corn', 'ice-cream': 'גלידה, שלגונים, ice cream',
  crackers: 'קרקרים, קרקר, crackers',
  bananas: 'בננה, בננות, banana, bananas', grapes: 'ענבים, ענבים אדומים, grapes', strawberries: 'תות, תותים, תות שדה, strawberry, strawberries',
  watermelon: 'אבטיח, אבטיחים, watermelon', pear: 'אגס, אגסים, pear, pears', mango: 'מנגו, mango', pomegranate: 'רימון, רימונים, pomegranate',
  avocado: 'אבוקדו, avocado', melon: 'מלון, מלונים, melon', dates: "תמר, תמרים, תמרי מג'הול, dates", aubergine: 'חציל, חצילים, aubergine, eggplant',
  courgette: 'קישוא, קישואים, זוקיני, courgette, zucchini', cabbage: 'כרוב, כרוב לבן, cabbage', cauliflower: 'כרובית, cauliflower',
  'corn-cobs': 'קלח תירס, קלחי תירס, תירס טרי, corn on the cob, corn cobs',
  'fruit-yogurt': 'יוגורט פירות, יוגורט תות, יוגורט עם פירות, מעדן פירות, fruit yogurt, fruit yoghurt',
  shakshuka: 'שקשוקה, shakshuka', pizza: 'פיצה, פיצות, pizza', 'pasta-sauce': 'פסטה ברוטב, פסטה ברוטב עגבניות, ספגטי ברוטב, pasta with sauce',
  'mac-cheese': "פסטה מוקרמת, מק אנד צ'יז, macaroni and cheese, mac and cheese", 'baked-fish': 'דג בתנור, דג אפוי, דגים בתנור, baked fish',
  mujaddara: "מג'דרה, מוג'דרה, אורז ועדשים, אורז עם עדשים, mujaddara", couscous: 'קוסקוס עם ירקות, קוסקוס ירקות, couscous with vegetables',
  'chopped-salad': 'סלט ירקות, סלט קצוץ, סלט ישראלי, chopped salad, vegetable salad', falafel: 'פלאפל, falafel', latkes: 'לביבות, לביבה, לביבות תפוחי אדמה, latkes, potato pancakes',
  sushi: 'סושי, sushi', pancakes: 'פנקייק, פנקייקים, pancake, pancakes', 'chocolate-cake': 'עוגת שוקולד, עוגה, עוגות, chocolate cake, cake',
  cheesecake: 'עוגת גבינה, cheesecake', 'green-soup': 'מרק ירוק, מרק קישואים, מרק אפונה, green soup, pea soup',
  bag: '', chicken: '', beef: '', sausages: ''
};
// There to be chosen by hand. Never suggested by the app.
const MEAT_NAMES = { chicken: ['עוף', 'Chicken'], beef: ['בשר', 'Beef'], sausages: ['נקניקיות', 'Sausages'] };
// How the pictures are arranged for choosing. Everything in STAPLE_PICTURES that is not here is under food.
const PICTURE_GROUPS = {
  picturesProduce: [...PRODUCE_PICTURES, ...'carrot broccoli mushrooms butternut pumpkin ginger celery potato leek spinach red-onion beetroot herbs basil mint bay-leaves bananas grapes strawberries watermelon pear mango pomegranate avocado melon dates aubergine courgette cabbage cauliflower corn-cobs'.split(' ')],
  picturesFood: [],
  picturesDishes: 'challah stir-fry chilli lasagna orange-soup barley-soup pie quinoa-salad kubbeh-soup cheese-bites cookies hummus patties shakshuka pizza pasta-sauce mac-cheese baked-fish mujaddara couscous chopped-salad falafel latkes sushi pancakes chocolate-cake cheesecake green-soup'.split(' '),
  picturesHome: 'toilet-paper paper-towels diapers wipes dish-soap hand-soap laundry laundry-capsules dishwasher-capsules cleaning-spray shampoo trash-bags bag'.split(' ')
};
PICTURE_GROUPS.picturesFood = Object.keys(STAPLE_PICTURES).filter((name) => !Object.values(PICTURE_GROUPS).flat().includes(name));
const GENERAL_PICTURES = { vegetables: 'other-vegetables', fruit: 'other-fruit', staples: 'bag' };
const FAVORITE_GROUPS = ['staples', 'vegetables', 'fruit'];
const MAX_FAVORITES = 40; // As in Code.gs.

/** Until the script was updated, the app offers its own list of vegetables and fruit. */
const favorites = (group) => (config()[group] || (group === 'fruit' ? FRUIT : VEGETABLES).map(([value, labelHe, labelEn, weighed]) => ({
  value, labelHe, labelEn, icon: '', list: ORDER_LIST, category: 'produce', amount: weighed ? '0.5 ' + KILO[0] : '1'
}))).filter((entry) => entry.list === ORDER_LIST);
const canEditFavorites = () => isOwner() && Boolean(config().vegetables);

const pictureOf = (name) => {
  const folder = PRODUCE_PICTURES.includes(name) ? 'produce' : name in STAPLE_PICTURES ? 'staple' : '';
  return folder && h('img', { src: `art/${folder}-${name}.webp`, alt: '' });
};

/** By name. The longest match wins, so "laundry capsules" is not "laundry". */
function guessPicture(name) {
  const entries = [
    ...[...VEGETABLES, ...FRUIT].map((one) => ({ category: one[0], words: wordsOf(one) })),
    ...Object.entries(STAPLE_PICTURES).map(([category, words]) => ({ category, words: splitWords(words) }))
  ];
  return matchWords(name || '', entries)?.category || '';
}

/** The chosen picture, else one that fits the name, else the general one. */
function favoritePicture(entry, group) {
  return pictureOf(entry.icon) || pictureOf(guessPicture(entry.labelHe) || guessPicture(entry.labelEn)) || pictureOf(GENERAL_PICTURES[group]);
}

/* ---------- The page ---------- */

function openFavorites(group = 'staples') {
  const lists = Object.fromEntries(FAVORITE_GROUPS.map((name) => [name, favorites(name).map((entry) => ({ ...entry }))]));
  openShop('favorites', { group, lists, changed: new Set(), open: '', leaving: false });
}

function closeFavorites() {
  closeShop();
  render();
  if (!orderDialog.open) return; // Opened from the questions before an order: they follow the change.
  const offered = new Set(['vegetables', 'fruit'].flatMap((group) => favorites(group).map((entry) => entry.value)));
  for (const key of order.produce.picked.keys()) {
    if (!key.startsWith('own:') && !offered.has(key)) order.produce.picked.delete(key);
  }
  renderOrder();
}

SHOP_VIEWS.favorites = {
  title: 'favoritesTitle', draw: drawFavorites,
  back: () => {
    if (!shop.changed.size) return closeFavorites();
    shop.leaving = true;
    renderShop();
  }
};

function changeFavorite(change) {
  change();
  shop.changed.add(shop.group);
  shop.leaving = false;
  shop.message = '';
  renderShop();
}

function drawFavorites() {
  const list = shop.lists[shop.group];
  const names = { staples: 'favoritesStaples', vegetables: 'favoritesVegetables', fruit: 'favoritesFruit' };
  return {
    body: [
      h('div', { class: 'words', role: 'group', 'aria-label': t('favoritesTitle') }, ...FAVORITE_GROUPS.map((group) =>
        toggleButton('group:' + group, t(names[group]), group === shop.group, () => {
          Object.assign(shop, { group, open: '', message: '' });
          renderShop();
          $('#shop-body').scrollTop = 0;
        }))),
      hint(t(shop.group === 'staples' ? 'favoritesStaplesText' : 'favoritesProduceText')),
      !list.length && hint(t('favoritesNone')),
      h('ul', {}, ...list.map((entry, at) => h('li', { class: 'favorite' },
        h('button', {
          type: 'button', class: 'favorite-row', 'data-key': 'favorite:' + entry.value, 'aria-expanded': String(shop.open === entry.value),
          onclick: () => {
            shop.open = shop.open === entry.value ? '' : entry.value;
            renderShop();
          }
        }, favoritePicture(entry, shop.group), h('span', { class: 'item-title' }, h('bdi', {}, label(entry))),
        entry.amount && h('bdi', { class: 'item-quantity' }, inLanguage(entry.amount))),
        shop.open === entry.value && drawFavoriteDetails(entry, at, list))))
    ],
    foot: shop.leaving ? [
      hint(t('favoritesUnsaved')),
      quiet('favorites:leave', t('favoritesLeave'), closeFavorites),
      primary('favorites:save', t('save'), saveFavorites)
    ] : [
      list.length < MAX_FAVORITES && h('form', {
        class: 'quick-add',
        onsubmit: (event) => {
          event.preventDefault();
          addFavorite(event.target.elements.title.value.trim());
        }
      },
      h('button', { type: 'submit', 'aria-label': t('add') }),
      h('input', { name: 'title', maxlength: '60', autocomplete: 'off', dir: 'auto', enterkeyhint: 'done', placeholder: t('favoritesNew'), 'aria-label': t('favoritesNew'), 'data-key': 'favorite-new' })),
      primary('favorites:save', t('save'), saveFavorites, !shop.changed.size)
    ]
  };
}

function drawFavoriteDetails(entry, at, list) {
  const { value } = entry;
  const amount = (key, sign, by) => {
    const next = stepAmount(entry.amount || '1', by);
    return h('button', {
      type: 'button', 'data-key': `${key}:${value}`, 'aria-label': `${t(key)}: ${label(entry)}`, 'aria-disabled': String(next === (entry.amount || '1')),
      onclick: () => changeFavorite(() => { entry.amount = next; })
    }, sign);
  };
  const move = (key, text, to) => h('button', {
    type: 'button', class: 'secondary', 'data-key': `${key}:${value}`, disabled: to < 0 || to >= list.length,
    onclick: () => changeFavorite(() => list.splice(to, 0, ...list.splice(at, 1)))
  }, text);
  return h('div', { class: 'favorite-details' },
    h('label', {}, h('span', {}, t('title')), h('input', {
      maxlength: '60', autocomplete: 'off', dir: 'auto', enterkeyhint: 'done', value: label(entry), 'data-key': 'name:' + value,
      oninput: (event) => renameFavorite(entry, event.target.value.trim())
    })),
    h('div', { class: 'favorite-amount' }, h('span', {}, t('favoritesAmount')),
      h('div', { class: 'stepper amount' }, amount('less', '−', -1), h('bdi', {}, inLanguage(entry.amount || '1')), amount('more', '+', 1))),
    h('div', { class: 'actions' }, move('up', t('moveUp'), at - 1), move('down', t('moveDown'), at + 1),
      h('button', {
        type: 'button', class: 'danger', 'data-key': 'remove:' + value,
        onclick: () => changeFavorite(() => list.splice(at, 1))
      }, t('delete'))),
    picturePicker(shop.group === 'staples' ? ['picturesFood', 'picturesProduce', 'picturesDishes', 'picturesHome'] : Object.keys(PICTURE_GROUPS),
      favoritePicture(entry, shop.group), (name) => changeFavorite(() => { entry.icon = name; })));
}

/** All pictures, arranged by kind. */
function picturePicker(groups, shown, choose) {
  const now = shown.getAttribute('src');
  return h('div', { class: 'pictures', role: 'group', 'aria-label': t('favoritesPicture') },
    ...groups.flatMap((group) => [h('small', {}, t(group)), ...PICTURE_GROUPS[group].map((name) => {
      const image = pictureOf(name);
      image.loading = 'lazy';
      return h('button', {
        type: 'button', 'data-key': `picture:${name}`, 'aria-pressed': String(image.getAttribute('src') === now), 'aria-label': pictureName(name),
        onclick: () => choose(name)
      }, image);
    })]));
}

/** For people who hear the page instead of seeing it. */
const pictureName = (name) => {
  const known = [...VEGETABLES, ...FRUIT].find((one) => one[0] === name);
  const own = known?.slice(1, 3) || MEAT_NAMES[name];
  return own ? own[prefs.lang === 'he' ? 0 : 1] : (STAPLE_PICTURES[name] || '').split(',')[0] || t('somethingElse');
};

/** Why a name can't be used, or ''. PRIVACY: a medicine becomes a favorite only when the owner lets it in, because favorites go into orders. */
function favoriteProblem(name, except) {
  if (!sortKey(name)) return t('favoritesNoName');
  if (isBlocked(name)) return t('favoritesMedicine');
  if (shop.lists[shop.group].some((entry) => entry !== except && (sameText(entry.labelHe, name) || sameText(entry.labelEn, name)))) return t('favoritesTwice');
  return '';
}

/** While typing nothing is drawn again, so the tap that ends the typing still lands on its button. */
function renameFavorite(entry, name) {
  entry.labelHe = entry.labelEn = name;
  entry.renamed = true;
  shop.changed.add(shop.group);
  shopDialog.querySelector(`[data-key="favorite:${entry.value}"] .item-title bdi`).textContent = name;
  shopDialog.querySelector('[data-key="favorites:save"]').disabled = false;
}

/** Names that were changed by hand are checked before saving. Returns false when one has to change. */
function checkNames() {
  for (const group of shop.changed) {
    for (const entry of shop.lists[group].filter((one) => one.renamed)) {
      shop.group = group;
      const problem = favoriteProblem(entry.labelHe, entry);
      if (problem) {
        Object.assign(shop, { open: entry.value, leaving: false, message: problem });
        renderShop();
        if (isBlocked(entry.labelHe)) offerAnyway(problem, entry.labelHe, saveFavorites);
        shopDialog.querySelector(`[data-key="name:${entry.value}"]`).focus();
        return false;
      }
      const place = sortItem(entry.labelHe);
      if (group === 'staples' && place?.list === ORDER_LIST) entry.category = place.category;
    }
  }
  return true;
}

function addFavorite(name) {
  if (!name) return;
  const problem = favoriteProblem(name);
  if (problem && isBlocked(name)) return offerAnyway(problem, name, () => addFavorite(name));
  if (problem) return shopMessage(problem);
  const place = sortItem(name);
  const entry = {
    value: 'f-' + newId().slice(0, 13), labelHe: name, labelEn: name, icon: '', list: ORDER_LIST,
    category: shop.group !== 'staples' ? 'produce' : place?.list === ORDER_LIST ? place.category : 'other',
    amount: shop.group === 'staples' ? '' : firstAmount(name, shop.group)
  };
  changeFavorite(() => {
    shop.lists[shop.group].push(entry);
    shop.open = entry.value;
  });
  const input = shopDialog.querySelector('[data-key="favorite-new"]');
  if (input) input.value = '';
  shopDialog.querySelector(`[data-key="favorite:${entry.value}"]`).scrollIntoView({ block: 'start' });
}

// Regular items that the owner asked for, as value, Hebrew, English and place. Each phone of the owner offers them to the sheet once.
const ASKED_FAVORITES = [
  ['white-wine', 'יין לבן', 'White wine', 'drinks'], ['grape-juice', 'מיץ ענבים', 'Grape juice', 'drinks'],
  ['plain-yogurt', 'יוגורט טבעי', 'Plain yogurt', 'dairy'], ['fruit-yogurt', 'יוגורט פירות', 'Fruit yogurt', 'dairy']
];

/** What is sent for a favorite. A medicine among them was let in by the owner. */
const toKeep = ({ value, labelHe, labelEn, icon, category, amount }) => ({ value, labelHe, labelEn, icon, category, amount, anyway: !isBlocked(labelHe) });

/** After a sync. From the app, so that no script has to be pasted for four names. */
async function addAskedFavorites() {
  if (!canEditFavorites() || shop || store.get('askedFavorites', false)) return;
  store.set('askedFavorites', true); // Once: what is removed later stays removed.
  const list = config().staples.filter((entry) => entry.list === ORDER_LIST);
  const more = ASKED_FAVORITES.filter(([value, he, en]) => !list.some((entry) => entry.value === value || sameText(entry.labelHe, he) || sameText(entry.labelEn, en)));
  if (!more.length || list.length + more.length > MAX_FAVORITES) return;
  try {
    const reply = await callApi(connection, 'saveFavorites', {
      group: 'staples', items: [
        ...list.map(toKeep),
        ...more.map(([value, labelHe, labelEn, category]) => ({ value, labelHe, labelEn, icon: '', category, amount: '1' }))
      ]
    });
    server.config = reply.config;
    store.set('server', server);
    render();
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    store.set('askedFavorites', false);
  }
}

async function saveFavorites() {
  if (!checkNames()) return;
  const here = shop;
  shopDialog.querySelectorAll('#shop-foot button, #shop-body button, #shop-body input').forEach((node) => { node.disabled = true; });
  try {
    for (const group of [...shop.changed]) {
      const reply = await callApi(connection, 'saveFavorites', {
        group, items: here.lists[group].map(toKeep)
      });
      server.config = reply.config;
      store.set('server', server);
      here.changed.delete(group);
    }
    if (shop !== here) return render();
    closeFavorites();
    toast(t('favoritesSaved'));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (shop !== here) return;
    shop.message = errorText(error);
    renderShop();
  }
}

document.querySelector('#open-favorites').addEventListener('click', () => openFavorites());
