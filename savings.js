/*
 * Two notes about saving (owner only). Both only suggest, nothing is chosen or added.
 * 1. A stamp on the order: what it costs beside similar products in a reference shop.
 * 2. A line above the order button: splitting the shopping with another shop may pay.
 * PRIVACY: this code is public, so the names, logos and addresses of these shops never
 * stand here. They come from the private price sheet.
 */

const REAL_DIFFERENCE = 5;  // Shekels. Less than that is "about the same".
const MIN_MATCHES = 5;      // Fewer similar products say nothing about an order.
const SPLIT_HOURS = 24;     // The offers are asked for once a day.
const SPLIT_DAYS = 2;       // Older offers are not shown.

/** Only a small picture may come in as a logo, whatever the answer holds. */
const safeLogo = (logo) => (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(logo || '') ? logo : '');
const shopMark = ({ name, logo }) => h('span', { class: 'shop-mark' }, safeLogo(logo) ? h('img', { src: safeLogo(logo), alt: name }) : h('bdi', {}, name));

/* ---------- The stamp on the order ---------- */

/** The price script counts the delivery of the store into the difference. The reference shop has none. */
function drawStamp(one) {
  const { reference } = one;
  if (shop.counting || !reference?.name || !Number.isFinite(reference.difference)) return null;
  const { name, matched, of, difference } = reference;
  if (matched < MIN_MATCHES || matched * 2 < of) return null;
  const amount = Math.round(Math.abs(difference));
  const kind = amount < REAL_DIFFERENCE ? 'same' : difference > 0 ? 'saved' : 'cheaper';
  const open = Boolean(shop.stampOpen);
  return h('button', {
    type: 'button', class: 'stamp ' + kind, 'data-key': 'stamp', 'aria-expanded': String(open),
    onclick: () => {
      shop.stampOpen = !open;
      renderShop();
    }
  }, shopMark(reference), h('span', {},
    h('strong', {}, t('stamp-' + kind, { name, price: money(amount) })),
    h('span', {}, t(`stamp-${kind}-text`, { name })),
    h('small', {}, t('stampFrom', { matched, of })),
    open && h('small', {}, [titlesOf((reference.items || []).map((i) => shop.ids[i])), reference.pricedAt && t('priceFrom', { when: priceTime(reference.pricedAt) })].filter(Boolean).join('. '))));
}

/* ---------- Splitting the shopping ---------- */

let split; // { askedAt, reply } from the price script. reply is null when there is none.
const keptSplit = () => (split ??= store.get('split', { askedAt: 0, reply: null })); // app.js, with the store, loads later.

/** Sends the passcode of the price sheet and nothing else. What fits the list is worked out on this phone. */
async function bringSplit() {
  const age = Date.now() - keptSplit().askedAt;
  if (!pricesReady() || age < (split.reply ? SPLIT_HOURS : 1) * 3600000) return;
  split = { askedAt: Date.now(), reply: split.reply };
  try {
    split.reply = await callPrices('stockup');
  } catch (error) {
    if (!(error instanceof ApiError)) throw error; // An older price script does not know the question.
  }
  store.set('split', split);
  renderOrderBar();
}

/** What one item of the list saves there, for the amount on the list, or null. */
function splitItem(item, offers) {
  const rule = ruleOf(item.title);
  if (!rule || isMedicine(item.title) || belongsElsewhere(item.title)) return null;
  const { request } = buildPriceRequest([{ id: item.id, list: item.list, title: item.title, quantity: item.quantity, barcode: rule.products.map((product) => product.barcode).join(','), size: rule.size, kind: rule.kind }]);
  if (!request.length) return null;
  const [codes, count, unit] = request[0];
  const mine = new Set(codes.split(','));
  const fits = offers.filter((offer) => offer.size > 0 && offer.codes.some((code) => mine.has(code)) && (!unit || offer.unit === unit));
  if (!fits.length) return null;
  // Rice can match two kinds. The cheapest here against the cheapest there, so a saving is never exaggerated.
  const best = fits.reduce((a, b) => (b.there / b.size < a.there / a.size ? b : a));
  const here = Math.min(...fits.filter((offer) => offer.unit === best.unit).map((offer) => offer.here / offer.size)) * best.size;
  const packs = unit ? Math.max(1, Math.ceil(count / best.size - .12 - 1e-9)) : Math.ceil(count);
  const saves = (here - best.there) * packs;
  return saves > 0 ? { title: item.title, name: best.name, packs, here: here * packs, there: best.there * packs, kg: (best.kg || 0) * packs, saves } : null;
}

