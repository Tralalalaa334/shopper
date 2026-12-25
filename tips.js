/*
 * Sale tips for the store of this order (owner only): a regular item that is
 * cheap there now, or a larger pack of something in the order. Folded, at most
 * three, and nothing is added without a tap. Only codes and quantities leave.
 */

const MAX_TIPS = 3;
let tipsOff = false; // The price script is older than the tips.

/** What the price script needs to know about an item. The title stays here, see buildPriceRequest(). */
const pricedItem = (key, list, title, quantity) => {
  const rule = productsFor(title);
  return { id: key, list, title, quantity, barcode: (rule?.products || []).map((product) => product.barcode).join(','), size: rule?.size, kind: rule?.kind };
};

/** Asks quietly, after the totals are on the screen. Without an answer there is simply no line. */
async function bringTips() {
  const here = shop;
  const store = here.sending?.id;
  if (tipsOff || !store || here.view !== 'totals' || !PRICE_STORES.includes(store)) return;
  // PRIVACY: a medicine is never suggested, also when it was let into the regular items.
  const mine = chosenEntries().filter((entry) => !isMedicine(entry.title)).map((entry) => pricedItem(entry.key, entry.list, entry.title, entry.quantity));
  const others = forOrder(config().staples).filter((entry) => !isMedicine(entry.labelHe) && !shop.entries.some((one) => [entry.labelHe, entry.labelEn].some((name) => sameText(one.title, name))))
    .map((entry) => pricedItem('staple:' + entry.value, entry.list, entry.labelHe, entry.amount || '1')).filter((entry) => entry.barcode);
  const about = JSON.stringify([store, mine, others]);
  if (here.tips?.about === about) return;
  here.tips = { about, list: [] };
  try {
    const reply = await askTips(prices.url, prices.token, store, mine, others);
    if (shop !== here || here.tips.about !== about) return;
    const fits = (tip) => !isMedicine(tip.product) && tip.qty > 0 && tip.price > 0;
    here.tips = {
      about, stale: reply.stale, pricedAt: reply.pricedAt,
      list: [
        ...reply.sale.filter((tip) => fits(tip) && tip.usual > tip.price).map((tip) => ({ ...tip, fresh: config().staples.find((entry) => 'staple:' + entry.value === tip.id) })).filter((tip) => tip.fresh),
        ...reply.more.filter((tip) => fits(tip) && !isCarton(tip))
      ].sort((a, b) => b.saves - a.saves).slice(0, MAX_TIPS)
    };
    if (here.view === 'totals' && here.tips.list.length) renderShop();
  } catch (error) {
    if (error.code === 'REFUSED') tipsOff = true;
  }
}

/** "12" of a carton of 12 means one carton, so such a number can't be written on the list. */
const isCarton = (tip) => tip.unit === 'pcs' && tip.amount / tip.qty >= 6 && tip.qty >= tip.amount / tip.qty;

function drawTips() {
  const { tips, tipsOpen: open } = shop;
  if (!tips?.list.length || shop.counting) return null;
  const count = tips.list.length;
  return h('div', { class: 'tips' },
    h('button', {
      type: 'button', class: 'tips-head', 'data-key': 'tips:open', 'aria-expanded': String(Boolean(open)),
      onclick: () => {
        shop.tipsOpen = !open;
        renderShop();
        if (shop.tipsOpen) shopDialog.querySelector('.tips').scrollIntoView({ block: 'nearest' });
      }
    }, t(count === 1 ? 'tipsOne' : 'tips', { count })),
    open && tips.stale && hint(t('priceFrom', { when: priceTime(tips.pricedAt) })),
    open && h('ul', { class: 'lines' }, ...tips.list.map((tip) => {
      const entry = entryOf(tip.id);
      const line = shop.lines.find((one) => one.key === tip.id);
      const title = tip.fresh ? label(tip.fresh) : entry?.title;
      return title && h('li', { class: 'tip' }, lookOf(title, tip.barcode),
        h('span', { class: 'line-name' }, h('bdi', {}, title), h('small', {}, h('bdi', {}, [tip.qty > 1 && tip.qty + ' ×', tip.product].filter(Boolean).join(' '))),
          h('small', { class: 'good' }, tip.fresh ? t('tipSale', { price: money(tip.price, true), before: money(tip.usual, true) })
            : t('tipMore', { price: money(tip.price, true), count: line ? `${line.qty} (${money(line.price, true)})` : entry.quantity || '1' }))),
        h('button', { type: 'button', class: 'secondary', 'data-key': 'tip:' + tip.id, 'aria-label': `${t('tipAdd')}: ${title}`, onclick: () => takeTip(tip) }, t('tipAdd')));
    }).filter(Boolean)));
}

/** A regular item goes on the list and into this order. A larger pack replaces what was there, this time only. */
function takeTip(tip) {
  if (tip.fresh) {
    const { fresh } = tip;
    const fields = { list: ORDER_LIST, title: label(fresh), quantity: fresh.amount || '1', category: fresh.category };
    const id = createItem({ ...fields, assignedTo: '', notes: '' });
    shop.entries.push({ key: id, id, ...fields });
    order.byHand.set(id, true);
  } else {
    const entry = entryOf(tip.id);
    const item = orderable().find((one) => one.id === tip.id);
    if (!entry || !item) return;
    const sized = tip.amount > 0;
    order.picks.set(sortKey(entry.title), {
      products: [{ barcode: tip.barcode, name: tip.product }], size: sized ? Math.round(tip.amount / tip.qty * 1000) / 1000 : 0, kind: sized ? tip.unit : ''
    });
    entry.quantity = String(tip.qty);
    updateItem(item, { quantity: entry.quantity });
    sameRow.delete(entry.title);
  }
  shop.tips = null;
  recount();
}
