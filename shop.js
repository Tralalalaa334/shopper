/*
 * The order screens (owner only): shopping rules, the exact list with the store
 * that is cheapest for it, changing a product, and approving what was ordered.
 * The words of the list stay on this phone while comparing. price-client.js
 * sends the price script codes and quantities only.
 */

// Stores that have a picture in art/, as store-<id>.webp. A store that is not here shows its name alone.
// The shop in the question before an order uses the value of its row in Config, such as separate-produce.
const STORE_PICTURES = ['rami-levy', 'shufersal', 'carrefour', 'victory', 'baladi', 'separate-produce'];
const STORE_NAMES = {
  'rami-levy': ['רמי לוי', 'Rami Levy'],
  victory: ['ויקטורי', 'Victory'],
  carrefour: ['קרפור', 'Carrefour'],
  shufersal: ['שופרסל', 'Shufersal'],
  baladi: ['סופר בלדי', 'Super Baladi'],
  ramzii: ['Ramzii', 'Ramzii']
};
const BALADI = 'baladi';     // No prices of its own. Compared by hand, on trial.
const RAMZII = 'ramzii';     // Not a store: its page compares stores, with prices that are renewed once a day.
const DIRECT_STORES = ['rami-levy', 'carrefour', BALADI]; // Their own cart opens by codes, tried by hand. The others go through Ramzii until a link of theirs was tried.
const RAMZII_CHAINS = PRICE_STORES; // Baladi is not on Ramzii.
const OLD_LIMIT = 10;        // Products of one item before version 1.8.
const FIRST_OPTIONS = 5;   // Products to change to. The rest opens with a tap.
const FIRST_ROWS = 12;       // Of one kind of product. The rest opens with a tap.

const shopDialog = document.querySelector('#shop-dialog');
let shop = null;             // What the order screens show now. See openShop().
let pricing = null;          // The newest prices on their way: { openedAt, waiting: Set of stores, stores: { id: answer } }.
const sameRow = new Map();  // Item: more codes from the rows that were chosen. See findSameRows().
let products = null;         // All products of the stores. Kept until the app is closed.

const storeName = (id) => STORE_NAMES[id]?.[prefs.lang === 'he' ? 0 : 1] || id;
const storeTitle = (id) => h('span', { class: 'store-name' },
  STORE_PICTURES.includes(id) && h('img', { src: `art/store-${id}.webp`, alt: '' }), h('span', {}, storeName(id)));
const pricesReady = () => isOwner() && Boolean(prices);

// The prices app is a separate Android app of ours. It brings the files of the stores that Google can't reach.
const PHONE_STORES = ['carrefour', 'victory'];
const PHONE_HOURS = 4;
const canUsePriceApp = () => pricesReady() && /Android/.test(navigator.userAgent);

function setPriceApp(on) {
  prices = { ...prices, app: on };
  store.set('prices', prices);
}

/** PRIVACY: gives the prices app the address and passcode of the PRICE sheet, never those of the family list. Call it in a tap. */
function connectPrices() {
  try {
    connectPriceApp(prices.url, prices.token);
  } catch {
    return false;
  }
  setPriceApp(true);
  return true;
}

/** On the totals: the only other way in which the prices app opens. */
const priceAppLink = () => canUsePriceApp() && (!prices.app || !PHONE_STORES.some((id) => pricing?.waiting.has(id))) && (prices.app
  ? quiet('app:update', t('priceAppUpdate'), () => {
    bringPhonePrices(true);
    beginPrices(true);
    renderShop();
  })
  : quiet('app:connect', t('priceAppConnect'), () => {
    if (!connectPrices()) return shopMessage(t('priceAppFailed'));
    renderShop();
  }));

/** The prices app was here too long ago, or never. It also works by itself in the background every few hours, when Android lets it. */
const phonePricesOld = () => {
  const checked = store.get('phoneChecked', {});
  return PHONE_STORES.some((id) => !(Date.now() - Date.parse(checked[id]) < PHONE_HOURS * 3600000));
};

function keepPhoneTime(id, answer) {
  if (PHONE_STORES.includes(id) && answer?.checkedAt) store.set('phoneChecked', { ...store.get('phoneChecked', {}), [id]: answer.checkedAt });
}

/** Asks the price sheet when the phone last brought prices, so that an order opens the prices app only when it must. */
let phoneAsked = 0;
function askPhoneTimes() {
  if (!canUsePriceApp() || !prices.app || Date.now() - phoneAsked < 600000) return;
  phoneAsked = Date.now();
  PHONE_STORES.forEach((id) => callPrices('update', { store: id }).then((answer) => keepPhoneTime(id, answer)).catch(() => {}));
}

/** Opens the prices app, only when its prices are old. Call it in a tap. */
function bringPhonePrices(always = false) {
  if (always || phonePricesOld()) openPriceApp();
}

/**
 * Asks for the newest prices while the questions are answered, so nobody waits
 * for them. Totals that are on the screen are counted again when a store is done.
 */
function beginPrices(again = false) {
  if (!pricesReady() || (!again && pricing && (pricing.waiting.size || Date.now() - pricing.openedAt < 600000))) return;
  const run = pricing = { openedAt: Date.now(), waiting: new Set(PRICE_STORES), stores: {} };
  refreshPrices(prices.url, prices.token, (id, answer) => {
    if (pricing !== run) return;
    run.waiting.delete(id);
    run.stores[id] = answer || { state: 'failed', reason: 'unreachable' };
    keepPhoneTime(id, answer);
    if (!shop?.entries) return;
    if (answer && shop.full) compare(true);
    else if (answer) shop.newer = true; // Came while the first totals are being made.
    else if (['stores', 'totals'].includes(shop.view)) renderShop();
  });
}

const money = (value, exact = false) => '₪' + (exact ? value.toFixed(2) : Math.round(value));
/** By the words of medicines, and by every word that sorts into the medicine part of the pharma list. */
const isMedicine = (name) => {
  if (!isMedical(name) && FOOD_AND_HOME.some((word) => mentions(name, word))) return false;
  if (NOT_MEDICAL.some((word) => mentions(name, word))) return false; // Coffee capsules.
  return isMedical(name) || Boolean(matchWords(name, [...config().words, ...MORE_WORDS].filter((entry) => entry.category === 'medicine')));
};
/** Written by the owner in the favorites, the recipes or the rules. A medicine gets there only with the button "add anyway". */
const isKept = (title) => [...['staples', 'vegetables', 'fruit'].flatMap((group) => forOrder(config()[group] || []))].some((entry) => sameText(entry.labelHe, title) || sameText(entry.labelEn, title)) ||
  recipesNow().some((recipe) => recipe.ingredients.some((one) => sameText(one.name, title))) || Boolean(ruleOf(title));
/** Let in just now, on the screen that is open. It is kept when the screen is saved. */
const letIn = (title) => Boolean(shop?.allowed?.has(sortKey(title)));
/**
 * PRIVACY: may this item not go to a store? Medicines stay here, except one that
 * the owner let in by its own name. That never opens the way to another one.
 */
const isBlocked = (title) => isMedicine(title) && !letIn(title) && !isKept(title);
/** The products of an item that was let in are medicines too. For every other item they are blocked. */
const isBlockedProduct = (name, title) => isBlocked(title) || (isMedicine(name) && !isMedicine(title) && !isMedicine(ruleOf(title)?.only || ''));
const ruleOf = (title) => (server?.rules || []).find((rule) => sameText(rule.item, title));

/* ---------- The screen itself ---------- */

function openShop(view, more = {}) {
  shop = { view, ...more };
  renderShop();
  if (!shopDialog.open) shopDialog.showModal();
}

function closeShop() {
  shop = null;
  store.set('trip', null);
  if (shopDialog.open) shopDialog.close();
}

function showShop(view, more = {}) {
  Object.assign(shop, { view, message: '' }, more);
  saveTrip();
  renderShop();
  $('#shop-body').scrollTop = 0;
  $('#shop-title').focus();
}

/*
 * The phone may close the app while a store is open. So from the exact list on, the
 * order is kept on this phone and opens again at the same place.
 */
const TRIP_VIEWS = { stores: 3, totals: 3, send: 3, opened: 24 }; // For how many hours.

function saveTrip(more = {}) {
  const now = { ...shop, ...more };
  if (!order || !TRIP_VIEWS[now.view] || !now.full && now.view !== 'opened') return;
  const { view, ids, unmatched, full, partly, closed, baladi, check, chosen, sending, lines, counting, off, sent, absent } = now;
  store.set('trip', {
    at: Date.now(), order: { id: order.id, entries: order.entries, out: [...order.out], byHand: [...order.byHand], picks: [...order.picks] },
    shop: { view, ids, unmatched, full, partly, closed, baladi, check, chosen, sending, lines, counting: Boolean(counting) },
    off: lines && off ? lines.flatMap((line, i) => (off.has(line) ? [i] : [])) : [], sent: sent && [...sent], absent: absent && [...absent]
  });
}

