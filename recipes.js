/*
 * Recipes (owner only): "cooking soon?" before an order. Each dish suggests
 * what may be worth buying, and only what is tapped goes on the grocery list.
 * They are kept in the Recipes tab of the sheet, through the script.
 */

const recipeDialog = document.querySelector('#recipe-dialog');
let recipeWindow = null;     // { recipe, picked }: what is chosen in the small window, before "add to the list".

/** With an older script there are no recipes, and the screens stay hidden. */
const hasRecipes = () => isOwner() && Array.isArray(server?.recipes);
const recipesNow = () => (hasRecipes() ? server.recipes : []);

/* ---------- The step in an order ---------- */

const recipePicture = (recipe) => pictureOf(recipe.picture) || pictureOf(guessPicture(recipe.name)) || pictureOf('bag');
const ingredientPicture = (one) => pictureOf(one.picture) || pictureOf(guessPicture(one.name)) || pictureOf('bag');
const pickedFor = (recipe, picked) => recipe.ingredients.filter((one) => picked.has(sortKey(one.name)));

function drawRecipes() {
  const { dishes, picked } = order.cooking;
  return [
    h('p', { class: 'hint' }, t('recipesText')),
    h('div', { class: 'tiles' }, ...recipesNow().map((recipe) => {
      const count = dishes.has(recipe.value) ? pickedFor(recipe, picked).length : 0;
      return pickTile({
        key: 'dish:' + recipe.value, title: recipe.name, picture: recipePicture(recipe), on: count > 0,
        band: count > 0 && h('div', { class: 'band' }, t(count === 1 ? 'ingredientOne' : 'ingredientCount', { count })),
        choose: () => openRecipe(recipe)
      });
    }))
  ];
}

function openRecipe(recipe) {
  recipeWindow = { recipe, picked: new Map(order.cooking.picked) };
  renderRecipe();
  recipeDialog.showModal();
  recipeDialog.scrollTop = 0;
}

const onListNow = (name) => {
  const names = [sortKey(name), ...otherNames(name)];
  return orderable().find((item) => names.includes(withoutNumbers(item.title)));
};
/** On its way already: on the list, or chosen a moment ago on the same page. A vegetable that waits for the delivery can still be chosen. */
function isComing(name) {
  const item = onListNow(name);
  const names = [sortKey(name), ...otherNames(name)];
  const { picked, delivery, fruit } = order.produce;
  return Boolean(item && !producesStaysOut({ ...item, category: categoryOf(item) })) ||
    [...picked.values()].some((entry) => (entry.part === 'fruit' ? fruit === true : delivery === false) && names.includes(sortKey(entry.title))) ||
    forOrder(config().staples).some((entry) => order.restock.has(entry.value) && names.includes(sortKey(entry.labelHe)));
}

function renderRecipe() {
  const focusKey = document.activeElement?.dataset?.key;
  const { recipe, picked } = recipeWindow;
  const offered = recipe.ingredients; // PRIVACY: a medicine is here only when the owner let it in, and it still waits for a tap.
  const chosen = pickedFor({ ingredients: offered }, picked).length;
  document.querySelector('#recipe-name').replaceChildren(recipePicture(recipe), h('bdi', {}, recipe.name));
  document.querySelector('#recipe-body').replaceChildren(...offered.map((one) => {
    const key = sortKey(one.name);
    const entry = picked.get(key);
    return pickTile({
      key: 'ingredient:' + key, title: one.name, picture: ingredientPicture(one), on: Boolean(entry), there: !entry && isComing(one.name),
      amount: entry?.amount,
      choose: () => {
        if (!picked.delete(key)) picked.set(key, { title: one.name, amount: onListNow(one.name)?.quantity || inLanguage(one.amount) || firstAmount(one.name, 'vegetables') });
        renderRecipe();
      },
      step: (by) => {
        const next = stepAmount(entry.amount, by);
        if (by < 0 && next === entry.amount) picked.delete(key); // Less than the smallest amount is none.
        else picked.set(key, { ...entry, amount: next });
        renderRecipe();
      }
    });
  }));
  document.querySelector('#recipe-empty').hidden = offered.length > 0;
  const add = document.querySelector('#recipe-add');
  // When everything was taken off again, the same button saves that.
  add.textContent = chosen ? t('recipeAdd', { count: chosen }) : t('save');
  add.disabled = !chosen && !order.cooking.dishes.has(recipe.value);
  if (focusKey) recipeDialog.querySelector(`[data-key="${CSS.escape(focusKey)}"]`)?.focus();
}

