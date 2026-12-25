/**
 * For the app: the only way from the shopping list to the price script.
 * Nothing else in the app should call the price script or open a store.
 */
const PRICE_LIST = 'groceries'; // The one list that may be compared.
const CART_LINK = /^https:\/\/(?:www\.carrefour\.co\.il|www\.baladisupermarket\.com)\/\?externalCart=[\d.,;]+&externalName=%D7%94%D7%A8%D7%A9%D7%99%D7%9E%D7%94%20%D7%A9%D7%9C%D7%99$/;

const RAMZII_PAGE = 'https://www.ramzii.co.il/app?list=';
const RAMZII_STORES = ['rami-levy', 'shufersal', 'victory']; // No cart link of their own.
const ANSWER_WAIT_MS = 60000; // After this a store counts as not updated, and the order goes on.
const PRICE_APP = '#Intent;scheme=machirim;package=home.prices;end';
const MAX_CODES = 200; // Products that will do for one item. Compare.gs has the same number.
const PRICE_STORES = ['rami-levy', 'shufersal', 'carrefour', 'victory'];

/**
 * items: what the owner approved for this order:
 * [{ id, list, title, quantity, barcode, size, kind }].
 * barcode: the products that will do, the preferred one first. size and kind
 * are those of the preferred product, from the products list: 1.5 and "l".
 * With them, "2" becomes 3 litres, and each store may reach that with other packs.
 * Returns { request, ids, unmatched }. Only codes and quantities go into
 * request. ids holds the item id for each place in the reply; it stays here.
 */
function buildPriceRequest(items) {
  const request = [], ids = [], unmatched = [];
  for (const item of items) {
    if (item.list !== PRICE_LIST) continue;
    const codes = String(item.barcode || '').split(/[\s,;]+/).filter(Boolean);
    const amount = readAmount(item.quantity);
    if (!codes.length || !amount || !codes.every((code) => /^\d{1,14}$/.test(code))) {
      unmatched.push(item.id); // No product chosen, or a quantity nobody can read.
      continue;
    }
    const wanted = toMeasure(amount, item);
    request.push([codes.slice(0, MAX_CODES).join(','), wanted.count, wanted.unit]);
    ids.push(item.id);
  }
  return { request, ids, unmatched };
}

/** Turns a number of packs into kg, litres or pieces when the pack size is known. */
function toMeasure(amount, { size, kind }) {
  if (amount.unit || !(size > 0) || !['kg', 'l', 'pcs'].includes(kind)) return amount;
  // "12" eggs means one carton of 12, not 12 cartons.
  const packs = kind === 'pcs' && size >= 6 && amount.count >= size ? amount.count / size : amount.count;
  const count = Math.round(packs * size * 1000) / 1000;
  return count > 999 ? amount : { count, unit: kind };
}

/** Sends no name of a person, no list name and no family passcode. */
async function askPrices(url, token, action, extra = {}) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, token, ...extra }),
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(ANSWER_WAIT_MS)
  });
  const reply = await response.json();
  if (!reply.ok) throw Object.assign(new Error(reply.error), { code: reply.code });
  return reply.data;
}

/**
 * Call when an order starts. The price script fetches the newest prices of the
 * stores it can reach, all side by side. For Carrefour and Victory it reports
 * what the prices app on the phone brought. onStore(id, answer) is called as
 * each store is done. answer.state is "current", "failed" or "old", and
 * "coming" when the files are still on their way after the longest wait.
 * answer is null when the script did not reply. Unless the state is "current",
 * the comparison uses the last saved prices.
 */
function refreshPrices(url, token, onStore = () => {}) {
  const until = Date.now() + ANSWER_WAIT_MS;
  return Promise.all(PRICE_STORES.map(async (store) => {
    let answer;
    for (;;) {
      answer = await askPrices(url, token, 'update', { store }).catch(() => null);
      if (answer?.state !== 'coming' || Date.now() > until) break;
      await new Promise((done) => setTimeout(done, 3000));
    }
    onStore(store, answer);
    return { store, answer };
  }));
}