/** Called once, when the app opens. */
function resumeTrip() {
  const trip = store.get('trip', null);
  if (!trip || !isOwner()) return;
  if (!(Date.now() - trip.at < TRIP_VIEWS[trip.shop.view] * 3600000)) return store.set('trip', null);
  order = {
    ...newOrder(), ...trip.order, step: 'final',
    out: new Set(trip.order.out), byHand: new Map(trip.order.byHand), picks: new Map(trip.order.picks)
  };
  openShop(trip.shop.view, {
    ...trip.shop, message: '', entries: order.entries,
    off: new Set(trip.off.map((i) => trip.shop.lines[i])), sent: new Set(trip.sent || []), absent: new Set(trip.absent || [])
  });
  if (trip.shop.view === 'opened') return;
  if (shop.counting) recount();
  beginPrices();
}

const SHOP_VIEWS = {
  rules: { title: 'rulesTitle', draw: drawRules, back: closeShop },
  pick: { title: 'choosingTitle', draw: drawPick, back: () => showShop('rules') },
  prices: { title: 'sendTitle', draw: drawPrices, back: backToStart },
  stores: { title: 'storesTitle', draw: drawStorePage, back: backToStart },
  totals: { title: 'sendTitle', draw: drawTotals, back: () => (anyStore() ? showShop('stores') : backToStart()) },
  send: { title: 'sendTitle', draw: drawSend, back: () => (shop.full ? backToTotals() : backToOrder()) },
  opened: { title: 'openedTitle', draw: drawOpened, back: () => (shop.full && shop.sending.total ? backToTotals() : showShop('send')) }
};

/** Draws again around the line that is being typed in. A phone keyboard loses the word when its field is replaced. */
function fill(box, nodes) {
  const field = document.activeElement;
  const key = isTextField(field) && box.contains(field) && field.dataset.key;
  const has = (node) => node.dataset?.key === key || node.querySelector?.(`[data-key="${CSS.escape(key)}"]`);
  const old = key && [...box.children].find((node) => node.contains(field));
  const at = old && old.matches('input, .quick-add') ? nodes.findIndex(has) : -1;
  if (at < 0) return box.replaceChildren(...nodes);
  [...box.childNodes].forEach((node) => node !== old && node.remove());
  old.before(...nodes.slice(0, at));
  old.after(...nodes.slice(at + 1));
}

function renderShop() {
  if (!shop) return;
  const focusKey = document.activeElement?.dataset?.key;
  const { title, draw } = SHOP_VIEWS[shop.view];
  $('#shop-title').textContent = t(title);
  const { body, foot = [] } = draw();
  const clean = (nodes) => nodes.flat().filter(Boolean);
  fill($('#shop-body'), clean(body));
  fill($('#shop-foot'), clean(foot));
  showMessage();
  if (focusKey && document.activeElement?.dataset?.key !== focusKey) shopDialog.querySelector(`[data-key="${CSS.escape(focusKey)}"]`)?.focus();
}

function shopMessage(text) {
  if (!shop) return;
  shop.message = text;
  showMessage();
}

function showMessage() {
  setMessage($('#shop-message'), shop.message || '');
  $('#shop-anyway').hidden = !shop.message || shop.anyway?.message !== shop.message;
}

/** Says that a name looks like a medicine. The button lets in this one name, and does again what was asked. */
function offerAnyway(message, name, again) {
  shop.anyway = { message, name, again };
  shopMessage(message);
}

document.querySelector('#shop-anyway').addEventListener('click', () => {
  const { name, again } = shop.anyway;
  (shop.allowed ||= new Set()).add(sortKey(name));
  shopMessage('');
  again();
});

const primary = (key, text, onclick, disabled = false) =>
  h('button', { type: 'button', class: 'primary', 'data-key': key, onclick, disabled }, text);
const quiet = (key, text, onclick) => h('button', { type: 'button', class: 'link-button', 'data-key': key, onclick }, text);
/** The picture of a kind of product. The likely kind has the picture of the item itself. */
const KIND_PICTURES = { tinned: 'can', frozen: 'frozen', dried: 'bag', special: 'bag', found: 'bag' };
const packSize = ({ size, kind }) => (size > 0 && ['kg', 'l', 'pcs'].includes(kind)
  ? size < 1 ? t('small_' + kind, { count: Math.round(size * 1000) }) : t('size_' + kind, { count: size }) : '');
const hint = (text) => h('p', { class: 'hint' }, text);
const caption = (text) => h('h3', {}, text);
const paperSlip = (small, text) => h('div', { class: 'ask slip' }, h('small', {}, small), h('strong', {}, h('bdi', {}, text)));

/** One row with a box to tick. */
function tickRow(key, on, text, side, onclick, note = '') {
  return h('li', { class: 'item' },
    h('button', { type: 'button', class: 'check', role: 'checkbox', 'data-key': key, 'aria-checked': String(on), 'aria-label': text, onclick }),
    h('button', { type: 'button', class: 'item-body', tabindex: '-1', 'aria-hidden': 'true', onclick },
      h('span', { class: 'item-line' }, h('span', { class: 'item-title' }, h('bdi', {}, text)), side && h('span', { class: 'item-quantity' }, side)),
      note && h('span', { class: 'item-detail' }, note)));
}

/** Calls the price script, with the errors of the app. */
async function callPrices(action, extra) {
  try {
    return await askPrices(prices.url, prices.token, action, extra);
  } catch (error) {
    // A request that took too long has a number as its code, which is not one of ours.
    const code = typeof error.code === 'string' ? error.code : '';
    throw new ApiError(code === 'AUTH' ? 'PRICE_AUTH' : code || (error instanceof SyntaxError ? 'BAD_RESPONSE' : 'PRICES'), error.message);
  }
}

/* ---------- Shopping rules ---------- */

/** The brand or kind that the owner insists on for an item: "Oppenheimer" for chocolate chips, also for "dark chocolate chips". */
const brandFor = (title) => {
  const exact = ruleOf(title);
  if (exact) return exact.only || '';
  return (server?.rules || []).filter((rule) => rule.only && mentions(title, rule.item))
    .sort((a, b) => b.item.length - a.item.length)[0]?.only || '';
};
const withBrand = (title) => {
  const brand = brandFor(title);
  return brand && !mentions(title, brand) ? `${title} ${brand}` : title;
};
const hasProducts = (title) => Boolean(ruleOf(title)?.products.length);
/** What will do for an item in this order: chosen or proposed now, else from the rules. */
const productsFor = (title) => order?.picks.get(sortKey(title)) || (hasProducts(title) ? ruleOf(title) : null);

function drawRules() {
  const rules = server?.rules || [];
  bringPhotos(rules.flatMap((rule) => rule.products.slice(0, 3)), drawPhotos); // One of the first three may have a photo.
  const { rule: open } = shop;
  const edit = (rule) => {
    shop.rule = rule;
    shop.message = '';
    renderShop();
  };
  return {
    body: [
      paperSlip(t('ruleUsual'), t('ruleCheapest')),
      rules.length ? caption(t('rulesAgreed')) : hint(t('rulesNone')),
      h('ul', {}, ...rules.map((rule) => {
        const mine = open && open.was === rule.item;
        const [first] = rule.products;
        return h('li', { class: 'rule' }, h('button', {
          type: 'button', class: 'item-body', 'data-key': 'rule:' + rule.item, 'aria-expanded': String(Boolean(mine)),
          onclick: () => edit(mine ? null : { was: rule.item, item: rule.item, only: rule.only || '' })
        },
        lookOf(rule.item, rule.products.find((product) => photoOf(product.barcode))?.barcode),
        h('span', { class: 'item-line' }, h('span', { class: 'item-title' }, h('bdi', {}, rule.item)), h('span', { class: 'edit' }, t(mine ? 'close' : 'edit'))),
        rule.only && h('span', { class: 'item-detail' }, t('ruleBrand', { brand: rule.only })),
        first && h('span', { class: 'item-detail' }, h('bdi', {}, first.name), rule.products.length > 1 && ' ' + t('ruleMore', { count: rule.products.length - 1 }))),
        mine && drawRule(open));
      })),
      open && !open.was && drawRule(open)
    ],
    foot: [addLine('rule-new', t('ruleNew'), (item) => {
      const known = ruleOf(item);
      edit({ was: known?.item || '', item: known?.item || item, only: known?.only || '' });
      shopDialog.querySelector('[data-key="rule-only"]').focus();
    }, '120')]
  };
}

function drawRule(rule) {
  const field = (name, text, placeholder = '') => h('label', {}, h('span', {}, text), h('input', {
    maxlength: name === 'only' ? '60' : '120', autocomplete: 'off', dir: 'auto', enterkeyhint: 'done', value: rule[name], placeholder, 'data-key': 'rule-' + name,
    oninput: (event) => { rule[name] = event.target.value.trim(); }
  }));
  return h('div', { class: 'favorite-details inner' },
    field('item', t('ruleItem')), field('only', t('ruleOnlyField'), t('ruleOnlyHint')),
    pricesReady() && quiet('rule-products', t('ruleProducts'), () => saveRuleText(true)),
    h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'secondary', 'data-key': 'rule-save', onclick: () => saveRuleText() }, t('save')),
      rule.was && h('button', { type: 'button', class: 'danger', 'data-key': 'rule-remove', onclick: () => removeRule(rule) }, t('ruleRemove'))));
}