document.querySelector('#recipe-add').addEventListener('click', () => {
  const { recipe, picked } = recipeWindow;
  order.cooking.picked = picked;
  if (pickedFor(recipe, picked).length) order.cooking.dishes.add(recipe.value);
  else order.cooking.dishes.delete(recipe.value);
  recipeDialog.close();
  renderOrder();
});

/** On "Next": what was chosen goes on the grocery list, once. */
function addIngredients() {
  for (const { title, amount } of order.cooking.picked.values()) {
    if (isBlocked(title) || isComing(title)) continue;
    const fields = { status: 'needed', quantity: amount };
    const before = onListNow(title) || shoppingItems().find((item) => listOf(item) === ORDER_LIST && sameText(item.title, title));
    const place = sortItem(title);
    const id = before?.id || createItem({
      list: ORDER_LIST, title, category: place?.list === ORDER_LIST ? place.category : 'other', assignedTo: '', notes: '', ...fields
    });
    if (before) updateItem(before, fields); // Bought before, or waiting for the delivery.
    order.cooking.added.add(id); // Chosen by hand, so it is ordered even when a delivery brings the other vegetables.
  }
  order.cooking.picked.clear();
}

const newCooking = () => ({ dishes: new Set(), picked: new Map(), added: new Set() });

/* ---------- Changing the recipes ---------- */

const MAX_RECIPES = 40;      // As in Code.gs.
const MAX_INGREDIENTS = 30;

function openRecipes() {
  openShop('recipes', { recipes: structuredClone(recipesNow()), changed: false, open: '', part: null, choosing: false, leaving: false });
}

function closeRecipes() {
  closeShop();
  render();
  if (!orderDialog.open) return;
  const known = new Set(recipesNow().map((recipe) => recipe.value));
  for (const value of order.cooking.dishes) if (!known.has(value)) order.cooking.dishes.delete(value);
  renderOrder();
}

SHOP_VIEWS.recipes = {
  title: 'recipesTitle', draw: drawRecipeList,
  back: () => {
    if (!shop.changed) return closeRecipes();
    shop.leaving = true;
    renderShop();
  }
};

function changeRecipes(change) {
  change();
  Object.assign(shop, { changed: true, leaving: false, message: '' });
  renderShop();
}

/** A line to type in. onadd returns false when the text has to stay. */
const addLine = (key, text, onadd, maxlength = '60') => h('form', {
  class: 'quick-add',
  onsubmit: (event) => {
    event.preventDefault();
    const name = event.target.elements.title.value.trim();
    if (!name || onadd(name) === false) return;
    const input = shopDialog.querySelector(`[data-key="${key}"]`);
    if (input) input.value = '';
  }
},
h('button', { type: 'submit', 'aria-label': text }),
h('input', { name: 'title', maxlength, autocomplete: 'off', dir: 'auto', enterkeyhint: 'done', placeholder: text, 'aria-label': text, 'data-key': key }));

function drawRecipeList() {
  const { recipes } = shop;
  return {
    body: [
      hint(t('recipesEditText')),
      h('ul', {}, ...recipes.map((recipe, at) => h('li', { class: 'favorite' },
        h('button', {
          type: 'button', class: 'favorite-row', 'data-key': 'recipe:' + recipe.value, 'aria-expanded': String(shop.open === recipe.value),
          onclick: () => {
            Object.assign(shop, { open: shop.open === recipe.value ? '' : recipe.value, part: null, choosing: false });
            renderShop();
          }
        }, recipePicture(recipe), h('span', { class: 'item-title' }, h('bdi', {}, recipe.name)),
        h('span', { class: 'item-quantity' }, t(recipe.ingredients.length === 1 ? 'ingredientOne' : 'ingredientCount', { count: recipe.ingredients.length }))),
        shop.open === recipe.value && drawRecipeDetails(recipe, at))))
    ],
    foot: shop.leaving ? [
      hint(t('favoritesUnsaved')),
      quiet('recipes:leave', t('favoritesLeave'), closeRecipes),
      primary('recipes:save', t('save'), saveRecipes)
    ] : [
      recipes.length < MAX_RECIPES && addLine('recipe-new', t('recipeNew'), addRecipe),
      primary('recipes:save', t('save'), saveRecipes, !shop.changed)
    ]
  };
}