/**
 * Sale tips for the store that was chosen. items: the order, others: regular
 * items that are not in it, both like in buildPriceRequest(). Only codes and
 * quantities leave. Returns { pricedAt, stale, sale, more } with the item id as
 * id in each tip. sale is about others, more about items. Best saving first.
 */
async function askTips(url, token, store, items, others) {
  const mine = buildPriceRequest(items), rest = buildPriceRequest(others);
  const reply = await askPrices(url, token, 'tips', { store, items: mine.request, others: rest.request });
  const named = (tips, ids) => tips.map((tip) => ({ ...tip, id: ids[tip.item] }));
  return { ...reply, sale: named(reply.sale, rest.ids), more: named(reply.more, mine.ids) };
}

const MAX_PHOTOS = 40; // In one request. Compare.gs has the same number.

/**
 * Photos of products by code: { photos: { code: "data:image/jpeg;base64,..." }, later: [codes] }.
 * later: no answer now, ask another time. Asked codes that are in neither have no photo.
 * Give only codes of groceries. Codes that are a store's own never leave, they have no photo.
 */
async function askPhotos(url, token, codes) {
  const real = [...new Set(codes)].filter((code) => /^\d{8,14}$/.test(code));
  const all = { photos: {}, later: [] };
  for (let i = 0; i < real.length; i += MAX_PHOTOS) {
    const reply = await askPrices(url, token, 'photos', { codes: real.slice(i, i + MAX_PHOTOS) });
    // Only a picture may come in, whatever the answer holds.
    Object.entries(reply.photos).forEach(([code, text]) => {
      if (real.includes(code) && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(text)) all.photos[code] = text;
    });
    all.later.push(...reply.later);
  }
  return all;
}

/**
 * Opens the prices app on this Android phone. It fetches the public price files
 * of two stores and closes itself. The link is always the same and holds
 * nothing. Call it directly in a tap.
 */
function openPriceApp(...extra) {
  if (extra.length) throw new Error('Nothing may be sent to the prices app.');
  window.location.href = 'intent://update' + PRICE_APP;
}

/** Once, from the settings: the address and passcode of the PRICE sheet, never the family ones. */
function connectPriceApp(url, token, ...extra) {
  if (extra.length || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]{20,}\/exec$/.test(url) || !/^\w{8,64}$/.test(token)) {
    throw new Error('Only the address and passcode of the price sheet may be sent.');
  }
  window.location.href = `intent://connect?url=${encodeURIComponent(url)}&token=${token}${PRICE_APP}`;
}

/**
 * The page of Ramzii with the list filled in, for the stores without a cart
 * link of their own. lines: [{ list, product, qty }], where product is the name
 * of the chosen product and qty the number of packs, both from the store's
 * lines in the comparison. Show exactly these lines before it is opened.
 */
function ramziiLink(lines) {
  if (!lines.length || lines.some((line) => line.list !== PRICE_LIST)) throw new Error('Only groceries may leave.');
  const text = lines.map(({ product, qty }) => {
    const name = ramziiName(product);
    if (!name || !(qty > 0)) throw new Error('A line is not complete.');
    return qty === 1 ? name : `${qty} ${name}`;
  });
  if (text.length > 40 || text.join('\n').length > 2000) throw new Error('The list is too long for Ramzii.');
  return RAMZII_PAGE + encodeURIComponent(text.join('\n'));
}

/**
 * A name as Ramzii gets it: 'קמח 1 ק"ג' becomes 'קמח 1 קג'. Names without quotes
 * and other signs are the ones that were seen to work. Long store names were not
 * recognised, so words about packing and supervision go, and of what is still long only
 * the first four words, percents and the size stay. A number at the start would read as
 * an amount ("12 ביצי משק" as twelve times), so it moves to the end: 'ביצים M 12 יחידות'.
 * Show this form to the owner, because it is exactly what is sent.
 */