/** Sends one rule. No products and no brand removes it. */
async function putRule({ item, products: chosen = [], only = '' }, size = chosen[0]?.size || 0, kind = chosen[0]?.kind || '') {
  const reply = await callApi(connection, 'saveRule', {
    rule: { item, only, products: chosen.map(({ barcode, name }) => ({ barcode, name })), size, kind, anyway: !isBlocked(item) }
  });
  server.rules = reply.rules;
  sameRow.delete(item);
  store.set('server', server);
}

/** Runs a change of the rules. Returns false when it did not work, and says why. */
async function changeRules(work) {
  const here = shop;
  shopDialog.querySelectorAll('.inner button').forEach((node) => { node.disabled = true; });
  try {
    await work();
    if (shop !== here) return false;
    Object.assign(shop, { rule: null, message: '' });
    renderShop();
    return true;
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (shop !== here) return false;
    shop.message = errorText(error);
    renderShop();
    return false;
  }
}

/** toProducts: products are chosen next, so a brand is not needed. */
async function saveRuleText(toProducts = false) {
  const { was, item, only } = shop.rule;
  if (!sortKey(item)) return shopMessage(t('favoritesNoName'));
  const medicine = [item, only].find((text) => isMedicine(text) && !letIn(text) && !(was && [was, ruleOf(was)?.only].some((kept) => sameText(kept || '', text))));
  if (medicine) return offerAnyway(t('ruleMedicine'), medicine, () => saveRuleText(toProducts));
  const before = was ? ruleOf(was) : null;
  if (!sameText(was, item) && ruleOf(item)) return shopMessage(t('ruleTwice'));
  // Products that were chosen for another brand no longer fit.
  const chosen = before && (before.only || '') === only ? before.products : [];
  if (!only && !chosen.length) {
    if (toProducts) return pickFor(item);
    return shopMessage(t('ruleNothing'));
  }
  const saved = await changeRules(async () => {
    await putRule({ item, only, products: chosen }, before?.size, before?.kind);
    if (was && !sameText(was, item)) await putRule({ item: was });
  });
  if (saved && toProducts) pickFor(item);
}

const removeRule = (rule) => changeRules(() => putRule({ item: rule.was }));

/* ---------- Choosing products for an item ---------- */

function pickFor(title) {
  const rule = ruleOf(title);
  shop.pick = {
    title, search: '',
    // By code. size and stores: see usualSize() in price-client.js.
    ticked: new Map((rule?.products || []).map((product) => [product.barcode, { ...product, size: rule.size, kind: rule.kind, stores: 1 }])),
    open: null, // The kinds that are open. At first the likely one.
    all: new Set() // The kinds that show every row.
  };
  showShop('pick');
  loadProducts();
}

async function loadProducts() {
  if (products) return;
  const here = shop;
  try {
    products = (await callPrices('products')).products;
    if (shop === here && shop.view === 'pick') renderShop();
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (shop !== here || shop.view !== 'pick') return;
    shop.message = errorText(error);
    renderShop();
  }
}

/** The products that fit, one row for each real product, by kind. */
function proposals(title) {
  const brand = brandFor(title);
  const names = [title, ...otherNames(title), ...(brand ? [withBrand(title)] : [])];
  return groupProducts(products, names).map((group) => allowedRows(group, title, brand)).filter((group) => group.rows.length);
}

/** PRIVACY: medicine is not offered, whatever the stores sell, except for an item that was let in. */
function allowedRows(group, title, brand = '') {
  const rows = group.rows.map((row) => ({
    ...row, products: row.products.filter((product) => !isBlockedProduct(product.name, title) && (!brand || mentions(product.name, brand)))
  })).filter((row) => row.products.length);
  return { ...group, rows };
}

/** A search shows what it finds, also when another word comes first in the name. */
function searchRows(text, title) {
  const groups = groupProducts(products, text).map((group) => allowedRows(group, title)).filter((group) => group.rows.length);
  if (groups.length) return groups;
  const rows = findProducts(products, text).map(([barcode, name, , stores, size, kind, price]) => ({
    name, size, kind, unitPrice: size > 0 ? price / size : 0, stores, products: [{ barcode, name, size, stores: stores.length }]
  }));
  const group = allowedRows({ type: 'found', kind: '', rows }, title);
  return group.rows.length ? [group] : [];
}

const perUnit = (product) => product.unitPrice > 0
  ? t('per_' + product.kind, { price: money(product.unitPrice, true) }) : '';

function drawPick() {
  const { pick } = shop;
  const { title } = pick;
  if (products && pick.shown !== title + '|' + pick.search) {
    pick.shown = title + '|' + pick.search;
    pick.groups = pick.search ? searchRows(pick.search, title) : proposals(title);
    pick.open = new Set(pick.search ? pick.groups.map((group) => group.type) : pick.groups.slice(0, 1).map((group) => group.type));
  }
  const groups = products ? pick.groups : [];
  const offered = new Set(groups.flatMap((group) => group.rows).flatMap((row) => row.products.map((product) => product.barcode)));
  // Chosen before, and not in the stores under this name now.
  const before = pick.search ? [] : [...pick.ticked.values()].filter((product) => product.barcode !== product.name && !offered.has(product.barcode));
  const isOn = (row) => row.products.some((product) => pick.ticked.has(product.barcode));
  const setRow = (row, on) => row.products.forEach((product) =>
    (on ? pick.ticked.set(product.barcode, { ...product, kind: row.kind, unitPrice: row.unitPrice }) : pick.ticked.delete(product.barcode)));
  const drawAgain = () => {
    shop.message = '';
    renderShop();
  };
  const row = (one) => tickRow('pick:' + one.products[0].barcode, isOn(one), one.name, perUnit(one), () => {
    setRow(one, !isOn(one));
    drawAgain();
  }, [one.stores.length > 1 ? t('pickStores', { count: one.stores.length }) : storeName(one.stores[0]), packSize(one)].filter(Boolean).join(', '));
  const drawGroup = (group) => {
    const { type, rows } = group;
    const open = pick.open.has(type);
    const every = rows.every(isOn);
    const shown = pick.all.has(type) ? rows : rows.slice(0, FIRST_ROWS);
    const name = type === 'main' ? title : t('kind_' + type);
    return [
      h('div', { class: open ? 'kind' : 'kind closed' }, pictureOf(KIND_PICTURES[type]) || favoritePicture({ labelHe: title }, 'staples'),
        h('strong', {}, h('bdi', {}, name), h('small', {}, t(rows.length === 1 ? 'pickOne' : 'pickRows', { count: rows.length }))),
        open
          ? rows.length > 1 && h('button', {
            type: 'button', class: 'all', 'data-key': 'kind-all:' + type, 'aria-pressed': String(every), 'aria-label': `${t('pickAll')}: ${name}`,
            onclick: () => {
              rows.forEach((one) => setRow(one, !every));
              drawAgain();
            }
          }, t('pickAll'))
          : h('button', {
            type: 'button', class: 'all', 'data-key': 'kind:' + type, 'aria-expanded': 'false', 'aria-label': `${t('pickOpen')}: ${name}`,
            onclick: () => {
              pick.open.add(type);
              renderShop();
            }
          }, t('pickOpen'))),
      open && h('ul', {}, ...shown.map(row)),
      open && shown.length < rows.length && quiet('kind-more:' + type, t('pickMore', { count: rows.length - shown.length }), () => {
        pick.all.add(type);
        renderShop();
      })
    ];
  };
  return {
    body: [
      h('p', { class: 'written' }, h('small', {}, t('pickWritten')), h('strong', {}, h('bdi', {}, title))),
      brandFor(title) && hint(t('pickBrand', { brand: brandFor(title) })),
      hint(t('pickText')),
      products ? h('input', {
        class: 'search', type: 'search', autocomplete: 'off', dir: 'auto', enterkeyhint: 'search', value: pick.search, 'data-key': 'pick-search',
        placeholder: t('pickSearch'), 'aria-label': t('pickSearch'),
        oninput: (event) => {
          const text = event.target.value.trim();
          clearTimeout(pick.wait); // A search goes through tens of thousands of products, so not at every letter.
          pick.wait = setTimeout(() => {
            if (shop?.pick !== pick || shop.view !== 'pick') return;
            pick.search = text;
            renderShop();
          }, 250);
        }
      }) : hint(t(shop.message ? 'pickFailed' : 'pickLoading')),
      products && !groups.length && hint(t(brandFor(title) && !pick.search ? 'pickNoBrand' : 'pickNothing', { brand: brandFor(title) })),
      before.length > 0 && h('ul', {}, ...before.map((product) => tickRow('pick:' + product.barcode, true, product.name, '', () => {
        pick.ticked.delete(product.barcode);
        drawAgain();
      }))),
      ...groups.flatMap(drawGroup)
    ],
    foot: [
      !products && shop.message && quiet('pick:again', t('tryAgain'), () => {
        shop.message = '';
        renderShop();
        loadProducts();
      }),
      hasProducts(title) && quiet('pick:remove', t('pickRemove'), () => savePick(true)),
      primary('pick:save', t('save'), () => savePick(), !pick.ticked.size)
    ]
  };
}