function drawAfterTyping() {
  setTimeout(() => {
    if (!shop?.recipes) return;
    const field = document.activeElement;
    if (isTextField(field)) field.addEventListener('blur', drawAfterTyping, { once: true }); // Already typing in the next one.
    else renderShop();
  }, 250);
}

/** While typing nothing is drawn again, so the tap that ends the typing still lands on its button. */
const nameField = (key, text, one) => h('label', {}, h('span', {}, text), h('input', {
  maxlength: '60', autocomplete: 'off', dir: 'auto', enterkeyhint: 'done', value: one.name, 'data-key': key,
  oninput: (event) => {
    one.name = event.target.value.trim();
    shop.changed = true;
    shopDialog.querySelector('[data-key="recipes:save"]').disabled = false;
  },
  onchange: drawAfterTyping
}));

function drawRecipeDetails(recipe, at) {
  const { recipes } = shop;
  const move = (key, text, to) => h('button', {
    type: 'button', class: 'secondary', 'data-key': `${key}:${recipe.value}`, disabled: to < 0 || to >= recipes.length,
    onclick: () => changeRecipes(() => recipes.splice(to, 0, ...recipes.splice(at, 1)))
  }, text);
  return h('div', { class: 'favorite-details' },
    nameField('recipe-name:' + recipe.value, t('recipeName'), recipe),
    h('ul', { class: 'ingredients' }, ...recipe.ingredients.map((one, i) => h('li', {},
      h('div', { class: 'ingredient' },
        h('button', {
          type: 'button', class: 'ingredient-name', 'data-key': 'part:' + i, 'aria-expanded': String(shop.part === i),
          onclick: () => {
            Object.assign(shop, { part: shop.part === i ? null : i, choosing: false });
            renderShop();
          }
        }, ingredientPicture(one), h('bdi', {}, one.name), one.amount && h('small', {}, h('bdi', {}, inLanguage(one.amount)))),
        h('button', {
          type: 'button', class: 'remove', 'data-key': 'part-remove:' + i, 'aria-label': `${t('delete')}: ${one.name}`,
          onclick: () => changeRecipes(() => {
            recipe.ingredients.splice(i, 1);
            shop.part = null;
          })
        }, '✕')),
      shop.part === i && drawIngredient(one, i)))),
    recipe.ingredients.length < MAX_INGREDIENTS && addLine('part-new', t('ingredientNew'), (name) => {
      const names = name.split(/[\n;,]/).map((text) => text.trim()).filter(Boolean);
      for (const one of names) {
        const problem = ingredientProblem(recipe, one);
        if (problem) {
          if (isBlocked(one)) offerAnyway(problem, one, () => shopDialog.querySelector('[data-key="part-new"]').form.requestSubmit());
          else shopMessage(problem);
          return false;
        }
      }
      changeRecipes(() => recipe.ingredients.push(...names.slice(0, MAX_INGREDIENTS - recipe.ingredients.length).map((one) => ({ name: one, amount: '', picture: '' }))));
      return true;
    }, '200'),
    quiet('recipe-picture', t('recipePicture'), () => {
      Object.assign(shop, { choosing: !shop.choosing, part: null });
      renderShop();
    }),
    shop.choosing && picturePicker(['picturesDishes', 'picturesFood', 'picturesProduce'], recipePicture(recipe), (name) => changeRecipes(() => { recipe.picture = name; })),
    h('div', { class: 'actions' }, move('up', t('moveUp'), at - 1), move('down', t('moveDown'), at + 1),
      h('button', {
        type: 'button', class: 'danger', 'data-key': 'remove:' + recipe.value,
        onclick: () => changeRecipes(() => recipes.splice(at, 1))
      }, t('recipeDelete'))));
}