/** { items, ways: the ways that pay, best first } or null when splitting saves nothing after the fee. */
function splitNow() {
  const { reply } = keptSplit();
  if (!reply?.name || !Array.isArray(reply.items) || !Array.isArray(reply.ways)) return null;
  if (!(Date.now() - Date.parse(reply.pricedAt) < SPLIT_DAYS * 86400000)) return null;
  if (reply.orderUntil && Date.parse(reply.orderUntil) < Date.now()) return null;
  const ordered = new Set(openOrderItems().map((item) => item.id));
  const items = orderable().filter((item) => !ordered.has(item.id)).map((item) => splitItem(item, reply.items)).filter(Boolean);
  const saves = items.reduce((sum, item) => sum + item.saves, 0), kg = items.reduce((sum, item) => sum + item.kg, 0);
  const ways = reply.ways.map((way) => {
    const extra = way.kg && kg > way.kg ? (way.extraKg > 0 ? Math.ceil((kg - way.kg) / way.extraKg) * way.extraFee : Infinity) : 0;
    return { id: way.id, fee: way.fee + extra, saves: Math.floor(saves - way.fee - extra + 1e-9) };
  }).filter((way) => way.saves >= 1).sort((a, b) => b.saves - a.saves);
  return ways.length ? { ...reply, items, ways } : null;
}

const wayName = (way) => t(way.id === 'pickup' ? 'splitPickup' : 'splitHome');

/** The line on the list page. Called with the order button, so it follows every change of the list. */
function renderSplit(visible) {
  const line = document.querySelector('#split');
  const now = visible && pricesReady() ? splitNow() : null;
  line.hidden = !now;
  if (!now) return;
  const [best] = now.ways;
  line.replaceChildren(safeLogo(now.logo) && shopMark(now), h('span', {}, h('strong', {}, t('splitTitle')),
    h('small', {}, t(now.items.length === 1 ? 'splitOne' : 'splitText', { count: now.items.length, name: now.name, price: money(best.saves), way: wayName(best) }))));
}

function openSplit() {
  const now = splitNow();
  if (!now) return renderOrderBar();
  document.querySelector('#split-heading').textContent = t('splitHeading', { name: now.name });
  document.querySelector('#split-body').replaceChildren(
    h('ul', { class: 'lines' }, ...now.items.map((item) => h('li', { class: 'tip' },
      h('span', { class: 'line-name' }, h('bdi', {}, item.title), h('small', {}, h('bdi', {}, [item.packs > 1 && item.packs + ' ×', item.name].filter(Boolean).join(' ')))),
      h('span', { class: 'line-price' }, money(item.there, true), h('small', {}, t('splitInstead', { price: money(item.here, true) })))))),
    ...now.ways.map((way) => h('p', { class: 'good' }, t('splitWay', { way: wayName(way), price: money(way.saves), fee: money(way.fee) }))),
    ...[now.orderUntil && t('splitUntil', { when: formatDate(now.orderUntil) }), now.arrives && t('splitArrives', { when: shortDay(now.arrives) }), t('splitStays')].filter(Boolean).map((text) => h('p', { class: 'hint' }, text)));
  const link = document.querySelector('#split-link');
  link.hidden = !/^https:\/\//.test(now.url || '');
  link.textContent = t('splitOpen', { name: now.name });
  document.querySelector('#split-dialog').showModal();
}

document.querySelector('#split').addEventListener('click', openSplit);
/** Opens the front page of that shop. Nothing of the list goes with it. */
document.querySelector('#split-link').addEventListener('click', () => window.open(split.reply.url, '_blank', 'noopener,noreferrer'));