/** One measure for all, the one most of them have. Those that most stores sell come first: Baladi gets only the first one. */
function toSave(chosen) {
  const kind = mostly(chosen.map((product) => [product.kind || '', product.stores])) || '';
  return chosen.filter((product) => (product.kind || '') === kind)
    .sort((a, b) => b.stores - a.stores || (a.unitPrice || 0) - (b.unitPrice || 0)).slice(0, MAX_CODES);
}

async function savePick(remove = false) {
  const here = shop;
  const { pick } = shop;
  const chosen = remove ? [] : toSave([...pick.ticked.values()]);
  const button = shopDialog.querySelector('[data-key="pick:save"]');
  button.disabled = true;
  const { title } = pick;
  try {
    await putRule({ item: title, products: chosen, only: ruleOf(title)?.only }, usualSize([{ products: chosen }]), chosen[0]?.kind || '');
    if (shop === here) showShop('rules');
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (shop !== here) return;
    button.disabled = false;
    shopMessage(errorText(error));
  }
}

/* ---------- From the approved order to prices ---------- */

/** After the owner chose what to order. */
function startShopping() {
  // What needs restocking goes on the list now, so nothing is lost if this order stops here.
  for (const entry of chosenEntries().filter((one) => one.staple)) {
    order.out.delete(entry.key);
    entry.id = entry.key = createItem({
      list: ORDER_LIST, title: entry.title, quantity: entry.quantity, category: entry.category, assignedTo: '', notes: ''
    });
    delete entry.staple;
  }
  order.restock.clear(); // They are on the list now, so going back does not add them again.
  orderDialog.close();
  if (!pricesReady()) return compareAtRamzii();
  beginPrices();
  openShop('prices', { entries: order.entries });
  countAll();
}

/** The first totals. Items that are new get a product to begin with. */
async function countAll() {
  const here = shop;
  showShop('prices');
  await proposeNew();
  if (shop === here) compare();
}

/** After a change in the order. The cart can't be opened before the totals fit it again. */
async function recount() {
  const here = shop;
  Object.assign(shop, { counting: true, message: '' });
  saveTrip();
  renderShop();
  await proposeNew();
  if (shop === here) compare(true);
}

/**
 * An item without a product gets the one that most stores sell, in all its brands, so the
 * cheapest of them wins. It is marked as new on the list. It becomes a rule only
 * when the owner sends the order, see keepNew().
 */
async function proposeNew() {
  const titles = [...new Set(chosenEntries().map((entry) => entry.title))].filter((title) => !productsFor(title) && !isBlocked(title));
  if (!titles.length) return;
  if (!products) await loadProducts();
  if (!products) return;
  const { picks } = order;
  for (const title of titles) {
    await new Promise((done) => setTimeout(done)); // Between items the screen can answer a tap.
    const [likely] = proposals(title);
    // Not the 5 kilos that cost less for a kilo. Fresh vegetables: those that are weighed, not a packed kind.
    const usual = (row) => (likely.type === 'fresh' && likely.kind ? row.loose : likely.size && row.size === likely.size) ? 1 : 0;
    const extra = (row) => row.name.split(' ').length;
    const [row] = [...(likely?.rows || [])].sort((a, b) => usual(b) - usual(a) || b.stores.length - a.stores.length || (likely.type === 'fresh' ? extra(a) - extra(b) : 0) || b.products.length - a.products.length || a.unitPrice - b.unitPrice);
    if (!row) continue;
    const chosen = toSave(row.products.map((product) => ({ ...product, kind: row.kind, unitPrice: row.unitPrice })));
    picks.set(sortKey(title), { products: chosen.map(({ barcode, name }) => ({ barcode, name })), size: row.size, kind: row.kind, fresh: true });
  }
}

/** The order was sent with these products, so next time they are not new. Tried again when the order is approved. */
async function keepNew(sent) {
  const { picks } = order;
  for (const title of new Set(order.entries.filter((entry) => sent.has(entry.key)).map((entry) => entry.title))) {
    const pick = picks.get(sortKey(title));
    if (!pick?.fresh) continue;
    try {
      await putRule({ item: title, products: pick.products, only: ruleOf(title)?.only }, pick.size, pick.kind);
      picks.delete(sortKey(title));
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      return; // It is new again next time.
    }
  }
}

/**
 * Without a price sheet there are no products to choose from, so Ramzii gets
 * the names as they are on the list. An amount that is not clear stays here.
 */
function compareAtRamzii() {
  const lines = chosenEntries().filter((entry) => !isBlocked(entry.title)).map((entry) => {
    const amount = readAmount(entry.quantity);
    const packs = amount && !amount.unit;
    const title = withBrand(hebrewName(entry.title));
    return {
      key: entry.key, check: !amount, latin: inLatin(title), qty: packs ? Math.ceil(amount.count) : 1,
      product: amount?.unit ? `${title} ${entry.quantity}` : title
    };
  });
  openShop('prices', { entries: order.entries, stores: {} });
  showSend({ id: RAMZII }, cleanLines({ id: RAMZII }, lines));
}

/** Back to "anything to add?". What was added is on the list by now. */
function backToStart() {
  closeShop();
  order.step = 'add';
  renderOrder();
  orderDialog.showModal();
}

/** Without a price sheet: back from the exact list to what is in the order. */
function backToOrder() {
  closeShop();
  prepareFinalList();
  renderOrder();
  orderDialog.showModal();
}

/** "2026-12-23T14:40" is Israel time. Today shows the hour, another day shows the date. */
const shortDay = (at) => {
  const [, month, day] = String(at).slice(0, 10).split('-').map(Number);
  return month && day ? `${day}.${month}` : '';
};

function priceTime(at) {
  if (!at) return '';
  const [day, hour] = at.split('T');
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date());
  const [, month, date] = day.split('-').map(Number);
  return day === today && hour ? hour.slice(0, 5) : `${date}.${month}`;
}

/** Only for the few seconds until the totals are here, or when they did not come. */
function drawPrices() {
  return {
    body: shop.message ? [hint(t('priceText'))] : [h('div', { class: 'frog-waits' }, h('img', { src: 'art/frog.webp', alt: '' }), h('p', {}, t('comparing')))],
    foot: [shop.message && primary('prices:again', t('tryAgain'), countAll)]
  };
}

/**
 * A store can join after the products were chosen, with codes of its own (weighed
 * vegetables above all), and older rules stopped at 10 products. A row was chosen as a whole,
 * so its other products of the same size count as chosen too. Slow, so only for some items.
 * Where a chosen product is sold it stays the only one. cut: items whose rule stopped too early.
 */
async function findSameRows(titles, cut = []) {
  if (!products) await loadProducts();
  let added = false;
  for (const title of products ? new Set(titles.filter((one) => !sameRow.has(one))) : []) {
    await new Promise((done) => setTimeout(done)); // Between items the screen can answer a tap.
    const codes = (productsFor(title)?.products || []).map((product) => product.barcode);
    const chosen = products.filter((product) => codes.includes(product[0]));
    const covered = new Set(cut.includes(title) ? [] : chosen.flatMap((product) => product[3]));
    const rows = proposals(title).flatMap((group) => group.rows).filter((row) => row.products.some((product) => codes.includes(product.barcode)));
    const others = new Set(rows.flatMap((row) => row.products.map((product) => product.barcode)));
    const more = products.filter(([code, , , stores, size, kind]) => others.has(code) && !codes.includes(code) && !stores.some((id) => covered.has(id)) &&
      chosen.some((one) => one[5] === kind && Math.abs(one[4] - size) <= size * .03)).map(([code]) => code);
    sameRow.set(title, more);
    added ||= more.length > 0;
  }
  return added;
}

/** What an order costs with the missing items as well, by what they cost elsewhere. Only to put stores in order. */
function withMissing(one, stores) {
  return one.missing.reduce((sum, item) => {
    const found = stores.flatMap((other) => other.lines.filter((line) => line.item === item).map((line) => line.price));
    return sum + (found.length ? Math.min(...found) : 0);
  }, one.total);
}

const titlesMissing = (stores) => [...new Set(stores.flatMap((one) => one.missing.map((i) => entryOf(shop.ids[i])?.title)))].filter(Boolean);