function drawIngredient(one, i) {
  const amount = inLanguage(one.amount) || firstAmount(one.name, 'vegetables');
  const step = (key, sign, by) => h('button', {
    type: 'button', 'data-key': `part-${key}:${i}`, 'aria-label': `${t(key)}: ${one.name}`, 'aria-disabled': String(stepAmount(amount, by) === amount),
    onclick: () => changeRecipes(() => { one.amount = stepAmount(amount, by); })
  }, sign);
  return h('div', { class: 'favorite-details inner' },
    nameField('part-name:' + i, t('title'), one),
    h('div', { class: 'favorite-amount' }, h('span', {}, t('favoritesAmount')),
      h('div', { class: 'stepper amount' }, step('less', '−', -1), h('bdi', {}, amount), step('more', '+', 1))),
    picturePicker(['picturesFood', 'picturesProduce', 'picturesDishes'], ingredientPicture(one), (name) => changeRecipes(() => { one.picture = name; })));
}

const sameName = (list, name, except) => list.some((one) => one !== except && sameText(one.name, name));

/** Why a name can't be used, or ''. PRIVACY: a medicine becomes an ingredient only when the owner lets it in, because ingredients go into orders. */
function ingredientProblem(recipe, name, except) {
  if (!sortKey(name)) return t('favoritesNoName');
  if (isBlocked(name)) return t('recipeMedicine');
  return sameName(recipe.ingredients, name, except) ? t('ingredientTwice', { title: name }) : '';
}

function addRecipe(name) {
  if (!sortKey(name) || sameName(shop.recipes, name)) {
    shopMessage(t(sortKey(name) ? 'recipeTwice' : 'favoritesNoName'));
    return false;
  }
  const recipe = { value: 'r-' + newId().slice(0, 13), name, picture: '', ingredients: [] };
  changeRecipes(() => {
    shop.recipes.push(recipe);
    Object.assign(shop, { open: recipe.value, part: null, choosing: false });
  });
  shopDialog.querySelector(`[data-key="recipe:${recipe.value}"]`).scrollIntoView({ block: 'start' });
  shopDialog.querySelector('[data-key="part-new"]').focus();
  return true;
}

/** Names that were changed by hand are checked before saving. */
function checkRecipes() {
  const stop = (recipe, part, message) => {
    Object.assign(shop, { open: recipe.value, part, choosing: false, leaving: false, message });
    renderShop();
    return false;
  };
  for (const recipe of shop.recipes) {
    if (!sortKey(recipe.name)) return stop(recipe, null, t('favoritesNoName'));
    if (sameName(shop.recipes, recipe.name, recipe)) return stop(recipe, null, t('recipeTwice'));
    for (const [i, one] of recipe.ingredients.entries()) {
      const problem = ingredientProblem(recipe, one.name, one);
      if (problem) {
        stop(recipe, i, problem);
        if (isBlocked(one.name)) offerAnyway(problem, one.name, saveRecipes);
        return false;
      }
    }
  }
  return true;
}

async function saveRecipes() {
  if (!checkRecipes()) return;
  const here = shop;
  shopDialog.querySelectorAll('#shop-foot button, #shop-body button, #shop-body input').forEach((node) => { node.disabled = true; });
  try {
    const reply = await callApi(connection, 'saveRecipes', { recipes: here.recipes.map((recipe) => ({ ...recipe, ingredients: recipe.ingredients.map((one) => ({ ...one, anyway: !isBlocked(one.name) })) })) });
    server.recipes = reply.recipes;
    store.set('server', server);
    if (shop !== here) return render();
    closeRecipes();
    toast(t('recipesSaved'));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (shop !== here) return;
    shop.message = errorText(error);
    renderShop();
  }
}

document.querySelector('#open-recipes').addEventListener('click', openRecipes);