function ramziiName(product) {
  let text = String(product)
    .replace(/(\d)\s*יח['`\u05F3]/g, '$1 יחידות ')
    .replace(/["'`\u05F3\u05F4\u2018-\u201F\u0591-\u05BD\u05BF-\u05C7]/g, '')
    .replace(/(^|\s)מ\.?\s*לסר?(?=\s|$)/g, ' ')
    .replace(/[^A-Za-z0-9\u05D0-\u05EA.%*\s-]+/g, ' ')
    .replace(/(\d)(יחידות|יח(?![\u05D0-\u05EA])|ביצ)/g, '$1 $2').replace(/([\u05D0-\u05EA])(?=[SMLX]+(?:\s|$))/g, '$1 ');
  const [, first, rest] = /^\s*(\d+)\s+(?:(?:יחידות|יח)\s+)?([\u05D0-\u05EA].*)$/.exec(text) || [];
  if (first && !/^(גרם|גר|קג|מל|ליטר)(\s|$)/.test(rest)) text = `${rest} ${first} יחידות`;
  if (/^\s*ביצ(י|ים)(\s|$)/.test(text)) {
    text = text.replace(/^\s*ביצי(?=\s+(משק|טריות|\d|[SMLX]))/, 'ביצים').replace(/(^|\s)(משק|טריות|אריזון|גודל)(?=\s|$)/g, ' ');
  }
  const words = text.split(/\s+/).filter((word) => word && !/^(ב?פיקוח|מפוקח|ארוז(ה|ות|ים)?|מ?לסר)$/.test(word));
  if (words.length <= 6) return words.join(' ');
  text = words.join(' ');
  const [size = ''] = /(?:\d+\s*\*\s*)?\d+(?:\.\d+)?\s*(?:קילו|קג|גרם|גר|ג|מל|ליטר|ל|יחידות|יח)(?![\u05D0-\u05EA])/.exec(text) || [];
  const kept = text.replace(size, ' ').split(/\s+/).filter((word, i) => word && (i < 4 || word.includes('%')));
  return [...kept, size].join(' ').trim();
}

function openRamzii(lines) {
  window.open(ramziiLink(lines), '_blank', 'noopener,noreferrer');
}

/** Opens a store only with codes and quantities, and without telling it where from. */
function openCart(url) {
  if (!CART_LINK.test(url)) throw new Error('This is not a cart link.');
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Links that open a store with the cart filled, by barcode and without Ramzii.
 * Not all are documented by the stores and they can stop working, so
 * Ramzii stays as the other way. Victory has none: its link gave an empty cart (2026-12-23). Rami Levy's link may replace a cart that is already there.
 */
const CART_LINKS = {
  'rami-levy': (pairs) => 'https://www.rami-levy.co.il/he/basket?items=' + encodeURIComponent(pairs),
  carrefour: (pairs) => `https://www.carrefour.co.il/?externalCart=${pairs}&externalName=${encodeURIComponent('הרשימה שלי')}`,
  baladi: (pairs) => `https://www.baladisupermarket.com/?externalCart=${pairs}&externalName=${encodeURIComponent('הרשימה שלי')}`
};

/** lines: [{ barcode, qty }]. Only digits can leave, so a name never does. Null when the store has no such link. */
function cartLink(store, lines) {
  if (!Object.hasOwn(CART_LINKS, store) || !lines.length) return null;
  const pairs = lines.map(({ barcode, qty }) => {
    if (!/^\d{1,14}$/.test(barcode) || !(Number(qty) > 0 && Number(qty) <= 999)) throw new Error('Only product codes and quantities may leave.');
    return `${barcode},${Number(qty)}`;
  }).join(';');
  return CART_LINKS[store](pairs);
}

function openCartLink(store, lines) {
  const url = cartLink(store, lines);
  if (!url) throw new Error('This store has no cart link.');
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * The store's own search page for one code, for filling a cart by hand, one tap for each product.
 * Only digits leave. Null when no such address is known (Victory). Not tried by hand yet.
 */
function productPage(store, barcode) {
  if (!/^\d{8,14}$/.test(barcode)) return null;
  return store === 'shufersal' ? 'https://www.shufersal.co.il/online/he/search?text=' + barcode : null;
}

/** Reads "2", "1.5 kg", "500 גרם". Empty means 1. Null when it is not a quantity. */
function readAmount(value) {
  const text = String(value ?? '').trim().toLowerCase();
  if (!text) return { count: 1, unit: '' };
  const found = /^(\d+(?:[.,]\d+)?)\s*(.*)$/.exec(text);
  const count = found ? Number(found[1].replace(',', '.')) : 0;
  if (!(count > 0) || count > 999) return null;
  const unit = found[2].replace(/["'\u05F3\u05F4.]/g, '').trim();
  if (/^(kg|kilo|kilos|קג|קילו)$/.test(unit)) return { count, unit: 'kg' };
  if (/^(l|liters?|litres?|ליטר|ליטרים|ל)$/.test(unit)) return { count, unit: 'l' };
  if (/^(ml|מל|מיליליטר)$/.test(unit)) return { count: count / 1000, unit: 'l' };
  if (/^(g|gr|gram|grams|גרם|גר)$/.test(unit)) return { count: count / 1000, unit: 'kg' };
  if (!unit || /^(x|pcs|units?|packs?|יח|יחידות|יחידה|חבילות|חבילה|קרטון|קרטונים|בקבוק|בקבוקים|שקית|שקיות)$/.test(unit)) return { count, unit: '' };
  return null;
}

const key = (value) => ' ' + String(value).toLowerCase()
  .replace(/[\u0591-\u05BD\u05BF-\u05C7'"\u05F3\u05F4\u2019]/g, '')
  .replace(/[^a-z0-9.%\u05D0-\u05EA]+/g, ' ').trim();

/**
 * Proposes products for an item that has none yet, cheapest for its weight
 * first. For the owner to confirm: a name can still mislead.
 * products: [[barcode, name, weighed, [stores], size, kind, lowest price]].
 * Only names that begin with the item's first word count, which keeps chocolate
 * milk away from "חלב", and only the measure most of them share (litres here).
 */
function proposeProducts(products, text) {
  const first = key(text).trim().split(' ')[0];
  if (!first) return [];
  const found = findProducts(products, text, Infinity)
    .filter(([, name, , , size]) => size > 0 && (key(name) + ' ').startsWith(` ${first} `));
  const votes = {};
  found.forEach(([, , , stores, , kind]) => { votes[kind] = (votes[kind] || 0) + stores.length; });
  const kind = Object.keys(votes).sort((a, b) => votes[b] - votes[a])[0];
  return found.filter((p) => p[5] === kind)
    .map((p) => ({
      barcode: p[0], name: p[1], weighed: !!p[2], stores: p[3], size: p[4], kind,
      unitPrice: Math.round(p[6] / p[4] * 100) / 100
    }))
    .sort((a, b) => a.unitPrice - b.unitPrice)
    .slice(0, 30);
}

/* ---------- One row for each real product ---------- */

// Words that do not make it another product: packing, supervision, and names of brands and stores.
const SAME_PRODUCT = new Set(('שומן קרטון בקרטון בקבוק בבקבוק שקית בשקית כד בכד פיקוח בפיקוח מפוקח ארוז ארוזה ארוזות ארוזים תפזורת ' +
  'ישראל ישראלי במשקל משקל טרי טריות טריים מפוסטר הומוגני מובחר מובחרת מובחרות אינטרנט קלאסי משפחתי פרימיום יחידות יחידה יח גר גרם קג קילו מל ליטר ' +
  'שופרסל ויקטורי קרפור קרפ רמי לוי הגולן מהגולן רמת לסר מלסר דין שיווק תנובה טרה שטראוס יטבתה סוגת אסם יכין פריניר שקדיה תלמה עלית ' +
  'בורחס ברילה אנגל ברמן בלעז גד השחר יופלה דאוות דאווט מזוכך זיתי הגליל עץ הזית אנג דגנית עין בר סנפרוסט אסטוניש סנו פולפפזי הודי תוצרת חדש מבצע').split(' '));
const KIND_WORDS = [
  ['tinned', 'שימורים וחמוצים', /משומר|שימור|מקולפ|קלופ|מרוסק|חתוכ|קצוצ|מגורר|מגורד| רסק|עגבני.* שלמ|מלפפונ.* מלח|במיץ|בחומץ|במלח|במי מלח|חומץ|כבוש|חמוצ|קורנישונ|פחית/],
  ['frozen', 'קפוא', /קפוא|מוקפא/],
  ['dried', 'מיובש', /מיובש|יבשות|יבשים|שזיפים ללא גלעין/],
  ['special', 'סוגים אחרים', / עם |וניל|בטעם|מתובל|ממולא|ציפס|צ יפס|ברוטב|חטיף|מנה חמה|תמצית|טיפולי| גוף | קיק |לתינוק|עיזים|עזים|כבשים|להקצפה|לקטוז|לקטז|סויה|טבעוני|שוקו|חלבון|לסושי|להכנת סושי|ללא גלוטן|ללג|מאור|לא למאכל|לבישול|לעיסה|^ קמח .*(תירס|שקד|כוסמ|שיפון|אורז|טפיוקה|קוקוס|חומוס|שי?בולת|תפוח|תפוא|מצה|טמפורה|טף)/]
];

/** One and many count as one word: עגבניה and עגבניות, מלפפון and מלפפונים. But חלבה is not חלב. */
const stem = (word) => {
  const one = word.replace(/ות$/, 'ה').replace(/(ים|(?<=תפוח)י)$/, '')
    .replace(/[ךםןףץ]$/, (letter) => ({ ך: 'כ', ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ' })[letter]);
  return one.length > 2 ? one : word;
};

/** The words that tell products apart: "חלב 3% שומן שקית 1 ליטר פיקוח" gives חלב 3%. The size is shown apart. */
function productWords(name) {
  const text = String(name).replace(/["'\u05F3\u05F4]/g, '').replace(/\([^)]*\)|`/g, ' ')
    .replace(/([\u05D0-\u05EA])(\d)/g, '$1 $2')
    .replace(/(\d(?:[.,]\d+)?\s*[*xX]\s*)?\d+(?:[.,]\d+)?\s*(קילו|קג|גרם|גר|ג|מל|ליטר|לי|ל|יחידות|יחי|יח|גלילים|גליל|גל)(?![\u05D0-\u05EA])/g, ' ');
  return text.split(/[^A-Za-z0-9.%\u05D0-\u05EA]+|\.(?!\d)/).filter((word) => word &&
    !/^[\u05D0-\u05EA]$/.test(word) && !SAME_PRODUCT.has(word) && !/^[\d.]+$/.test(word) && !(/^[A-Za-z]{3,}$/.test(word)));
}

/** Some stores write potatoes in short, and so do people. */
const spelled = (name) => String(name).replace(/^\s*(תפו["'\u05F3\u05F4]?א|תפו["'\u05F3\u05F4]?ד|תפודים)(?![\u05D0-\u05EA])/, 'תפוח אדמה');

// What people mean by the plain name, whichever of these words a store adds.
const ORDINARY = [[/^ תפוח(י)? אדמה /, 'לבן אדום גורמה'], [/^ סלק /, 'אדום'], [/^ כרוב /, 'לבן'], [/^ עגבני/, 'מגי'], [/^ שזיפי?ם? /, 'אדום ירוק צהוב']]
  .map(([item, words]) => [item, words.split(' ')]);

/** The name of a product for comparing. Kept, because each item goes through all products. */
const nameKeys = new WeakMap();
function nameKey(product) {
  if (!nameKeys.has(product)) nameKeys.set(product, key(spelled(product[1])));
  return nameKeys.get(product);
}

/** A short code is a store's own: 164 is turnip in one store and mushrooms in another. */
const isUnclear = ([code, , , stores]) => code.length < 8 && stores.length > 1;

/**
 * Products that belong to a saved rule but are not in it: the same rows as its
 * products, from a store or a day that came later. codes and kind: from the rule.
 * Returns [{ barcode, name, size, stores }]. Rows that were not ticked stay out.
 */
function sameRows(products, texts, codes, kind) {
  const saved = new Set(codes);
  return groupProducts(products, texts).filter((group) => !kind || group.kind === kind)
    .flatMap((group) => group.rows).filter((row) => row.products.some((product) => saved.has(product.barcode)))
    .flatMap((row) => row.products).filter((product) => !saved.has(product.barcode))
    .slice(0, Math.max(0, MAX_CODES - saved.size));
}

/*
 * Herbs and leaves are sold by the bunch, and most stores give no weight for one. So here "1" is one
 * bunch, whatever it weighs. Each entry: the spellings, on lists and in the stores, and the words
 * that do not make it another product. Garlic is counted too: "1" is a head, not a kilo. What is frozen, dried or ready to eat is kept apart.
 */
const BUNCHES = [
  ['פטרוזיליה פטרוזליה פטרוזילה פטרוסיליה פטרזיליה', ''], ['כוסברה כוזברה קוסברה', ''], ['שמיר', ''], ['נענע נעננע', ''], ['בזיליקום בזיליקים ריחן', ''],
  ['עירית', 'שומית'], ['טימין תימין', 'קורנית'], ['רוזמרין', ''], ['מרווה', ''], ['חסה', 'ערבית רומית רגילה עגולה שלמה'], ['סלרי כרפס', 'עלים אמריקאי ראש'],
  ['תרד', 'עלים ניוזילנדי ניו זילנדי בייבי'], ['רוקט', ''], ['קייל', ''], ['מנגולד', 'עלים'], ['צנונית', ''], ['בצל ירוק', ''],
  ['שום', 'יבש ארוז ייבוא יבוא סין']
].map(([names, same]) => ({ names: names.startsWith('בצל') ? [names] : names.split(' '), same: new Set(same.split(' ')) }));
// Farms, packing and supervision. "גלאט" and "מהדרין" stay: some homes buy only those.
const BUNCH_WORDS = new Set('חסלט יבולי הכפר שדות בעמק העמק מרינה גומי תקומה תקומ דרלן דרל קרפ כשר כשרה עדח בדץ בדצ מארז מגשית שטוף ארוז ארוזה תוצרת מהשורש רמילוי לא כ'.split(' '));
const BUNCH_KINDS = [
  ['frozen', 'קפוא', /קפוא|מוקפא|דורות|בריאבוע|מדליונ|סנפרוסט/],
  ['dried', 'מיובש', /טחונ|טחון|יבש|צנצנת|מיכל|תבלין/],
  ['special', 'סוגים אחרים', /קצוצ|קצוץ|חתוכ|חתוך|חיתוך|רוטב| סלט(?= |$)|חומוס|מטבוחה|אסלי|כתוש|קלוף|גבישי|קונפי|פלחים|שאטה|סימפוניה|כבוש|שורש(?!$)| עם |קוסמ|אש ווליום|אורגני/]
];
const bunchOf = (text) => BUNCHES.find(({ names }) => names.some((name) => (key(text) + ' ').startsWith(` ${name} `)));

/** The rows of a bunch. More words in the item, such as "חסה לאליק", must be in the name of the product. */
function groupBunches(products, text, bunch) {
  const name = bunch.names.find((one) => (key(text) + ' ').startsWith(` ${one} `));
  const more = key(text).trim().slice(name.length).split(' ').filter(Boolean);
  const groups = new Map();
  for (const product of products) {
    if (isUnclear(product) || product[2] || product[5] === 'l' || bunchOf(product[1]) !== bunch) continue;
    const full = nameKey(product);
    if (!more.every((word) => full.includes(' ' + word))) continue;
    // Ten grams of a herb are a spice, also when the name does not say so.
    const [type, label] = BUNCH_KINDS.find(([, , words]) => words.test(bunch.same.has('יבש') ? full.replace(' יבש', '') : full)) || (product[4] > 0 && product[4] <= .02 ? BUNCH_KINDS[1] : ['fresh', 'טרי']);
    if (!groups.has(type)) groups.set(type, { type, label, kind: '', size: 0, rows: new Map() });
    const ignored = type === 'fresh' ? [...bunch.same, ...BUNCH_WORDS] : [];
    const words = productWords(product[1].replace(/(^|\s)א\.?\s?א(דמה)?(?=\s|$)/g, ' ')).filter((word) => !ignored.includes(word) || more.includes(word));
    const known = words.join(' ').split(' ').filter((word) => !bunch.names.some((one) => one.split(' ').includes(word)));
    const id = known.map(stem).sort().join(' ');
    const { rows } = groups.get(type);
    if (!rows.has(id)) rows.set(id, { name: [bunch.names[0], ...known].join(' '), size: 0, kind: '', unitPrice: 0, all: [] });
    rows.get(id).all.push(product);
  }
  return ['fresh', ...BUNCH_KINDS.map(([type]) => type)].filter((type) => groups.has(type)).map((type) => {
    const group = groups.get(type);
    const rows = [...group.rows.values()].map(({ all, ...row }) => {
      // The script can't compare a bunch without a weight with one that has it, so the second kind counts only in stores without the first.
      const plain = all.filter((p) => !p[4]);
      const covered = new Set(plain.flatMap((p) => p[3]));
      const list = [...plain, ...all.filter((p) => p[4] && !p[3].some((id) => covered.has(id)))].sort((a, b) => a[6] - b[6]);
      return { ...row, stores: [...new Set(list.flatMap((p) => p[3]))], products: list.map((p) => ({ barcode: p[0], name: p[1], size: 0, stores: p[3].length })) };
    });
    return { ...group, rows: rows.sort((a, b) => b.stores.length - a.stores.length || a.name.length - b.name.length) };
  });
}

/**
 * The products that fit an item, for the owner to tick, as groups of real
 * products: [{ type, label, size, kind, rows: [{ name, size, kind, unitPrice,
 * stores, products: [{ barcode, name, size, stores }] }] }]. The likely group comes first.
 * texts: the item, or a list with its other names as well.
 *
 * The same product of all brands, stores and pack sizes is one row. The size
 * tells what "1" means, so it is the usual one and not that of the first or the
 * cheapest product. For several ticked rows take usualSize(rows).
 */
function groupProducts(products, texts) {
  for (const text of [].concat(texts)) {
    const bunch = bunchOf(text);
    const groups = bunch ? groupBunches(products, text, bunch) : [];
    if (groups.length) return groups;
  }
  const found = new Map();
  for (const text of [].concat(texts)) {
    const [first, ...rest] = key(spelled(text)).trim().split(' ');
    if (!first) continue;
    for (const product of products) {
      if (isUnclear(product)) continue;
      const name = nameKey(product);
      if (stem(name.trim().split(' ')[0]) === stem(first) && rest.every((word) => name.includes(' ' + word)) &&
        (first.startsWith('תפוח') ? name.includes(' אדמה') === rest.includes('אדמה') : true)) found.set(product[0], product);
    }
  }
  const typed = [].concat(texts).map((text) => key(spelled(text)) + ' ');
  const ordinary = (ORDINARY.find(([item]) => typed.some((text) => item.test(text)))?.[1] || []).filter((word) => !typed.some((text) => text.includes(` ${word} `)));
  const types = new Map();
  for (const product of found.values()) {
    const name = nameKey(product);
    const [type, label] = KIND_WORDS.find(([, , words]) => words.test(name)) || ['main', 'הסוג הרגיל'];
    if (!types.has(type)) types.set(type, { type, label, all: [] });
    types.get(type).all.push(product);
  }
  // Tinned and fresh are kept apart only where fresh is what people usually mean, not for tuna.
  const isFresh = ({ all }) => all.filter((p) => p[2]).length * 5 >= all.length;
  if (types.has('main') && types.has('tinned') && !isFresh(types.get('main'))) {
    types.get('main').all.push(...types.get('tinned').all);
    types.delete('tinned');
  }
  const order = ['main', ...KIND_WORDS.map(([type]) => type)];
  return [...types.values()].sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type)).map(({ type, label, all }) => {
    // The measure most of them share. Those without a known size count only when no size is known.
    const kind = mostly(all.filter((p) => p[4] > 0).map((p) => [p[5], p[3].length])) || '';
    let list = all.filter((p) => (kind ? p[4] > 0 && p[5] === kind : true));
    const price = (p) => (p[4] > 0 ? p[6] / p[4] : 0);
    // A price far below the others is nearly always a mistake in the size, and would win every order.
    const middle = list.map(price).sort((a, b) => a - b)[Math.floor(list.length / 2)];
    list = list.filter((p) => price(p) >= middle * 0.15);
    const rows = new Map();
    for (const p of list) {
      const all = productWords(spelled(p[1]));
      const words = p[2] ? all.filter((word) => !ordinary.includes(word)) : all;
      const id = words.map(stem).sort().join(' ');
      if (!rows.has(id)) rows.set(id, { name: words.join(' ') || p[1], size: 0, kind, unitPrice: Infinity, stores: [], products: [] });
      const row = rows.get(id);
      row.loose ||= !!p[2];
      row.unitPrice = Math.min(row.unitPrice, Math.round(price(p) * 100) / 100);
      row.stores = [...new Set([...row.stores, ...p[3]])];
      row.products.push({ barcode: p[0], name: p[1], size: p[4], stores: p[3].length });
    }
    rows.forEach((row) => { row.size = usualSize([row]); });
    const fresh = type === 'main' && isFresh({ all });
    return {
      type: fresh ? 'fresh' : type, label: fresh ? 'טרי' : label, kind,
      size: usualSize([...rows.values()]),
      rows: [...rows.values()].sort((a, b) => a.unitPrice - b.unitPrice || b.stores.length - a.stores.length)
    };
  }).filter((group) => group.rows.length);
}

/** The pack size that most of these products have, for the rule that is saved. 0: not known. */
function usualSize(rows) {
  return mostly(rows.flatMap((row) => row.products.map((p) => [p.size, p.stores]))) || 0;
}

/** pairs: [[value, votes]]. The value with the most votes. */
function mostly(pairs) {
  const votes = new Map();
  pairs.forEach(([value, count]) => votes.set(value, (votes.get(value) || 0) + count));
  return [...votes].sort((a, b) => b[1] - a[1])[0]?.[0];
}

/** Searches the product list on the phone. The typed words are not sent anywhere. */
function findProducts(products, text, most = 30) {
  const words = key(text).split(' ').filter(Boolean);
  if (!words.length) return [];
  return products.filter(([, name]) => words.every((word) => key(name).includes(' ' + word)))
    .sort((a, b) => b[3].length - a[3].length || a[1].length - b[1].length)
    .slice(0, most);
}