/** The owner chooses the store, never the app. quietly: newer prices came, and the screen and the chosen store stay as they are. */
async function compare(quietly = false) {
  const here = shop;
  const run = here.run = {};
  const wanted = chosenEntries().map((entry) => {
    const rule = productsFor(entry.title);
    return {
      id: entry.key, list: entry.list, title: entry.title, quantity: entry.quantity,
      barcode: isBlocked(entry.title) ? '' : [...(rule?.products || []).map((product) => product.barcode), ...(sameRow.get(entry.title) || [])].slice(0, MAX_CODES).join(','), size: rule?.size, kind: rule?.kind
    };
  });
  const { request, ids, unmatched } = buildPriceRequest(wanted);
  if (!request.length && !quietly && !products && wanted.length) return showShop('prices', { message: t('pickFailed') });
  try {
    const reply = request.length ? await callPrices('compare', { items: request }) : { stores: [] };
    if (shop !== here || here.run !== run) return;
    const priced = reply.stores.filter((one) => one.status === 'ok' && one.total !== null);
    const full = priced.filter((one) => !one.missing.length).sort((a, b) => a.total - b.total);
    const partly = priced.filter((one) => one.missing.length).map((one) => ({ ...one, about: withMissing(one, priced) })).sort((a, b) => a.about - b.about);
    const totals = {
      ids, unmatched, full, partly, closed: reply.stores.filter((one) => !priced.includes(one) && one.id !== BALADI),
      baladi: reply.stores.find((one) => one.id === BALADI && one.cartUrl), check: reply.check || [],
      counting: false
    };
    if (quietly) {
      Object.assign(here, totals);
      if (!['stores', 'totals'].includes(here.view)) return;
      setLines();
      saveTrip();
      return renderShop();
    }
    const { newer } = here;
    Object.assign(here, totals, { newer: false });
    setLines();
    // The photos are asked for now, so they are here when the store is chosen.
    bringPhotos(priced.flatMap((one) => one.lines.map((line) => ({ barcode: line.barcode, name: line.product }))), drawPhotos);
    showShop(anyStore() ? 'stores' : 'totals');
    if (newer) compare(true);
    const missing = titlesMissing(priced);
    const cut = wanted.filter((one) => one.barcode.split(',').length === OLD_LIMIT).map((one) => one.title);
    if (await findSameRows([...missing, ...cut], cut) && shop === here && here.full) compare(true);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (shop !== here || here.run !== run) return;
    if (!quietly) return showShop('prices', { message: errorText(error) });
    if (['stores', 'totals'].includes(here.view) && here.counting) {
      here.counting = 'failed';
      shop.message = errorText(error);
      renderShop();
    }
  }
}

/* ---------- Totals ---------- */

const entryOf = (key) => shop.entries.find((entry) => entry.key === key);
const titlesOf = (keys) => keys.map((key) => entryOf(key)?.title).filter(Boolean).join(', ');
const anyStore = () => shop.full.length + shop.partly.length > 0;
const chosenStore = () => [...shop.full, ...shop.partly].find((one) => one.id === shop.chosen);

const isDirect = (id) => DIRECT_STORES.includes(id);

/** Why a store has no total. An older price script gives no reason. */
function whyClosed(one) {
  if (pricing?.waiting.has(one.id)) return t('priceWait');
  if (one.status === 'nothing_found') return t('whyNothing');
  const { reason, pricedAt } = pricing?.stores[one.id] || {};
  const why = one.reason || reason;
  if (why === 'not_published' || (!why && one.id === 'rami-levy' && !pricedAt)) return t('whyNotPublished');
  return t(why === 'unreachable' ? 'whyUnreachable' : 'whyOther');
}

/** The lines of the chosen store, exactly as they will leave. */
function setLines() {
  const one = chosenStore();
  Object.assign(shop, { sending: one, lines: one ? linesOf(one) : [], off: new Set() });
  bringPhotos(shop.lines.map((line) => ({ barcode: line.barcode, name: line.product })), drawPhotos);
}

const productPicture = (title) => favoritePicture({ labelHe: title }, 'staples');
const withAmount = (entry) => [entry.title, entry.quantity !== '1' && entry.quantity].filter(Boolean).join(', ');

/** Back from the cart: to the store that was chosen, or to the choice. */
function backToTotals() {
  setLines();
  showShop(chosenStore() ? 'totals' : 'stores');
}

/** Puts an item in this order or takes it out. The list itself does not change. */
function setInOrder(key, on) {
  if (on) order.out.delete(key);
  else order.out.add(key);
  order.byHand.set(key, on);
  recount();
}

function drawTotals() {
  const one = shop.sending;
  if (!shop.counting) bringTips();
  const waiting = itemsIn(UNSORTED).filter((item) => item.status === 'needed').length;
  const outside = shop.entries.filter((entry) => order.out.has(entry.key));
  const row = (entry) => {
    const line = shop.lines.find((other) => other.key === entry.key);
    const missing = one?.missing.some((i) => shop.ids[i] === entry.key);
    const unread = !readAmount(entry.quantity);
    const note = line ? [line.qty > 1 && line.qty + ' ×', line.product].filter(Boolean).join(' ')
      : shop.counting ? '' : unread ? t('amountUnread') : missing ? t('notHere', { store: storeName(one.id) }) : t(products ? 'noProduct' : 'pickFailed');
    return h('li', {}, h('button', { type: 'button', class: 'line', 'data-key': 'line:' + entry.key, onclick: () => openProduct(entry) },
      lookOf(entry.title, line?.barcode),
      h('span', { class: 'line-name' }, h('bdi', {}, withAmount(entry)), line && order.picks.get(sortKey(entry.title))?.fresh && h('span', { class: 'new' }, t('isNew')),
        h('small', { class: line ? '' : 'bad' }, h('bdi', {}, note)), line?.check && h('small', {}, t('checkAmount'))),
      line ? h('span', { class: 'line-price' }, money(line.price, true)) : h('span', { class: 'edit' }, t('choose'))));
  };
  const ready = one && shop.lines.length > 0;
  const named = one && byName(one);
  return {
    body: [
      one ? storeCard(one) : hint(t(chosenEntries().length ? 'noStore' : 'orderEmpty')),
      one && drawStamp(one),
      !one && drawStores(),
      h('ul', { class: 'lines' }, ...chosenEntries().map(row)),
      drawTips(),
      !products && chosenEntries().some((entry) => !productsFor(entry.title)) && quiet('products:again', t('tryAgain'), recount),
      outside.length > 0 && [caption(t('chosenOut')), h('ul', { class: 'lines' }, ...outside.map((entry) => h('li', {}, h('button', {
        type: 'button', class: 'line out', 'data-key': 'back:' + entry.key, onclick: () => setInOrder(entry.key, true)
      }, productPicture(entry.title),
      h('span', { class: 'line-name' }, h('bdi', {}, withAmount(entry)), entry.elsewhere && h('small', {}, t('looksElsewhere', { list: label(listNamed(entry.elsewhere)) }))),
      h('span', { class: 'edit' }, t('putBack'))))))],
      waiting > 0 && hint(t(waiting === 1 ? 'finalOtherOne' : 'finalOther', { count: waiting }))
    ],
    foot: [
      shop.counting === 'failed' ? primary('totals:again', t('tryAgain'), recount)
        : primary('send:open', t(shop.counting ? 'comparing' : !one ? 'openNone' : named ? 'openRamziiFor' : 'openCart', { store: one ? storeName(one.id) : '' }), sendToStore, shop.counting || !ready),
      one && hint(t(named ? 'sendNamed' : one.id === 'rami-levy' ? 'sendCodesReplace' : 'sendCodes', { store: storeName(one.id) }))
    ]
  };
}

const storeParts = (one) => [
  one.delivery === null ? t('deliveryUnknown') : t('delivery', { price: money(one.delivery) }),
  t('priceFrom', { when: priceTime(one.pricedAt) }) + (pricing?.waiting.has(one.id) ? ', ' + t('priceUpdating') : '')
].join(' · ');
const storeWarnings = (one) => [
  one.missing.length > 0 && t('storeMissing', { titles: titlesOf(one.missing.map((i) => shop.ids[i])) }),
  one.belowMinimum && t('belowMinimum', { price: money(one.minimum) }), one.estimate && t('estimate'), one.salesMissing && t('salesMissing')
].filter(Boolean).map((text) => h('small', { class: 'bad' }, text));

const costOf = (one) => one.about ?? one.total;
/** Prices of a branch are not those of the online store, so they never make a store the cheapest. */
const isCheapest = (one) => shop.full.length > 1 && one === shop.full.find((other) => !other.estimate) && shop.partly.every((other) => other.about >= one.total);

/** The store that was chosen, above its list. A tap goes back to the choice. PRICE: total already holds the delivery, once. */
function storeCard(one) {
  return h('button', { type: 'button', class: 'store-card', 'data-key': 'stores:open', onclick: () => showShop('stores') },
    h('img', { src: `art/store-${one.id}.webp`, alt: '' }),
    h('span', { class: 'line-name' }, h('strong', {}, storeName(one.id)),
      (isCheapest(one) || !one.missing.length) && h('small', { class: 'good' }, isCheapest(one) ? t('storeBest', { count: shop.full.length + shop.partly.length }) : t('storeFull')), ...storeWarnings(one),
      one.stale && h('small', {}, t('priceFrom', { when: priceTime(one.pricedAt) }))),
    h('span', { class: 'store-sum' }, h('strong', {}, shop.counting ? '…' : money(one.total)), h('span', { class: 'edit' }, t('otherStores'))));
}

/** Where to buy: every store with its sum. Nothing is chosen until one is tapped. */
function drawStorePage() {
  return {
    body: [hint(t(anyStore() ? 'storesText' : 'noStore')), drawStores()],
    foot: [shop.counting === 'failed' && primary('stores:again', t('tryAgain'), recount)]
  };
}

/** The estimate, corrected by what the last real order there cost. Newer prices from the script make the correction useless. */
function guessOf(one) {
  const { guess } = one || {};
  if (!(guess?.total > 0) || shop.counting) return null;
  const paid = store.get('paid', null);
  if (!paid || paid.date <= String(guess.pricedAt).slice(0, 10)) return guess;
  const goods = guess.goods * paid.ratio;
  return { ...guess, goods, total: goods + (guess.delivery || 0), fixedAt: paid.date };
}

const PAID_RANGE = [.7, 1.4]; // Beyond it, something was probably missing in the cart.

/** What went into that cart by our own estimate, or 0 when one price is not known. */
function expectedPaid() {
  const { sending: one, lines, sent, absent } = shop;
  if (one.id !== BALADI) return 0;
  const came = lines.filter((line) => sent.has(line.key) && !absent.has(line.key));
  return came.every((line) => line.price > 0) ? came.reduce((sum, line) => sum + line.price, 0) : 0;
}

const paidRow = () => expectedPaid() > 0 && h('label', { class: 'paid' },
  h('span', {}, t('paidAsk'), h('small', {}, t('paidWhy'))),
  h('input', {
    inputmode: 'decimal', maxlength: '8', autocomplete: 'off', enterkeyhint: 'done', placeholder: '₪', value: shop.paid || '', 'data-key': 'paid',
    oninput: (event) => {
      shop.paid = event.target.value;
      shop.paidSure = false;
    }
  }));

/** Keeps how far the estimate was from the real sum, on this phone only. False when it looks wrong and was not confirmed. */
function keepPaid() {
  const text = String(shop.paid || '').replace(/[₪\s]/g, '').replace(',', '.');
  const expected = expectedPaid();
  if (!text || !expected) return true;
  const ratio = Number(text) / expected;
  if (!(ratio > 0)) return shopMessage(t('paidUnread')), false;
  if ((ratio < PAID_RANGE[0] || ratio > PAID_RANGE[1]) && !shop.paidSure) {
    shop.paidSure = true;
    return shopMessage(t('paidOdd')), false;
  }
  store.set('paid', { ratio, date: new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date()) });
  return true;
}

/** Items that are in the estimate but can't go into the cart by code, such as vegetables. */
const freshOf = (one) => (one.id === BALADI ? one.guess?.fresh || [] : []).map((i) => shop.ids[i]).filter((key) => entryOf(key) && !order.out.has(key));

/**
 * An estimate from older prices, as a card of its own under the stores. It is never ranked with them or marked as the
 * cheapest. A store's total holds its delivery and this one does not, so the same items at the cheapest store stand beside it.
 */
function guessCard(one, guess) {
  const left = titlesOf((guess.missing || []).map((i) => shop.ids[i]));
  const [store] = [...shop.full, ...shop.partly];
  const same = (guess.lines || []).map((line) => store?.lines.find((other) => other.item === line.item)?.price);
  const there = same.length && same.every((price) => price > 0) ? same.reduce((sum, price) => sum + price, 0) : 0;
  return h('button', { type: 'button', class: 'store-card other guess', 'data-key': 'store:' + one.id, onclick: () => prepareSend(one) },
    h('img', { src: `art/store-${one.id}.webp`, alt: '' }),
    h('span', { class: 'line-name' }, h('strong', {}, storeName(one.id), h('span', { class: 'way' }, t('guess'))),
      h('small', {}, [t(guess.fixedAt ? 'guessFixed' : 'guessFrom', { when: shortDay(guess.fixedAt || guess.pricedAt) }), guess.delivery !== null && t('delivery', { price: money(guess.delivery) })].filter(Boolean).join(' · ')),
      there > 0 && h('small', {}, t('guessSame', { store: storeName(store.id), price: money(there) })),
      left && h('small', { class: 'bad' }, t('guessMissing', { titles: left }))),
    h('span', { class: 'store-sum' }, h('strong', {}, money(guess.total)), h('small', {}, t(guess.delivery === null ? 'guessNoDelivery' : 'about'))));
}

/** All stores, those that have everything first, each group from the cheapest, and other ways to compare. */
function drawStores() {
  const chosen = chosenStore();
  const stores = [...shop.full, ...shop.partly];
  // The products to compare at Ramzii: from a store that has everything, else from the codes for Baladi.
  // Baladi leaves some out by our rules, so another store can hold more.
  const held = (one) => one.lines?.length || cartCodes(one.cartUrl).length;
  const all = shop.full[0] || [shop.baladi, ...stores].filter(Boolean).sort((a, b) => held(b) - held(a))[0];
  return h('div', { class: 'stores' },
    ...stores.map((one) => h('button', {
      type: 'button', class: 'store-card' + (one === chosen ? '' : ' other'), 'data-key': 'store:' + one.id,
      onclick: () => {
        shop.chosen = one.id;
        setLines();
        showShop('totals');
      }
    },
    h('img', { src: `art/store-${one.id}.webp`, alt: '' }),
    h('span', { class: 'line-name' }, h('strong', {}, storeName(one.id), isCheapest(one) && h('span', { class: 'new' }, t('cheapest'))),
      !one.missing.length && h('small', { class: 'good' }, t('storeFull')), ...storeWarnings(one), h('small', {}, storeParts(one))),
    h('span', { class: 'store-sum' }, h('strong', {}, shop.counting ? '…' : money(costOf(one))), one.missing.length > 0 && h('small', {}, t('about'))))),
    ...shop.closed.map((store) => h('div', { class: 'no-total' }, storeTitle(store.id), h('span', {}, whyClosed(store)))),
    shop.baladi && (guessOf(shop.baladi) ? guessCard(shop.baladi, guessOf(shop.baladi)) : h('button', { type: 'button', class: 'no-total', 'data-key': 'store:baladi', onclick: () => prepareSend(shop.baladi) },
      storeTitle(BALADI), h('span', {}, h('span', { class: 'way' }, t('trial')), ' ', h('span', { class: 'edit' }, t('baladi'))))),
    priceAppLink(),
    chosen && !byName(chosen) && RAMZII_CHAINS.includes(chosen.id) && quiet('send:ramzii', t('viaInstead', { store: storeName(chosen.id) }), () => prepareSend({ ...chosen, byRamzii: true })),
    // Only when the prices of our own cannot compare.
    all && shop.full.length < 2 && !pricing?.waiting.size && h('button', { type: 'button', class: 'baladi', 'data-key': 'store:ramzii', onclick: () => prepareSend({ id: RAMZII, lines: all.lines, cartUrl: all.cartUrl }) },
      h('span', {}, t('ramzii')), h('small', {}, t('ramziiDaily'))));
}

/* ---------- One product of the order, in a small window ---------- */

const productDialog = document.querySelector('#product-dialog');
let productWindow = null;    // { entry, chosen: code, all, searching, search, changed, message, costs, asked, wait, costWait }

function openProduct(entry) {
  const line = shop.lines.find((one) => one.key === entry.key);
  productWindow = { entry, chosen: line?.barcode || '', now: line?.barcode || '', all: false, searching: false, search: '', changed: false, message: '', costs: new Map(), asked: new Set() };
  renderProduct();
  productDialog.showModal();
  if (products) return;
  const here = productWindow;
  loadProducts().then(() => productWindow === here && renderProduct());
}

/** What this store sells for the item: of each kind the cheapest first, then the rest. */
function optionsAt(storeId, title, search) {
  const raw = new Map(products.map((product) => [product[0], product]));
  const rows = (search ? searchRows(search, title) : proposals(title)).flatMap((group) => group.rows.map((row) => row.products
    .map((product) => ({ ...product, kind: row.kind, price: raw.get(product.barcode)[6], at: raw.get(product.barcode)[3] }))
    .filter((product) => !storeId || product.at.includes(storeId)).sort((a, b) => a.price - b.price)));
  return [...rows.flatMap((row) => row.slice(0, 1)), ...rows.flatMap((row) => row.slice(1))];
}

/** PRIVACY: a picture search gets the name of one product of a grocery in this order, only by a tap, and no other word. */
function searchPicture(entry, name) {
  const item = orderable().find((one) => one.id === entry.key);
  if (!item || isBlockedProduct(name, item.title)) return;
  const [{ name: words }] = forStore([{ list: item.list, title: name, category: item.category }]);
  window.open('https://www.google.com/search?udm=2&q=' + encodeURIComponent(words), '_blank', 'noopener,noreferrer');
}

const costKey = (entry, code) => `${code} ${entry.quantity || '1'}`;

/**
 * What each product costs in this store for the amount of the order, sales included,
 * asked the same way as the order itself, so the window and the order say the same.
 */
async function bringCosts(here, shown) {
  const one = shop?.sending, { entry, costs, asked } = here;
  if (productWindow !== here || !one || !shown.length || isBlocked(entry.title)) return;
  const { request, ids } = buildPriceRequest(shown.filter((product) => product.kind !== undefined && !asked.has(costKey(entry, product.barcode))).map((product) => ({
    id: costKey(entry, product.barcode), list: entry.list, title: entry.title, quantity: entry.quantity || '1', barcode: product.barcode, size: product.size, kind: product.kind
  })));
  if (!request.length) return;
  ids.forEach((id) => asked.add(id));
  try {
    const { stores } = await callPrices('compare', { items: request });
    (stores.find((store) => store.id === one.id)?.lines || []).forEach((line) => costs.set(ids[line.item], line));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return; // Without an answer there is no price here. Another store's price would mislead.
  }
  if (productWindow === here) renderProduct();
}

function renderProduct() {
  const { entry, chosen, now, all, searching, search, message } = productWindow;
  const focusKey = document.activeElement?.dataset?.key;
  const one = shop.sending;
  const line = shop.lines.find((other) => other.key === entry.key);
  let options = products ? optionsAt(one?.id, entry.title, search) : [];
  // The product of now comes first, and is there even when the search does not find it.
  const mine = options.find((product) => product.barcode === now);
  if (!search && line) options = [mine || { barcode: line.barcode, name: line.product, price: 0 }, ...options.filter((product) => product !== mine)];
  const shown = all ? options.slice(0, 60) : options.slice(0, FIRST_OPTIONS);
  productWindow.options = options;
  const step = (by) => {
    const item = orderable().find((other) => other.id === entry.key);
    entry.quantity = stepAmount(entry.quantity || '1', by);
    if (item) updateItem(item, { quantity: entry.quantity });
    productWindow.changed = true;
    renderProduct();
  };
  // Without a chosen store: the lowest shelf price of all stores.
  const costOfOption = (product) => one && productWindow.costs.get(costKey(entry, product.barcode));
  const priceOf = (product) => {
    const cost = costOfOption(product);
    const text = cost ? money(cost.price, true) : !one && product.price > 0 && t('fromPrice', { price: money(product.price, true) });
    return text && h('span', { class: 'line-price' }, text);
  };
  const amount = (name, sign, by) => h('button', { type: 'button', 'data-key': 'product:' + name, 'aria-label': `${t(name)}: ${entry.title}`, onclick: () => step(by) }, sign);
  document.querySelector('#product-heading').textContent = one ? t('productAt', { title: entry.title, store: storeName(one.id) }) : entry.title;
  fill(document.querySelector('#product-body'), [
    h('div', { class: 'product-amount' }, h('span', {}, t('quantity')), h('div', { class: 'stepper amount' }, amount('less', '−', -1), h('bdi', {}, entry.quantity || '1'), amount('more', '+', 1))),
    searching && h('input', {
      class: 'search', type: 'search', autocomplete: 'off', dir: 'auto', enterkeyhint: 'search', value: search, 'data-key': 'product-search',
      placeholder: t('pickSearch'), 'aria-label': t('pickSearch'),
      oninput: (event) => {
        const text = event.target.value.trim(), here = productWindow;
        clearTimeout(here.wait); // A search goes through tens of thousands of products, so not at every letter.
        here.wait = setTimeout(() => {
          if (productWindow !== here) return;
          Object.assign(here, { search: text, all: false });
          renderProduct();
        }, 250);
      }
    }),
    !products && hint(t(shop.message ? 'pickFailed' : 'pickLoading')),
    products && !options.length && hint(t('pickNothing')),
    h('ul', { class: 'options' }, ...shown.map((product) => h('li', { class: 'option' },
      h('button', { type: 'button', class: 'look', 'data-key': 'look:' + product.barcode, 'aria-label': t('lookUp', { title: product.name }), onclick: () => searchPicture(entry, product.name) }, lookOf(entry.title, product.barcode)),
      h('button', {
        type: 'button', class: 'line', role: 'radio', 'aria-checked': String(product.barcode === chosen), 'data-key': 'option:' + product.barcode,
        onclick: () => {
          productWindow.chosen = product.barcode;
          renderProduct();
        }
      }, h('span', { class: 'line-name' }, h('bdi', {}, [costOfOption(product)?.qty > 1 && costOfOption(product).qty + ' ×', product.name].filter(Boolean).join(' '))), priceOf(product), h('span', { class: 'dot' }))))),
    shown.length < options.length && !all && quiet('product:all', t('pickMore', { count: Math.min(options.length, 60) - shown.length }), () => {
      productWindow.all = true;
      renderProduct();
    }),
    h('div', { class: 'product-links' },
      products && !searching && quiet('product:search', t('searchOther'), () => {
        productWindow.searching = true;
        renderProduct();
        productDialog.querySelector('[data-key="product-search"]').focus();
      }),
      chosen && quiet('product:photo', t(photos.get(chosen)?.own ? 'photoForget' : 'photoTake'), () => {
        if (!photos.get(chosen)?.own) return document.querySelector('#product-camera').click();
        forgetPhoto(chosen).then(drawPhotos);
      }),
      quiet('product:out', t('takeOut'), () => {
        productWindow.changed = false; // Counted by setInOrder().
        productDialog.close();
        setInOrder(entry.key, false);
      }))
  ].filter(Boolean));
  document.querySelector('#photo-credit').hidden = !shown.some((product) => photos.get(product.barcode)?.shared);
  bringPhotos(shown, drawPhotos);
  clearTimeout(productWindow.costWait);
  productWindow.costWait = setTimeout(bringCosts, 400, productWindow, shown); // Not at every tap on the amount.
  setMessage(document.querySelector('#product-message'), message);
  const picked = options.some((product) => product.barcode === chosen && product.kind !== undefined);
  document.querySelector('#product-once').disabled = !picked;
  document.querySelector('#product-always').disabled = !picked;
  if (focusKey && document.activeElement?.dataset?.key !== focusKey) productDialog.querySelector(`[data-key="${CSS.escape(focusKey)}"]`)?.focus();
}

/** Photos came, or one changed. */
function drawPhotos() {
  if (productWindow) renderProduct();
  if (shop) renderShop();
}

document.querySelector('#product-camera').addEventListener('change', async (event) => {
  const here = productWindow;
  const [file] = event.target.files;
  event.target.value = ''; // The same photo can be chosen again.
  if (!here?.chosen || !file) return;
  here.message = await takePhoto(here.chosen, file).then(() => '', () => t('photoFailed'));
  if (productWindow === here) drawPhotos();
});

/** One product instead of what was there: for this order, or as a rule from now on. */
async function changeProduct(always) {
  const here = productWindow;
  const { entry, options } = here;
  const { barcode, name, size, kind } = options.find((product) => product.barcode === here.chosen);
  const product = { products: [{ barcode, name }], size, kind };
  if (always) {
    productDialog.querySelectorAll('.two button').forEach((button) => { button.disabled = true; });
    try {
      await putRule({ item: entry.title, products: product.products, only: ruleOf(entry.title)?.only }, size, kind);
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      if (productWindow !== here) return;
      here.message = errorText(error);
      return renderProduct();
    }
    order.picks.delete(sortKey(entry.title));
  } else {
    order.picks.set(sortKey(entry.title), product);
  }
  sameRow.delete(entry.title);
  if (productWindow !== here) return shop?.view === 'totals' && recount(); // Closed while it was being saved.
  here.changed = true;
  productDialog.close();
}

document.querySelector('#product-once').addEventListener('click', () => changeProduct(false));
document.querySelector('#product-always').addEventListener('click', () => changeProduct(true));
productDialog.addEventListener('close', () => {
  const { changed, wait } = productWindow;
  clearTimeout(wait);
  productWindow = null;
  if (changed && shop?.view === 'totals') recount();
});

/* ---------- The exact list, and the cart ---------- */

const cartCodes = (url) => (/externalCart=([\d.,;]+)/.exec(url || '')?.[1] || '').split(';').filter(Boolean)
  .map((pair) => pair.split(','));

/** What leaves for a store. Ramzii gets names without quote marks and other signs, so they are shown that way too. */
function linesOf(one) {
  const nameOf = (key, barcode) => productsFor(entryOf(key).title)?.products.find((product) => product.barcode === barcode)?.name;
  // Baladi has no prices. An older price script gives it no lines either, only a link with a code for each item, in the order of the request.
  const lines = one.lines?.length
    ? one.lines.map((line) => ({ key: shop.ids[line.item], barcode: line.barcode, product: line.product, qty: line.qty, price: line.price, similar: Boolean(line.similar), check: shop.check.some((c) => c.item === line.item) }))
    : cartCodes(one.cartUrl).map(([barcode, qty], i) => ({ key: shop.ids[i], barcode, product: nameOf(shop.ids[i], barcode) || barcode, qty: Number(qty) }));
  const open = new Set(orderable().map((item) => item.id)); // Not what was bought or moved in the meantime.
  return cleanLines(one, lines.filter((line) => open.has(line.key) && !order.out.has(line.key)));
}

const cleanLines = (one, lines) => lines.filter((line) => !isBlockedProduct(line.product, entryOf(line.key).title))
  .map((line) => (byName(one) ? { ...line, product: ramziiName(line.product), short: isShortened(line.product) } : line)).filter((line) => line.product);

const prepareSend = (one) => showSend(one, linesOf(one));

const wordCount = (text) => text.split(/[^A-Za-z0-9.%\u05D0-\u05EA]+/).filter(Boolean).length;
const isShortened = (name) => wordCount(ramziiName(name)) < wordCount(name.replace(/["'\u05F3\u05F4]/g, ''));

/** Ramzii gets names. A store's own cart gets codes. */
const byName = (one) => one.byRamzii || !isDirect(one.id);

/** The exact list on a page of its own: for Ramzii and for Baladi, which has no prices here. */
const showSend = (one, lines) => showShop('send', { sending: one, off: new Set(), lines });

function drawSend() {
  const { sending: one, lines, off } = shop;
  const comparing = one.id === RAMZII;
  const named = byName(one);
  const staying = shop.entries.filter((entry) => !lines.some((line) => line.key === entry.key));
  return {
    body: [
      comparing && h('p', { class: 'trial' }, t('ramziiDaily')),
      named && !comparing && h('div', { class: 'ask slip steps' }, h('strong', {}, t('viaTitle', { store: storeName(one.id) })),
        h('ol', {}, ...['via1', 'via2', 'via3'].map((step) => h('li', {}, t(step, { store: storeName(one.id) }))))),
      hint(t(comparing ? 'sendCompare' : named ? 'sendRamzii' : 'sendStore', { store: storeName(one.id) })),
      lines.length > 1 && h('ul', { class: 'mark-all' }, tickRow('send:all', !off.size, t('markAll'), '', () => {
        if (off.size) off.clear();
        else lines.forEach((line) => off.add(line));
        shop.message = '';
        renderShop();
      })),
      h('ul', {}, ...lines.map((line, i) => tickRow('send:' + i, !off.has(line), line.product, String(line.qty), () => {
        if (!off.delete(line)) off.add(line);
        shop.message = '';
        renderShop();
      }, [line.similar && t('similarProduct', { title: entryOf(line.key).title }), line.latin && t('latinName'), line.short && t('shortName'), line.check && t('checkAmount')].filter(Boolean).join(' ')))),
      lines.some((line) => line.latin) && h('div', { class: 'typed-names' }, ...lines.filter((line) => line.latin).map((line) => h('label', {},
        h('span', {}, t('latinChange', { title: line.product })),
        h('input', { maxlength: '120', autocomplete: 'off', dir: 'auto', enterkeyhint: 'done', 'data-key': 'rename:' + line.key, onchange: (event) => renameLine(line, event.target.value.trim()) })))),
      freshOf(one).length > 0 && hint(t('guessFresh', { titles: titlesOf(freshOf(one)) })),
      hint([t('sendStays'), staying.length && t('sendNotIn', { titles: staying.map((entry) => entry.title).join(', ') })].filter(Boolean).join(' '))
    ],
    foot: [
      primary('send:open', t(comparing ? 'openCompare' : named ? 'openRamzii' : 'openCart', { store: storeName(one.id) }), sendToStore, off.size === lines.length),
      !comparing && hint(t('checkCart'))
    ]
  };
}

/** A Hebrew name for an item that is written in English. It changes on the list too. */
function renameLine(line, title) {
  const item = orderable().find((one) => one.id === line.key);
  if (!title || !item) return;
  if (isBlocked(title)) return shopMessage(t('renameMedicine'));
  updateItem(item, { title });
  entryOf(line.key).title = title;
  const full = withBrand(title);
  line.product = ramziiName(readAmount(item.quantity)?.unit ? `${full} ${item.quantity}` : full);
  line.latin = inLatin(title);
  renderShop();
}

/**
 * PRIVACY: the only place that opens a store. Each item is read again from the
 * list as it is now, and must still be an open grocery. Then it passes forStore().
 */
function sendToStore() {
  const { sending: one, off } = shop;
  const now = new Map(orderable().map((item) => [item.id, item]));
  const lines = shop.lines.filter((line) => !off.has(line));
  const gone = lines.filter((line) => !now.has(line.key) || now.get(line.key).title !== entryOf(line.key).title);
  if (gone.length) {
    if (shop.view === 'totals') { // Made again from the list as it is now.
      prepareFinalList();
      shop.entries = order.entries;
      setLines();
      recount();
    } else {
      gone.forEach((line) => off.add(line));
      renderShop();
    }
    return shopMessage(t('orderChanged'));
  }
  const leaving = forStore(lines.map((line) => {
    const item = now.get(line.key);
    return { list: isBlockedProduct(line.product, item.title) ? 'pharma' : item.list, title: line.product, quantity: line.qty, category: item.category };
  }));
  const sent = new Set(lines.map((line) => line.key));
  saveTrip({ view: 'opened', sent, absent: new Set() }); // First, because the phone may close the app as soon as the store opens.
  try {
    if (byName(one)) {
      openRamzii(leaving.map(({ name, quantity }) => ({ list: ORDER_LIST, product: name, qty: quantity })));
    } else {
      openCartLink(one.id, lines.map(({ barcode, qty }) => ({ barcode, qty })));
    }
  } catch {
    saveTrip();
    return shopMessage(t('sendTooLong'));
  }
  showShop('opened', { sent, absent: new Set() });
  if (one.id !== RAMZII) keepNew(sent);
}

/** One page to approve what was ordered. A tap on what the store did not have leaves it on the list. */
function drawOpened() {
  const { sending: one, sent, absent } = shop;
  return {
    body: [
      h('p', { class: 'opened-at' }, STORE_PICTURES.includes(one.id) && h('img', { src: `art/store-${one.id}.webp`, alt: '' }), h('span', {}, [storeName(one.id), one.total && money(one.total)].filter(Boolean).join(', '))),
      one.id === RAMZII && hint(t('openedCompare')),
      h('ul', { class: 'lines' }, ...order.entries.filter((entry) => sent.has(entry.key)).map((entry) => {
        const came = !absent.has(entry.key);
        return h('li', {}, h('button', {
          type: 'button', class: came ? 'line came' : 'line out', role: 'checkbox', 'aria-checked': String(came), 'data-key': 'came:' + entry.key,
          onclick: () => {
            if (!absent.delete(entry.key)) absent.add(entry.key);
            shop.message = '';
            saveTrip();
            renderShop();
          }
        }, lookOf(entry.title, shop.lines.find((line) => line.key === entry.key)?.barcode), h('span', { class: 'line-name' }, h('bdi', {}, withAmount(entry)), !came && h('small', {}, t('staysOnList'))), h('span', { class: 'mark' }, came ? '✓' : '')));
      })),
      h('p', { class: 'hint center' }, t('openedText'))
    ],
    foot: [paidRow(), primary('opened:yes', t('openedYes'), markOrdered, absent.size === sent.size), quiet('opened:no', t('openedNo'), SHOP_VIEWS.opened.back)]
  };
}

/** The order is written down only when the owner says it was really placed. */
async function markOrdered() {
  if (!keepPaid()) return;
  const here = shop;
  const button = shopDialog.querySelector('[data-key="opened:yes"]');
  button.disabled = true;
  const now = new Set(orderable().map((item) => item.id));
  order.entries.forEach((entry) => {
    if (shop.sent.has(entry.key) && !shop.absent.has(entry.key) && now.has(entry.key)) order.out.delete(entry.key);
    else order.out.add(entry.key);
  });
  const problem = await recordOrder();
  if (!problem && shop.sending.id !== RAMZII) keepNew(shop.sent);
  if (shop !== here) return;
  if (!problem) return closeShop();
  button.disabled = false;
  shopMessage(problem);
}

shopDialog.addEventListener('cancel', (event) => { // The phone's back button goes one screen back.
  event.preventDefault();
  if (shop) SHOP_VIEWS[shop.view].back();
});
document.querySelector('#shop-back').addEventListener('click', () => SHOP_VIEWS[shop.view].back());
document.querySelector('#open-rules').addEventListener('click', () => openShop('rules'));
