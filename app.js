'use strict';

/* ---------- Text (English and Hebrew) ---------- */

const APP_NAME = 'הרשימה המשותפת';

const TEXT = {
  en: {
    refresh: 'Refresh', settings: 'Settings', lists: 'Lists', search: 'Search',
    filterCategory: 'Filter by category',
    allCategories: 'All categories',
    needed: 'To buy', bought: 'Bought', editItem: 'Edit item',
    clearBought: 'Clear', quickAdd: 'What do we need?', add: 'Add', searchAndFilter: 'Search and filter',
    neededTask: 'To do', boughtTask: 'Done', editItemTask: 'Edit task',
    quickAddTask: 'What needs doing?',
    title: 'Name', quantity: 'Quantity', category: 'Category', assignedTo: 'Who takes care of it',
    notes: 'Notes', save: 'Save', delete: 'Delete', cancel: 'Cancel',
    titleRequired: 'Enter a name.', updatedBy: 'Last changed by {user}, {when}',
    screen: 'List', page: 'Page', addedTo: 'Added to {list}: {title}', change: 'Change',
    alreadyThere: 'Already in {list}: {title}',
    askPlace: '“{title}”: which list does it belong to?', askMore: 'and {count} more',
    boughtNow: 'Bought: {titles}', boughtUnknown: 'Not on the list: {titles}', boughtWhat: 'Say what was bought, for example “bought milk and eggs”.',
    boughtWhich: 'Bought “{title}”. Which item is it?', boughtNone: 'None of these',
    deleted: 'Deleted: {title}', deletedMany: 'Cleared: {count}', undo: 'Undo',
    synced: 'Synced', syncing: 'Syncing', offline: 'Offline', error: 'Error', waiting: '{count} waiting', waitingOne: '1 waiting',
    waitingToSync: 'Waiting to sync',
    emptyTitle: 'The list is empty', emptyText: 'Type the first item in the box below.',
    noMatchTitle: 'Nothing matches', noMatchText: 'Try a different search or filter.',
    clearFilters: 'Clear search and filters',
    welcome: 'Welcome to הרשימה המשותפת',
    welcomeText: 'Connect to the family list. If you got an invite link, paste it in the first box after your name.',
    welcomeInvite: 'You are invited to the family list. Enter your name once and you are in.',
    language: 'Language', 
    yourName: 'Your name', apiUrl: 'Web App URL or invite link', passcode: 'Passcode',
    connect: 'Connect', connecting: 'Connecting…',
    install: 'Install on this phone',
    iosHint: 'On iPhone, first add the app to the Home Screen: Share, then Add to Home Screen. Then open it from there. If there is a switch "Open as Web App", leave it on. If it asks for a link, paste the invite link.',
    invite: 'Share family link',
    inviteHint: 'Anyone who has this link can see and edit the list, so send it only to the family.',
    inviteText: 'Join our shared list:', inviteCopied: 'Invite link copied.', inviteFailed: 'The link could not be copied.',
    disconnect: 'Remove list from this phone', disconnectConfirm: 'Tap again to remove it',
    disconnectPending: 'Tap again: {count} unsynced changes will be lost',
    fillAll: 'Fill in your name, the URL and the passcode.',
    badUrl: 'The URL must start with https://script.google.com/ and end with /exec.',
    devUrl: 'This is the test URL (/dev). Use the deployed one that ends with /exec.',
    errAUTH: 'The passcode is wrong. Check it in Settings.',
    errSETUP: 'The Google Sheet is not ready: {detail}',
    errBUSY: 'Someone else is saving. Trying again shortly.',
    errNETWORK: 'Could not reach the Google Sheet. Check the connection and the Web App URL.',
    errTIMEOUT: 'Google took too long to answer. Trying again shortly.',
    errBAD_RESPONSE: 'Google did not return data. The Web App must be deployed with access for "Anyone".',
    errNOT_FOUND: '“{title}” is no longer in the sheet, so the change was cancelled.',
    errREJECTED: 'The change to “{title}” was not saved: {detail}',
    errOTHER: 'Something went wrong: {detail}',
    conflict: 'Someone changed “{title}” after you did. Their version was kept.',
    back: 'Back', rulesTitle: 'Shopping rules', choosingTitle: 'Which product?',
    chosenOut: 'Left out of this order',
    pickAll: 'All', pickOpen: 'Open', pickMore: 'Show {count} more', pickRows: '{count} products', pickOne: 'One product', pickStores: '{count} stores',
    kind_fresh: 'Fresh', kind_tinned: 'Tinned and pickled', kind_frozen: 'Frozen', kind_dried: 'Dried', kind_special: 'Other kinds', kind_found: 'Found',
    size_kg: '{count} kg', size_l: '{count} l', size_pcs: '{count} pieces', small_kg: '{count} g', small_l: '{count} ml', small_pcs: '',
    priceUpdating: 'being updated', whyNotPublished: 'has not published prices for its site yet', whyUnreachable: 'its prices could not be reached', whyNothing: 'none of the products found', whyOther: 'no prices now',
    estimate: 'By the prices of a branch, not of the site',
    viaTitle: 'The cart at {store} opens through Ramzii', via1: 'Ramzii opens with this list.', via2: 'It compares prices again. You can ignore that and choose {store}.', via3: 'From there you go on to the cart at {store}.',
    openRamzii: 'Go to Ramzii', viaInstead: 'Go through Ramzii instead', shortName: 'The name is shorter, so it is easier to find',
    sendTitle: 'This is what is sent', markAll: 'Tick all',
    produceTitle: 'Fruit and vegetables', fruitToo: 'Buy fruit too?', addThese: 'Would you like to add?', onList: 'Already on the list',
    priceAppConnect: 'Connect the prices app', priceAppText: 'The prices app on this phone brings the prices of Carrefour and Victory. It gets only the address and passcode of the price sheet, and never sees a list.',
    priceAppOn: 'The prices app opens for a moment when you start an order.', priceAppOff: 'Stop using the prices app', priceAppFailed: 'The prices app can\'t be connected with this address and passcode.',
    priceAppUpdate: 'Update Carrefour and Victory from the phone', pricesConnect: 'Connect your own price comparison',
    latinName: 'The name is in English, so it may not be found.', latinChange: 'Hebrew name for {title}',
    recipesTitle: 'Recipes', recipesTitleOrder: 'Cooking soon?', recipesEdit: 'Edit the recipes', recipesText: 'Tap a dish to see what may be worth buying for it.',
    recipeOffer: 'Would you like to add...', recipeAdd: 'Add to the list ({count})', recipeEmpty: 'This dish has no ingredients yet.', ingredientOne: '1 ingredient', ingredientCount: '{count} ingredients',
    recipesEditText: 'Tap a dish to change it.', recipeNew: 'New dish', recipeName: 'Name of the dish', ingredientNew: 'Another ingredient', recipePicture: 'Change the picture', recipeDelete: 'Delete the dish',
    recipeTwice: 'There is a dish with this name already.', ingredientTwice: '"{title}" is there already.', recipeMedicine: 'This looks like a medicine. If you add it here, its name may be sent to a store with the order.', addAnyway: 'Add it anyway', renameMedicine: 'This looks like a medicine, so its name can\'t be sent.', recipesSaved: 'Recipes saved',
    ramzii: 'Compare on the Ramzii website', ramziiDaily: 'on trial, prices renewed once a day',
    sendCompare: 'Only these names and quantities are sent to Ramzii, which shows what they cost in each store.', openCompare: 'Compare at Ramzii',
    openedCompare: 'The comparison opened in another window. If you order from there, come back here after you pay and mark it. Until then nothing is saved as an order.',
    favoritesTitle: 'Favorites', favoritesEdit: 'Edit the favorites', favoritesStaples: 'Regular items', favoritesVegetables: 'Vegetables', favoritesFruit: 'Fruit',
    favoritesStaplesText: 'Asked about before every order: at home, or not? Tap one to change it.',
    favoritesProduceText: 'Offered before every order. Tap one to change it.',
    favoritesNone: 'Nothing here yet.', favoritesNew: 'New favorite', favoritesAmount: 'Amount to start with', favoritesPicture: 'Picture', picturesFood: 'Food', picturesProduce: 'Vegetables, fruit and herbs', picturesDishes: 'Dishes', picturesHome: 'For the home',
    moveUp: 'Up', moveDown: 'Down', favoritesSaved: 'Favorites saved', favoritesUnsaved: 'Your changes are not saved yet.', favoritesLeave: 'Leave without saving',
    favoritesNoName: 'Please write a name.', favoritesTwice: 'It is already here.',
    favoritesMedicine: 'This looks like a medicine, and the pharma list may suit it better. If you add it here, its name may be sent to a store with the order.',
    less: 'Less', more: 'More', somethingElse: 'Other', somethingElseHint: 'What else?',
    vegetablesRemove: 'Delete the vegetables from the list? Untick what should stay.', vegetablesRemoveNow: 'Yes, delete {count}',
    vegetablesStay: 'What you do not delete stays on the list, and is left out of this order.', vegetablesNone: 'There are no vegetables on the list.',
    vegetablesRemoved: 'Deleted: {titles}.', openedTitle: 'Did you order?',
    pricesText: 'Store prices: the address and passcode of your price sheet. Kept on this phone only.',
    pricesUrl: 'Price sheet address (ends with /exec)', pricesToken: 'Price passcode',
    pricesSame: 'This is the address of the family list. Prices have a sheet of their own.', pricesBoth: 'Fill in both price fields, or neither.',
    ruleUsual: 'The usual rule', ruleCheapest: 'Always the cheapest by weight or volume', rulesAgreed: 'Exceptions',
    rulesNone: 'No exceptions yet.',
    ruleBrand: 'Only {brand}', ruleItem: 'Item', ruleOnlyField: 'Only this brand or kind', ruleOnlyHint: 'For example: Oppenheimer', ruleProducts: 'Choose products',
    ruleTwice: 'There is a rule for this item already.', ruleNothing: 'Write a brand or a kind first.', ruleMedicine: 'This looks like a medicine. If you add a rule for it, its name may be sent to a store with the order.',
    ruleMore: 'and {count} more', ruleNew: 'New rule, for example: cottage cheese', ruleRemove: 'Delete this rule',
    pickBrand: 'Your rule: only {brand}.', pickNoBrand: 'No product of {brand} was found. You can search for another one.', pickRemove: 'Forget these products',
    pickText: 'Tick everything that suits you, as many as you like. Each order takes the cheapest of them.',
    pickWritten: 'On the list', pickSearch: 'Search for another product', pickLoading: 'Getting the products of the stores…',
    pickFailed: 'The products did not arrive.', pickNothing: 'No product with this name. Try other words in the search.',
    per_kg: '{price} per kg', per_l: '{price} per litre', per_pcs: '{price} each',
    priceText: 'The prices did not come.', priceWait: 'prices are on their way…',
    priceFrom: 'Prices of {when}',
    comparing: 'Comparing prices…',
    delivery: 'With delivery, {price}', deliveryUnknown: 'Delivery not known',
    belowMinimum: 'Below the minimum order of {price}', salesMissing: 'Without sales, which did not arrive',
    storeBest: 'The cheapest of {count} stores, with delivery', storeFull: 'Has everything', storeMissing: 'Missing: {titles}',
    storesTitle: 'Where to buy?', cheapest: 'Cheapest', storesText: 'Tap a store to see what will be sent.',
    photoState: 'Product photos since the app was opened: {came} came, {none} have none, {busy} did not answer.', photoOff: 'Product photos: the price script did not accept the request.',
    noStore: 'There are no prices to compare right now.',

    baladi: 'Compare on its site', trial: 'on trial',
    sendRamzii: 'Only these names and quantities leave the app.',
    sendStore: 'Only the codes and quantities of these products are sent to {store}, not the names.', checkAmount: 'Check the quantity in the cart',
    sendStays: 'What is not ticked stays on the list.', sendNotIn: 'Not in this order: {titles}.',
    openCart: 'Open the cart at {store}', checkCart: 'Check the products and quantities before you pay.',
    sendTooLong: 'The list is too long to send at once. Take off some items, up to 40 products.',
    openedText: 'Was something not there? Tap it, and it stays on the list.',
    openedNo: 'I have not ordered yet', openedYes: 'Yes, I ordered',
    saveOnly: 'Only save it, without comparing', chooseTitle: 'What to order?', chooseText: 'The exact list is shown again before anything is sent.',
    errPRICE_AUTH: 'The price passcode is wrong. Check it in Settings.', errPRICES: 'Could not reach the price sheet. Check the connection and try again.',
    order: 'Place an order', orderCount: '{count} to buy', orderCountOne: '1 to buy',
    orderNudge: 'The list is getting long: {count} items. Time to order?',
    orderOpen: 'Order saved on {when}', orderBought: 'It arrived',
    orderCancel: 'Cancel the order', orderCancelled: 'The order is cancelled. Everything stays on the list.',
    arrivedTitle: 'What arrived?', arrivedText: 'What did not arrive stays on the list.',
    arrived: 'Arrived', missing: 'Did not', arrivedSave: 'Done',
    arrivedResult: 'Bought: {bought}. Still on the list: {missing}.',
    addTitle: 'Anything to add?', recipesShort: 'What each dish needs', addText: 'On the list: {count} products. Is anything missing?', addTextOne: 'On the list: one product. Is anything missing?', added: '{count} to add', addedOne: 'One to add',
    'stamp-saved': 'You saved about {price}', 'stamp-saved-text': 'compared with similar products at {name}', 'stamp-same': 'About the same price', 'stamp-same-text': 'as similar products at {name}', 'stamp-cheaper': '{name} is about {price} cheaper', 'stamp-cheaper-text': 'Maybe buy some of it there?', stampFrom: 'With delivery, by {matched} of {of} products',
    similarProduct: 'Similar to what you chose for {title}', guess: 'Estimate', guessFrom: 'Prices from {when}', guessFixed: 'Corrected on {when}', paidAsk: 'What did the products above cost, before delivery?', paidWhy: 'Optional. It makes the next estimate better.', paidUnread: 'The amount is not clear. Write a number or leave it empty.', paidOdd: 'The amount is far from the estimate. Was something missing in the cart? Change it, or press again to save it.', guessNoDelivery: 'before delivery', guessSame: 'The same products at {store}: {price}', guessMissing: 'Not included: {titles}', guessFresh: 'In the estimate, to add by hand on their site: {titles}',
    splitTitle: 'Maybe split the shopping?', splitText: '{count} products at {name}, about {price} less, {way}', splitOne: 'One product at {name}, about {price} less, {way}', splitPickup: 'with pickup', splitHome: 'with delivery', splitHeading: 'Cheaper at {name}', splitInstead: 'instead of {price}', splitWay: '{way}: about {price} less, after {fee}', splitUntil: 'Order until {when}', splitArrives: 'Arrives on {when}', splitStays: 'What you order there, tick on the list so it is not ordered twice.', splitOpen: 'To the site of {name}',
    tips: '{count} sales worth a look', tipsOne: 'One sale worth a look', tipSale: 'Not in the order yet. {price} instead of {before}', tipMore: '{price}. In the order now: {count}', tipAdd: 'Add',
    photoTake: 'Take a photo', photoForget: 'Remove my photo', photoFailed: 'The photo did not work. Try again.', photoCredit: 'Photos: Open Food Facts, CC BY-SA 3.0',
    amountUnread: 'The quantity is not clear. Tap to change it.', notHere: 'Not at {store}', noProduct: 'No product was found', isNew: 'New, please check', choose: 'Choose',
    putBack: 'Put back', takeOut: 'Not in this order', openNone: 'Open the cart', openRamziiFor: 'To {store}, through Ramzii', otherStores: 'Other store', about: 'about',
    sendNamed: 'Only these names and quantities are sent to Ramzii.', sendCodes: 'Only codes and quantities are sent.', sendCodesReplace: 'Only codes and quantities are sent. A cart you already have there may be replaced.',
    productAt: '{title}, at {store}', fromPrice: 'from {price}', lookUp: 'Pictures on Google: {title}', searchOther: 'Search for another', onlyNow: 'Only this time', fromNowOn: 'Always',
    staysOnList: 'Stays on the list',
    restockTitle: 'What ran out at home?', restockText: 'Tap what ran out. Whatever stays grey is not bought.',
    nothingToAsk: 'Everything we usually ask about is already on the list.',
    yes: 'Yes', no: 'No',
    finalText: 'Only names and quantities from Groceries. Notes and the other lists stay out.',
    finalOther: '{count} waiting in Other will not be included.', finalOtherOne: '1 waiting in Other will not be included.',
    included: 'Include', excluded: 'Leave out', looksElsewhere: 'Looks like it belongs to {list}, so it is left out',
    orderWait: 'Some changes are not saved yet. Try again in a moment.',
    otherList: 'Careful: this link leads to a different list, in a different Google script. Continue only if you know who sent it. This phone will leave the current list.',
    otherListLost: 'Changes that were not saved yet ({count}) will be lost.', otherListGo: 'Switch to the other list',
    orderChanged: 'The list changed meanwhile. Please check it again.', next: 'Next', close: 'Close',
    copy: 'Copy list', copied: 'Copied.', copyFailed: 'The list could not be copied.',
    orderSavedTitle: 'Order saved', orderSaved: 'It is in the Orders tab of the sheet. You can also copy it to Claude.',
    orderEmpty: 'There is nothing to order.',
    storageFull: 'This phone is out of storage, so changes may not be kept.',
    openSettings: 'Open settings', tryAgain: 'Try again',
    more: 'Search and more', tasksTab: 'Tasks', remainingLabel: '{list}, {count} open',
    place: 'Which list', nobody: 'Not assigned', edit: 'Edit',
    points: 'Points, one on each line', pointCount: '{count} points',
    news: 'New from {who}', newsMore: 'and {count} more', newsSeen: 'Got it', newsOpen: 'Open the page',
    reminderDate: 'Reminder date', reminderTime: 'Time', reminderSet: 'Reminder: {when}',
    hideTitle: 'Keep the task name out of the calendar', remind: 'Reminder in the calendar',
    remindHint: 'Google Calendar opens with everything filled in. Tap Save there. Only you get that alert.',
    remindTitle: 'Something from our list', dateNeeded: 'Choose a date for the reminder.',
    updateReady: 'A new version is ready.', update: 'Update'
  },
  he: {
    refresh: 'רענון', settings: 'הגדרות', lists: 'רשימות', search: 'חיפוש',
    filterCategory: 'סינון לפי קטגוריה',
    allCategories: 'הכול',
    needed: 'לקנות', bought: 'כבר קנינו:)', editItem: 'עריכת פריט',
    clearBought: 'לנקות', quickAdd: 'להוסיף משהו לרשימה?', add: 'הוספה', searchAndFilter: 'חיפוש וסינון',
    neededTask: 'לעשות', boughtTask: 'ווהו, כבר עשינו', editItemTask: 'עריכת משימה',
    quickAddTask: 'מה צריך לעשות?',
    title: 'שם', quantity: 'כמה?', category: 'קטגוריה', assignedTo: 'מי מטפל בזה?',
    notes: 'הערות', save: 'שמירה', delete: 'מחיקה', cancel: 'ביטול',
    titleRequired: 'רגע, חסר שם.', updatedBy: 'שינוי אחרון: {user}, {when}',
    screen: 'באיזו רשימה?', page: 'באיזה דף?', addedTo: 'נוסף ל{list}: {title}', change: 'שינוי',
    alreadyThere: 'היי, זה כבר רשום ב{list}: {title}',
    askPlace: '„{title}”: לאיזו רשימה זה שייך?', askMore: 'ועוד {count}',
    boughtNow: 'נהדר! נרשם כ„נקנה”: {titles}', boughtUnknown: 'אוף... לא מצאנו ברשימה: {titles}', boughtWhat: 'מה קניתם? למשל „קניתי חלב וביצים”.',
    boughtWhich: '„{title}”: איזה מהם קניתם?', boughtNone: 'אף אחד מאלה',
    deleted: 'נמחק: {title}', deletedMany: 'נוקו {count}! ממש ממש כמו המטבח שלנו', undo: 'ביטול',
    synced: 'הכול שמור', syncing: 'שומרים…', offline: 'לא מקוון', error: 'אויה, הגזירה שנפלה עליי! משהו השתבש.', waiting: 'היום, היום, היום היום היום ({count} מחכים לשמירה)', waitingOne: 'היום, היום, היום היום היום (אחד מחכה לשמירה)',
    waitingToSync: 'מחכה לשמירה',
    emptyTitle: 'לא חסר כלום!', emptyText: 'נזכרתם במשהו? כותבים אותו כאן למטה.',
    noMatchTitle: 'אין תוצאות', noMatchText: 'אפשר לנסות חיפוש או סינון אחר.',
    clearFilters: 'ניקוי החיפוש והסינון',
    welcome: 'ברוכים הבאים לרשימה המשותפת (القائمة المشتركة)!',
    welcomeText: 'כאן מצטרפים לרשימה המשותפת. קיבלתם קישור? מדביקים אותו מתחת לשם.',
    welcomeInvite: 'הוזמנתם לרשימה המשותפת. כותבים שם פעם אחת, וזהו.',
    language: 'שפה', 
    yourName: 'איך קוראים לך?', apiUrl: 'כתובת ה־Web App או קישור הזמנה', passcode: 'קוד גישה',
    connect: 'להצטרף', connecting: 'המערכת מטפלת בפניות קודמות, אנא המתינו בסבלנות ומיד תיענו',
    install: 'התקנה בטלפון הזה',
    iosHint: 'באייפון, שלושה צעדים:\n1. לוחצים על כפתור השיתוף (ריבוע עם חץ למעלה). לא רואים אותו? הוא בתוך שלוש הנקודות.\n2. בוחרים „הוספה למסך הבית”. יש שם מתג? משאירים אותו דלוק.\n3. פותחים את הרשימה מהסמל החדש. אם היא מבקשת קישור, מדביקים את הקישור שקיבלתם.',
    invite: 'שיתוף קישור משפחתי',
    inviteHint: 'כל מי שיש לו את הקישור יכול לראות ולערוך את הרשימה, ולכן שולחים אותו רק למשפחה.',
    inviteText: 'בואו לרשימה המשותפת (القائمة المشتركة)!', inviteCopied: 'קישור ההזמנה הועתק.', inviteFailed: 'לא הצלחנו להעתיק את הקישור.',
    disconnect: 'להתנתק מהרשימה בטלפון הזה', disconnectConfirm: 'לחיצה נוספת תסיר את הרשימה',
    disconnectPending: 'לחיצה נוספת תמחק {count} שינויים שעוד לא נשמרו',
    fillAll: 'צריך למלא שם, כתובת וקוד גישה.',
    badUrl: 'הכתובת צריכה להתחיל ב־https://script.google.com/ ולהסתיים ב־/exec.',
    devUrl: 'זו כתובת הבדיקה (/dev). צריך את הכתובת שמסתיימת ב־/exec.',
    errAUTH: 'קוד הגישה שגוי. אפשר לבדוק אותו בהגדרות.',
    errSETUP: 'הגיליון עדיין לא מוכן: {detail}',
    errBUSY: 'איזה קטע! בדיוק עוד מישהו שומר במקביל. בואו ננסה שוב עוד רגע',
    errNETWORK: 'לא ניתן להגיע לגיליון. כדאי לבדוק את החיבור ואת כתובת ה־Web App.',
    errTIMEOUT: 'התשובה מ־Google מתעכבת. ננסה שוב עוד רגע.',
    errBAD_RESPONSE: 'לא התקבלו נתונים מ־Google. צריך לפרוס את ה־Web App עם גישה ל־Anyone.',
    errNOT_FOUND: 'מישהו כבר מחק את „{title}”, אז אין מה לשנות. כמה עצוב.',
    errREJECTED: 'לא הצלחנו לשמור את השינוי ב„{title}”: {detail}',
    errOTHER: 'משהו השתבש: {detail}',
    conflict: 'נה נה בננה, מישהו שינה את „{title}” אחריכם, אז השארנו את השינוי שלו.',
    back: 'חזרה', rulesTitle: 'כללי קנייה', choosingTitle: 'זיהוי מוצרים',
    chosenOut: 'נשארו מחוץ להזמנה',
    pickAll: 'הכול', pickOpen: 'פתיחה', pickMore: 'להציג עוד {count}', pickRows: '{count} מוצרים', pickOne: 'מוצר אחד', pickStores: '{count} חנויות',
    kind_fresh: 'טרי', kind_tinned: 'שימורים וחמוצים', kind_frozen: 'קפואים', kind_dried: 'מיובשים', kind_special: 'סוגים אחרים', kind_found: 'מה שמצאנו',
    size_kg: '{count} ק״ג', size_l: '{count} ליטר', size_pcs: '{count} יחידות', small_kg: '{count} גרם', small_l: '{count} מ״ל', small_pcs: '',
    priceUpdating: 'מתעדכן עכשיו', whyNotPublished: 'עוד אין מחירים באתר שלהם', whyUnreachable: 'המחירים לא הגיעו', whyNothing: 'המוצרים לא נמצאו', whyOther: 'אין כרגע מחירים',
    estimate: 'בלית ברירה, עבדנו עם המחירים של הסניף. זה אומר שבאתר המחירים יכולים להיות קצת אחרים',
    viaTitle: 'העגלה ב{store} נפתחת דרך Ramzii', via1: 'ייפתח האתר של Ramzii, עם הרשימה הזאת.', via2: 'הוא ישווה מחירים שוב. אפשר להתעלם ולבחור {store}.', via3: 'משם עוברים לעגלה ב{store}.',
    openRamzii: 'לעבור ל־Ramzii', viaInstead: 'לנסות דרך Ramzii', shortName: 'השם קוצר כדי שיימצא',
    sendTitle: 'זה מה שיישלח', markAll: 'לסמן הכול',
    produceTitle: 'פירות וירקות', fruitToo: 'האם לקנות גם פירות?', addThese: 'להוסיף משהו מאלה?', onList: 'כבר ברשימה',
    priceAppConnect: 'חיבור אפליקציית המחירים', priceAppText: 'אפליקציית המחירים מביאה לכאן את המחירים של קרפור וויקטורי. היא מכירה רק את "גיליון המחירים", ואף פעם לא רואה את הרשימות שלכם.',
    priceAppOn: 'אפליקציית המחירים מחוברת. היא נפתחת לרגע רק כשצריך מחירים חדשים.', priceAppOff: 'להפסיק להשתמש באפליקציית המחירים', priceAppFailed: 'אי אפשר לחבר את אפליקציית המחירים עם הכתובת והקוד האלה.',
    priceAppUpdate: 'עדכון קרפור וויקטורי מהטלפון', pricesConnect: 'חיבור השוואת המחירים שלנו',
    latinName: 'השם באנגלית, אז ייתכן שלא יימצא.', latinChange: 'איך אומרים {title} בעברית?',
    recipesTitle: 'מתכונים', recipesTitleOrder: 'בישולים בקרוב?', recipesEdit: 'עריכת המתכונים', recipesText: 'לחיצה על מאכל תציע מה כדאי לקנות בשבילו.',
    recipeOffer: 'אולי תרצו להוסיף...', recipeAdd: 'הוספה לרשימה ({count})', recipeEmpty: 'עוד אין מצרכים למאכל הזה.', ingredientOne: 'מצרך אחד', ingredientCount: '{count} מצרכים',
    recipesEditText: 'לחיצה על מאכל פותחת אותו לעריכה.', recipeNew: 'מה עוד מבשלים?', recipeName: 'שם המאכל', ingredientNew: 'אויש, שכחתי שבשביל זה צריך גם...', recipePicture: 'החלפת הציור', recipeDelete: 'מחיקת המאכל',
    recipeTwice: 'כבר יש מאכל בשם הזה.', ingredientTwice: '"{title}" כבר נמצא שם.', recipeMedicine: 'נראה שזו תרופה. אם מוסיפים אותה כאן, השם שלה עשוי להישלח לחנות עם ההזמנה.', addAnyway: 'להוסיף בכל זאת', renameMedicine: 'נראה שזו תרופה, ולכן השם הזה לא יישלח.', recipesSaved: 'המתכונים נשמרו',
    ramzii: 'השוואה באתר Ramzii', ramziiDaily: 'בהרצה, מחירים מעודכנים פעם ביום',
    sendCompare: 'רק השמות והכמויות האלה יישלחו ל־Ramzii, והוא יראה כמה הם עולים בכל חנות.', openCompare: 'השוואה ב־Ramzii',
    openedCompare: 'ההשוואה נפתחה בחלון אחר. אם כבר הזמנתם משם, חזרו לכאן אחר כך כדי לסמן (עד אז שום הזמנה לא נשמרת)',
    favoritesTitle: 'מועדפים', favoritesEdit: 'עריכת המועדפים', favoritesStaples: 'מוצרים קבועים', favoritesVegetables: 'ירקות', favoritesFruit: 'פירות',
    favoritesStaplesText: 'על אלה שואלים לפני כל הזמנה. רוצים לשנות? צריך ללחוץ על המוצר',
    favoritesProduceText: 'את אלה נציע לפני כל הזמנה. רוצים לשנות? צריך ללחוץ על המוצר',
    favoritesNone: 'עוד אין כאן כלום.', favoritesNew: 'להוסיף חדש למועדפים?', favoritesAmount: 'כמה בדרך כלל?', favoritesPicture: 'ציור', picturesFood: 'אוכל', picturesProduce: 'ירקות, פירות ועשבי תיבול', picturesDishes: 'מאכלים', picturesHome: 'לבית',
    moveUp: 'למעלה', moveDown: 'למטה', favoritesSaved: 'המועדפים נשמרו', favoritesUnsaved: 'רגע, עוד לא שמרתם.', favoritesLeave: 'לצאת בלי לשמור',
    favoritesNoName: 'רגע, חסר שם.', favoritesTwice: 'זה כבר מופיע כאן.',
    favoritesMedicine: 'נראה שזו תרופה, ואולי עדיף לרשום אותה בפארם. אם מוסיפים אותה כאן, השם שלה עשוי להישלח לחנות עם ההזמנה.',
    less: 'פחות', more: 'יותר', somethingElse: 'משהו אחר', somethingElseHint: 'מה עוד?',
    vegetablesRemove: 'אז להוריד את הירקות מהרשימה? מבטלים סימון במה שנשאר.', vegetablesRemoveNow: 'כן, להוריד {count}',
    vegetablesStay: 'מה שנשאר ברשימה לא ייכנס להזמנה הזאת.', vegetablesNone: 'אין ירקות ברשימה.',
    vegetablesRemoved: 'נמחקו: {titles}.', openedTitle: 'הזמנתם?',
    pricesText: 'כאן מחברים את גיליון המחירים. הפרטים נשארים רק בטלפון הזה.',
    pricesUrl: 'כתובת גיליון המחירים (מסתיימת ב־/exec)', pricesToken: 'קוד המחירים',
    pricesSame: 'זו הכתובת של הרשימה המשותפת, למחירים יש גיליון נפרד', pricesBoth: 'צריך למלא את שני שדות המחירים, או להשאיר את שניהם ריקים.',
    ruleUsual: 'הכלל הרגיל', ruleCheapest: 'תמיד הכי זול לפי משקל או נפח', rulesAgreed: 'אבללל (כאן מוסיפים יוצאים מן הכלל):',
    rulesNone: 'עוד אין כאן כלום.',
    ruleBrand: 'רק {brand}', ruleItem: 'על איזה מוצר?', ruleOnlyField: 'איזה מותג או סוג?', ruleOnlyHint: 'למשל: אופנהיימר', ruleProducts: 'בחירת מוצרים',
    ruleTwice: 'כבר יש כלל למוצר הזה.', ruleNothing: 'רגע, איזה מותג או סוג?', ruleMedicine: 'נראה שזו תרופה. אם מוסיפים לה כלל, השם שלה עשוי להישלח לחנות עם ההזמנה.',
    ruleMore: 'ועוד {count}', ruleNew: 'על מה הכלל? למשל: קוטג\'', ruleRemove: 'מחיקת הכלל',
    pickBrand: 'לפי הכלל שלכם: רק {brand}.', pickNoBrand: 'לא נמצא מוצר של {brand}. אפשר לחפש מוצר אחר.', pickRemove: 'לשכוח את המוצרים האלה',
    pickText: 'סמנו את כל מה שמתאים לכם. בכל הזמנה ניקח את הזול מביניהם.',
    pickWritten: 'כתוב ברשימה', pickSearch: 'לחפש משהו אחר', pickLoading: 'מביאים את המוצרים מהחנויות…',
    pickFailed: 'המוצרים לא הגיעו.', pickNothing: 'אך מה קרה פה, מה מה מה? לא מצאנו מוצר כזה בכל החנויות! נסו אולי במילים אחרות?',
    per_kg: '{price} לק״ג', per_l: '{price} לליטר', per_pcs: '{price} ליחידה',
    priceText: 'המחירים לא הגיעו.', priceWait: 'המחירים בדרך…',
    priceFrom: 'מחירים מ־{when}',
    comparing: 'בודקים איפה הכי זול…',
    delivery: 'כולל משלוח {price}', deliveryUnknown: 'מחיר המשלוח לא ידוע',
    belowMinimum: 'פחות מהמינימום להזמנה, {price}', salesMissing: 'בלי המבצעים, הם עוד לא הגיעו',
    storeBest: 'הכי זול מ־{count} חנויות, עם משלוח', storeFull: 'הכול נמצא', storeMissing: 'חסר: {titles}',
    storesTitle: 'איפה לקנות?', cheapest: 'הכי זול', storesText: 'לוחצים על חנות כדי לראות מה יישלח.',
    photoState: 'תמונות מוצרים מאז שהאפליקציה נפתחה: {came} הגיעו, ל־{none} אין תמונה, {busy} לא נענו.', photoOff: 'תמונות מוצרים: גיליון המחירים לא קיבל את הבקשה.',
    noStore: 'אין כרגע מחירים להשוואה.',

    baladi: 'השוואה באתר', trial: 'בהרצה',
    sendRamzii: 'רק השמות והכמויות האלה יוצאים מהאפליקציה.',
    sendStore: 'רק הקודים והכמויות של המוצרים האלה יישלחו ל{store}, בלי השמות.', checkAmount: 'כדאי לבדוק את הכמות בעגלה',
    sendStays: 'מה שלא מסומן נשאר ברשימה.', sendNotIn: 'לא בהזמנה הזאת: {titles}.',
    openCart: 'לפתוח את העגלה ב{store}', checkCart: 'לפני שמשלמים, כדאי להציץ במוצרים ובכמויות.',
    sendTooLong: 'הרשימה ארוכה מדי לשליחה אחת. אפשר להוריד סימון מכמה פריטים. כרגע הגבול שלנו הוא 40 מוצרים.',
    openedText: 'משהו לא היה? לוחצים עליו, והוא נשאר ברשימה.',
    openedNo: 'עוד לא הזמנו', openedYes: 'כן, הזמנו',
    saveOnly: 'רק לשמור, בלי להשוות', chooseTitle: 'מה להזמין?', chooseText: 'הרשימה המדויקת תופיע שוב לפני שמשהו נשלח.',
    errPRICE_AUTH: 'קוד המחירים שגוי. אפשר לבדוק אותו בהגדרות.', errPRICES: 'לא ניתן להגיע לגיליון המחירים. כדאי לבדוק את החיבור ולנסות שוב.',
    order: 'ביצוע הזמנה', orderCount: '{count} דברים ברשימה', orderCountOne: 'דבר אחד ברשימה',
    orderNudge: 'כבר {count} דברים ברשימה - תרצו להזמין?',
    orderOpen: 'הזמנה נשמרה: {when}', orderBought: 'ההזמנה הגיעה',
    orderCancel: 'ביטול ההזמנה', orderCancelled: 'ההזמנה בוטלה. הכול נשאר ברשימה.',
    arrivedTitle: 'מה הגיע?', arrivedText: 'מה שלא הגיע יישאר ברשימה.',
    arrived: 'הגיע', missing: 'לא הגיע', arrivedSave: 'הידד, סיימנו!',
    arrivedResult: 'נקנו: {bought}. נשארו ברשימה: {missing}.',
    addTitle: 'להוסיף משהו?', recipesShort: 'מצרכים לפי מאכל', addText: 'ברשימה: {count} מוצרים. חסר משהו?', addTextOne: 'ברשימה: מוצר אחד. חסר משהו?', added: 'נוספו {count}', addedOne: 'נוסף אחד',
    'stamp-saved': 'חסכת כ־{price}', 'stamp-saved-text': 'ביחס לקניית מוצרים דומים ב{name}', 'stamp-same': 'בערך אותו מחיר', 'stamp-same-text': 'כמו מוצרים דומים ב{name}', 'stamp-cheaper': 'ב{name} זול יותר בכ־{price}', 'stamp-cheaper-text': 'אולי כדאי לקנות חלק שם?', stampFrom: 'כולל משלוח, לפי {matched} מתוך {of} מוצרים',
    similarProduct: 'מוצר דומה למה שבחרת ל{title}', guess: 'הערכה', guessFrom: 'מחירים מ־{when}', guessFixed: 'תוקן ב־{when}', paidAsk: 'כמה יצאו המוצרים שלמעלה, לפני משלוח?', paidWhy: 'לא חובה. כך ההערכה הבאה תהיה מדויקת יותר.', paidUnread: 'הסכום לא ברור. כתבו מספר, או השאירו ריק.', paidOdd: 'הסכום רחוק מההערכה. משהו היה חסר בעגלה? אפשר לתקן, או ללחוץ שוב כדי לשמור.', guessNoDelivery: 'לפני משלוח', guessSame: 'אותם מוצרים ב{store}: {price}', guessMissing: 'לא כולל: {titles}', guessFresh: 'נכללים בהערכה, ומוסיפים אותם ידנית באתר: {titles}',
    splitTitle: 'אולי לפצל את הקנייה?', splitText: '{count} מוצרים ב{name}, כ־{price} פחות, {way}', splitOne: 'מוצר אחד ב{name}, כ־{price} פחות, {way}', splitPickup: 'באיסוף', splitHome: 'במשלוח', splitHeading: 'יותר זול ב{name}', splitInstead: 'במקום {price}', splitWay: '{way}: כ־{price} פחות, אחרי תשלום של {fee}', splitUntil: 'להזמין עד {when}', splitArrives: 'מגיע ב־{when}', splitStays: 'מה שהזמנתם שם, סמנו ברשימה, כדי שלא יוזמן פעמיים.', splitOpen: 'לאתר של {name}',
    tips: '{count} מבצעים שכדאי לראות', tipsOne: 'מבצע אחד שכדאי לראות', tipSale: 'עוד לא בהזמנה. {price} במקום {before}', tipMore: '{price}. כרגע בהזמנה: {count}', tipAdd: 'להוסיף',
    photoTake: 'לצלם', photoForget: 'להסיר את הצילום', photoFailed: 'הצילום לא הצליח. אפשר לנסות שוב.', photoCredit: 'תמונות: Open Food Facts, CC BY-SA 3.0',
    amountUnread: 'הכמות לא ברורה. לחיצה כדי לשנות.', notHere: 'אין ב{store}', noProduct: 'לא נמצא מוצר', isNew: 'חדש, מתאים?', choose: 'לבחור',
    putBack: 'להחזיר', takeOut: 'להוציא מההזמנה', openNone: 'לפתוח את העגלה', openRamziiFor: 'ל{store}, דרך Ramzii', otherStores: 'להחליף חנות', about: 'בערך',
    sendNamed: 'Ramzii יקבל רק שמות וכמויות.', sendCodes: 'יישלחו רק קודים וכמויות.', sendCodesReplace: 'יישלחו רק קודים וכמויות. אם כבר יש לכם עגלה שם, היא עלולה להתחלף.',
    productAt: '{title}, ב{store}', fromPrice: 'מ־{price}', lookUp: 'תמונות בגוגל: {title}', searchOther: 'לחפש משהו אחר', onlyNow: 'רק הפעם', fromNowOn: 'תמיד',
    staysOnList: 'נשאר ברשימה',
    restockTitle: 'מה נגמר בבית?', restockText: 'נגמר משהו בבית? סמנו אותו',
    nothingToAsk: 'כל מה שבדרך כלל שואלים עליו כבר ברשימה.',
    yes: 'כן', no: 'לא',
    finalText: 'רק שמות וכמויות מרשימת הסופר. הערות ורשימות אחרות נשארות בחוץ.',
    finalOther: '{count} דברים ב„אחר” לא ייכנסו להזמנה.', finalOtherOne: 'דבר אחד ב„אחר” לא ייכנס להזמנה.',
    included: 'בהזמנה', excluded: 'בחוץ', looksElsewhere: 'נראה שזה שייך ל{list}, אז לא הכנסנו',
    orderWait: 'יש שינויים שעוד לא נשמרו. אפשר לנסות שוב בעוד רגע.',
    otherList: 'זהירות: הקישור הזה מוביל לרשימה אחרת, בסקריפט אחר של Google. ממשיכים רק אם ברור מי שלח אותו. הטלפון הזה יתנתק מהרשימה הנוכחית.',
    otherListLost: '{count} שינויים שעוד לא נשמרו יימחקו.', otherListGo: 'לעבור לרשימה האחרת',
    orderChanged: 'הרשימה השתנתה בינתיים. כדאי לבדוק אותה שוב.', next: 'המשך', close: 'סגירה',
    copy: 'העתקת הרשימה', copied: 'הועתק.', copyFailed: 'לא ניתן להעתיק את הרשימה.',
    orderSavedTitle: 'ההזמנה נשמרה', orderSaved: 'היא נמצאת בלשונית Orders בגיליון. אפשר גם להעתיק אותה ל־Claude.',
    orderEmpty: 'אין מה להזמין.',
    storageFull: 'אין מקום פנוי בטלפון, ולכן ייתכן ששינויים לא יישמרו.',
    openSettings: 'להגדרות', tryAgain: 'לנסות שוב',
    more: 'חיפוש ועוד', tasksTab: 'משימות', remainingLabel: '{list}, פתוחים: {count}',
    place: 'לאיזו רשימה', nobody: 'לא משנה מי', edit: 'עריכה',
    points: 'כאן אפשר לפרט, נקודה אחת בכל שורה', pointCount: 'נקודות: {count}',
    news: 'חדש מ{who}', newsMore: 'ועוד {count}', newsSeen: 'ראיתי', newsOpen: 'לדף המשימות',
    reminderDate: 'תאריך לתזכורת', reminderTime: 'שעה', reminderSet: 'תזכורת: {when}',
    hideTitle: 'בלי שם המשימה ביומן', remind: 'להזכיר לי ביומן',
    remindHint: 'יומן Google ייפתח כשהכול כבר כתוב, רק צריך לשמור שם. התזכורת תגיע רק למי ששמר.',
    remindTitle: 'משהו מהרשימה שלנו', dateNeeded: 'מתי להזכיר? צריך לבחור תאריך.',
    updateReady: 'יש גרסה חדשה.', update: 'עדכון'
  }
};

function t(key, values = {}) {
  const text = TEXT[prefs.lang][key] ?? TEXT.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
}

/* ---------- Saved on this phone ---------- */

const STORE = 'inspector-shopper.';

const store = {
  get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(STORE + key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(STORE + key, JSON.stringify(value));
      return true;
    } catch {
      toast(t('storageFull'));
      return false;
    }
  },
  clear() {
    forgetPhotos();
    ['connection', 'prices', 'server', 'queue', 'order', 'orderMarks', 'asked', 'dual', 'seen', 'trip', 'split', 'paid'].forEach((key) => localStorage.removeItem(STORE + key));
  }
};

const EMPTY_CONFIG = { lists: [], categories: [], members: [], words: [], staples: [], questions: [], settings: {} };

let prefs = {
  lang: 'he',
  list: '',
  folded: ['later'], // Lists on the tasks page that are closed on this phone.
  invites: [], // Invite links already used on this phone.
  ...store.get('prefs', {})
};
let prices = store.get('prices', null);           // { url, token, app } of the price sheet. On the owner's phone only. app: the prices app is connected.
let connection = store.get('connection', null);   // { url, token, user }
let server = store.get('server', null);           // { items, config, role } as last seen in the sheet
let queue = store.get('queue', []);               // changes not confirmed by the sheet yet
let savedOrder = store.get('order', null);        // { id, when, ids } until it arrives or is cancelled
let orderMarks = store.get('orderMarks', {});     // { order id: status } that the sheet does not know yet

const view = { search: '', category: '' };
let sync = { state: server ? 'synced' : 'syncing', error: null };
let clockOffset = 0; // Server time minus phone time, so "later edit wins" is fair.

/* ---------- Data model ---------- */

/*
 * What people see = the last known sheet + the queued changes on top.
 * Rolling a change back is simply removing it from the queue.
 */
function currentItems() {
  const byId = new Map((server?.items || []).map((item) => [item.id, item]));
  for (const op of queue) {
    if (op.action === 'create') byId.set(op.id, { ...op.item, waiting: true });
    if (op.action === 'delete') byId.delete(op.id);
    if (op.action === 'update') {
      const base = byId.get(op.id) || op.snapshot;
      if (base) byId.set(op.id, { ...base, ...op.patch, waiting: true });
    }
  }
  return [...byId.values()];
}

/** Everything except tasks. A task never decides where a shopping item goes. */
const shoppingItems = () => currentItems().filter((item) => !isTasks(listNamed(listOf(item))));

const config = () => ({ ...EMPTY_CONFIG, ...server?.config });
const isOwner = () => server?.role === 'owner';

function currentList() {
  const lists = config().lists;
  return lists.find((list) => list.value === prefs.list) || lists[0] ||
    { value: 'groceries', kind: 'shopping', labelEn: TEXT.en.lists, labelHe: TEXT.he.lists, icon: '' };
}

/** Items whose list was removed from Config stay reachable in Other, never in a list that goes to a store. */
function listOf(item) {
  const has = (value) => config().lists.some((entry) => entry.value === value);
  return [item.list, UNSORTED].find(has) || config().lists[0]?.value;
}

const itemsIn = (list) => currentItems().filter((item) => listOf(item) === list);
/** The categories of a list. On a tasks page these are the lists on it, and the general "Other" is not one of them. */
const categoriesOf = (list) => {
  const own = config().categories.filter((entry) => entry.list === list);
  return isTasks(listNamed(list)) && own.length ? own : config().categories.filter((entry) => !entry.list || entry.list === list);
};
const DEFAULT_TASKS = 'remember';

const label = (entry) => (prefs.lang === 'he' ? entry.labelHe : entry.labelEn) || entry.value;
const isTasks = (list) => list.kind === 'tasks';
const listNamed = (value) => config().lists.find((entry) => entry.value === value) || currentList();
const listText = (key, list = currentList()) => t(isTasks(list) ? key + 'Task' : key);

const serverNow = () => new Date(Date.now() + clockOffset).toISOString();

function newId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 15) | 64;
  b[8] = (b[8] & 63) | 128;
  const hex = [...b].map((n) => n.toString(16).padStart(2, '0')).join('');
  return hex.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
}

/* ---------- Changes: shown at once, sent in the background ---------- */

function enqueue(ops) {
  queue = store.get('queue', queue); // Another tab may have added something.
  queue.push(...ops.map((op) => ({ opId: newId(), editedAt: serverNow(), ...op })));
  store.set('queue', queue);
  render();
  syncNow();
}

/** auto: the sheet may pick a better list, because it remembers deleted items too. */
function createItem(fields, auto = false) {
  const id = newId();
  const stamp = serverNow();
  const item = {
    id, status: 'needed', ...fields,
    createdAt: stamp, createdBy: connection.user, updatedAt: stamp, updatedBy: connection.user
  };
  enqueue([{ action: 'create', id, item, auto }]);
  return id;
}

/* Sorting. Code.gs has the same rules (sortKey_, sortItem_); keep them alike. */

const sortKey = (text) => text.toLowerCase()
  .replace(/[\u0591-\u05BD\u05BF-\u05C7'"\u05F3\u05F4\u2019]/g, '')
  .replace(/[^a-z0-9\u05D0-\u05EA]+/g, ' ').trim();
const sameText = (a, b) => (sortKey(a) || a) === (sortKey(b) || b);

/** "Milk 3%" mentions "milk". Only whole words count. */
const mentions = (title, words) => Boolean(words) && ` ${sortKey(title)} `.includes(` ${sortKey(words)} `);

/**
 * More words, used only when the Config tab has no match. They are here so that
 * a longer list reaches everyone with an app update, without touching the sheet.
 */
const MORE_WORDS = [
  ['pharma', 'medicine', 'allergy, allergies, antihistamine, pills, tablets, antibiotics, aspirin, paracetamol, nasal spray, ointment, antacid, probiotics, omega 3, magnesium, zinc, iron supplement, first aid, inhaler, mosquito repellent, ' +
    'אלרגיה, אלרגיות, אנטיהיסטמין, כדורים, גלולות, אנטיביוטיקה, אספירין, אקמולי, נובימול, אדויל, זירטק, לוריד, טלפסט, אריוס, קלריטין, אוטריוין, סטרימר, תרסיס לאף, תרסיס אף, תרסיס לגרון, טיפות, כאב ראש, כאבי ראש, כאב גרון, כאבי גרון, כאבי בטן, צרבת, שיעול, צינון, שפעת, נזלת, משחת, פניסטיל, בפנטן, יוד, פולידין, גזה, אגד, עזרה ראשונה, משאף, אינהלציה, מגנזיום, אבץ, כדורי ברזל, אומגה 3, חומצה פולית, תוסף תזונה, תוספי תזונה, מלטונין, דוחה יתושים, בדיקת הריון, בדיקת קורונה'],
  ['pharma', 'hygiene', 'lotion, moisturizer, lip balm, hair gel, hairbrush, nail clippers, nail polish, tweezers, contact lens solution, floss, ' +
    'תחליב, תחליב רחצה, לחות, קרם לחות, וזלין, שפתון, ליפסטיק, מסקרה, מסיר איפור, מי פנים, ג׳ל לשיער, גל לשיער, גל רחצה, מסכה לשיער, צבע לשיער, מברשת שיער, מסרק, גומיות לשיער, סיכות לשיער, גוזז ציפורניים, קוצץ ציפורניים, לק, אצטון, פינצטה, סכיני גילוח, תער, מגיני תחתון, תמיסה לעדשות, עדשות מגע, אלכוגל, שעווה'],
  ['pharma', 'baby', 'baby bottle, baby bottles, baby shampoo, diaper cream, ' +
    'בקבוק תינוק, בקבוקי תינוק, בקבוק לתינוקת, מטרנה, נוטרילון, משחת החתלה, קרם החתלה, פטמות לבקבוק, מחית לתינוק'],
  ['groceries', 'pantry', 'noodles, pesto, maple syrup, breadcrumbs, olives, raisins, seeds, ' +
    'נודלס, אטריות, פסטו, מייפל, סירופ מייפל, צימוקים, קורנפלור, קמח תפוחי אדמה, סודה לשתייה, אפונה, גריסים, פולנטה, פתי בר, ופל, ופלים, בייגלה, תפוציפס, דוריטוס, אצות, טונה בשמן, חלבה, אבקת סוכר, ממתיק, סטיביה'],
  ['groceries', 'dairy', 'tofu, hard cheese, chocolate milk, ' + 'טופו, שוקו, ריקוטה, מסקרפונה, גאודה, חלומי, מרגרינה, קרם פרש'],
  ['groceries', 'produce', 'arugula, kale, thyme, rosemary, chives, sage, oregano, leeks, radishes, asparagus, artichoke, sprouts, turnip, pumpkin, squash, chili pepper, ' +
    'פטרוזליה, פטרוזילה, פטרוסיליה, פטרזיליה, כוזברה, קוסברה, נעננע, ריחן, בזיליקים, טימין, תימין, רוזמרין, מרווה, אורגנו, לואיזה, לימונית, לימון גרס, כרפס, קייל, מנגולד, צנונית, לפת, ארטישוק ירושלמי, בצל סגול, כרוב סגול, כרוב ניצנים, פקוס, במיה, פול, שעועית ירוקה, ראש שום, חסות, עשבי תיבול, ליים, תות, תות שדה, תפוח ירוק, תפוח אדום, פטל טרי, קלחי תירס'],
  ['groceries', 'produce', 'radish, beet, fennel, leek, chili, blueberries, plums, cherries, ' +
    'כרישה, צילי, רוקט, עירית, נבטים, אספרגוס, ארטישוק, אוכמניות, דובדבנים, פפאיה, פומלה, תאנים, אפרסמון, משמש, משמשים'],
  ['groceries', 'meat', 'lamb, ribs, bacon, ham, ' + 'כבש, אנטריקוט, צלעות, אסאדו, כבד, סלמי, נתחי דג, בקלה, מוסר ים, פילה'],
  ['groceries', 'household', 'cling film, dishwasher salt, stain remover, window cleaner, ' +
    'שקיות, מסיר כתמים, מנקה חלונות, אבקת ניקוי, סמרטוט, סמרטוטים, כפפות ניקוי, מטהר אוויר, סודה קאוסטית, סטנול, נרות'],
  ['home', 'tools', 'screwdriver, hammer, charger, cable, plug, adapter, ' +
    'פטיש, מטען, כבל, שקע, תקע, מתאם, מפצל, וו, ווים, סיליקון, ברז, מסקינטייפ, סולם, מברגה'],
  ['home', 'kitchenware', 'kettle, toaster, mug, mugs, bowl, bowls, colander, ' +
    'טוסטר, ספלים, קערה, קערות, צלחת, מזלג, קולפן, פותחן, מגש, מצקת, תרמוס'],
  ['home', 'other', 'mirror, picture frame, shelf, ' + 'מראה, מסגרת, מדף, מדפים, קולב, אדנית, אדמה לעציצים, מטריה, שעון קיר, קופסת אחסון'],
  ['clothing', 'other', 'tights, t shirt, shorts, hoodie, raincoat, slippers, swimsuit, ' +
    'טישרט, טי שרט, גרב, גרבי, גרביונים, קפוצון, נעלי, נעלי בית, מגפי גשם, מעיל גשם, בוקסר, בוקסרים, עניבה, קרדיגן, סריג, חליפה, מכנסי, מכנסונים, שרוכים']
].map(([list, category, words]) => ({ list, category, words: words.split(',').map(sortKey) }));

/**
 * PRIVACY: these win over every food word, so "sugar test strips" goes to the
 * pharmacy and not to Groceries. Code.gs has the same lists; keep them alike.
 */
const splitWords = (text) => text.split(',').map(sortKey);
const MEDICAL = splitWords('tea tree oil, test strip, test strips, nasal strips, strips, capsules, ear drops, eye drops, nose drops, nasal, cough, sore throat, headache, fever, allergy, medicine, medication, prescription, insulin, glucose monitor, ovulation test, pregnancy test, ' +
  'שמן עץ התה, שמן עץ תה, בדיקת, בדיקות, ערכת בדיקה, מקלונים, מקלוני בדיקה, קפסולות, תרסיס לאף, לאף, לאוזניים, טיפות, לשיעול, לגרון, לכאב, לכאבים, לכאבי ראש, לחום, מוריד חום, לצינון, לאלרגיה, אלרגיה, תרופה, תרופות, תרופת, מרשם, אינסולין, מד סוכר, אנטיביוטיקה');
const NOT_MEDICAL = splitWords('coffee, espresso, nespresso, laundry, dishwasher, chicken, bacon, קפה, אספרסו, נספרסו, כביסה, למדיח, מדיח, עוף'); // Coffee capsules, chicken strips.
// Not an ointment and not a cough syrup, though they share a word with them. Only for orders, see isMedicine() in shop.js.
const FOOD_AND_HOME = splitWords('toothpaste, maple syrup, משחת שיניים, סירופ מייפל, סירופ אגבה, סירופ סוכר, סירופ תירס, סירופ שוקולד, סירופ פטל');
const isMedical = (title) => MEDICAL.some((word) => mentions(title, word)) &&
  !NOT_MEDICAL.some((word) => mentions(title, word));

function matchWords(title, entries) {
  let best = null;
  for (const entry of entries) {
    for (const word of entry.words) {
      if (mentions(title, word) && word.length > (best?.size || 0)) {
        best = { list: entry.list, category: entry.category, size: word.length };
      }
    }
  }
  return best && { list: best.list, category: best.category };
}

/** The list and category for an item, or null when it is not known. */
function sortItem(title, exceptId) {
  const staple = isMedical(title) ? null : config().staples.find((entry) => sameText(entry.labelHe, title) || sameText(entry.labelEn, title));
  if (staple) return { list: staple.list, category: staple.category }; // What is asked before every order.
  if (isDual(title)) return dualPlace(title);
  const past = shoppingItems().find((item) => item.id !== exceptId && item.list !== UNSORTED && sameText(item.title, title));
  if (past) return { list: listOf(past), category: past.category };
  const { lists, words } = config();
  if (isMedical(title) && lists.some((list) => list.value === 'pharma')) return { list: 'pharma', category: 'medicine' };
  return matchWords(title, words) ||
    matchWords(title, MORE_WORDS.filter((entry) => lists.some((list) => list.value === entry.list)));
}

/*
 * Sold in the supermarket and in the pharmacy, so nobody but the family knows which.
 * PRIVACY: until that is answered such an item is not a grocery, so it is in no order.
 */
const DUAL = splitWords('shampoo, conditioner, soap, body wash, shower gel, toothpaste, toothbrush, toothbrushes, dental floss, floss, mouthwash, deodorant, sunscreen, razor, razors, razor blades, shaving cream, shaving gel, face cream, hand cream, body cream, body lotion, lotion, moisturizer, pads, tampons, panty liners, cotton pads, cotton swabs, cotton wool, hand sanitizer, formula, baby food, ' +
  'שמפו, מרכך שיער, מסכה לשיער, גל לשיער, סבון, סבון ידיים, סבון גוף, סבון פנים, אל סבון, גל רחצה, תחליב, תחליב רחצה, משחת שיניים, מברשת שיניים, מברשות שיניים, חוט דנטלי, מי פה, דאודורנט, קרם הגנה, סכין גילוח, סכיני גילוח, קצף גילוח, גל גילוח, קרם, קרם פנים, קרם ידיים, קרם גוף, קרם לחות, וזלין, אלכוגל, ' +
  'תחבושות היגייניות, תחבושת היגיינית, פדים, טמפון, טמפונים, מגן תחתון, מגיני תחתון, צמר גפן, מקלוני אוזניים, מטרנה, סימילאק, נוטרילון, תמל, מחית לתינוק');
let dualLists = store.get('dual', {}); // What was answered on this phone: name and list.

function isDual(title) {
  const { lists, words } = config();
  if (isMedical(title) || !['pharma', 'groceries'].every((value) => lists.some((list) => list.value === value))) return false;
  const [known] = DUAL.filter((word) => mentions(title, word)).sort((a, b) => b.length - a.length);
  if (!known) return false;
  // "סבון כלים" is only for the supermarket, and "קרם קוקוס" is food.
  return ![...words, ...MORE_WORDS].some((entry) => entry.words.some((word) =>
    word.length > known.length && mentions(title, word) && !(entry.list === 'pharma' && entry.category !== 'medicine')));
}

/** Where the family wants it, or null when that was not said yet. That it is in the pharma list can be the guess of an older version. */
function dualPlace(title) {
  const past = shoppingItems().find((item) => ![UNSORTED, 'pharma'].includes(item.list) && sameText(item.title, title));
  const list = past ? listOf(past) : dualLists[sortKey(title)];
  if (!list) return null;
  return { list, category: past?.category || { pharma: 'hygiene', groceries: 'household' }[list] || 'other' };
}

function keepDual(title, list) {
  if (!isDual(title)) return;
  dualLists = { ...dualLists, [sortKey(title)]: list };
  store.set('dual', dualLists);
}

const waitsForDual = (item) => item.status === 'needed' && [UNSORTED, 'pharma'].includes(item.list) &&
  item.updatedBy === connection?.user && isDual(item.title) && !dualPlace(item.title);

/* Asking where an unknown item belongs. The answer is saved by moving the item:
   the sheet remembers where every item was last, so the whole family gets it. */

const UNSORTED = 'other';
let asked = store.get('asked', null); // Ids that were answered on this phone, and older ones still to ask about.

/** Added by this person, not changed since, and no better place was found. */
const untouched = (item) => item.status === 'needed' && item.category === 'other' &&
  item.updatedBy === connection?.user && item.updatedAt === item.createdAt;

const unsortedItems = () => currentItems().filter((item) => waitsForDual(item) || (untouched(item) && !asked?.done.includes(item.id) &&
  (item.list === UNSORTED || asked?.old.includes(item.id)) && config().lists.length > 1));

function markAsked(id) {
  const exists = new Set(currentItems().map((item) => item.id));
  asked = { ...asked, done: [...asked.done, id].filter((entry) => exists.has(entry)) };
  store.set('asked', asked);
}

/** Runs after each sync: what the words know is moved, and the rest is asked about. */
function placeUnsorted() {
  if (!asked) {
    // Before version 1.3 unknown items stayed on the open screen. Go over those once.
    asked = { done: [], old: currentItems().filter((item) => untouched(item)).map((item) => item.id) };
    store.set('asked', asked);
  }
  for (const item of unsortedItems()) {
    const sorted = sortItem(item.title, item.id);
    if (!sorted) continue;
    markAsked(item.id);
    updateItem(item, sorted);
  }
}

/** Shows the first open question about a bought item. Returns false when there is none. */
function askWhichBought() {
  const open = new Map(currentItems().filter((item) => item.status === 'needed').map((item) => [item.id, item]));
  boughtQuestions = boughtQuestions.filter((question) => question.ids.some((id) => open.has(id)));
  const [question] = boughtQuestions;
  if (!question) return false;
  const answer = (id) => {
    boughtQuestions = boughtQuestions.filter((entry) => entry !== question);
    if (id) markBought([id]);
    render();
  };
  const choice = (key, text, id) => h('button', { type: 'button', 'data-key': key, onclick: () => answer(id) }, h('bdi', {}, text));
  $('#ask').hidden = false;
  $('#ask-text').textContent = t('boughtWhich', { title: question.said });
  $('#ask-lists').replaceChildren(
    ...question.ids.filter((id) => open.has(id)).map((id) => choice('which:' + id, open.get(id).title, id)),
    choice('which:none', t('boughtNone'), ''));
  $('#ask-lists').classList.remove('pictures');
  return true;
}

let placeQuestions = []; // New tasks that wait for an answer, on this phone.

function askTaskPlace() {
  const list = currentList();
  placeQuestions = placeQuestions.filter((id) => currentItems().some((item) => item.id === id && item.status === 'needed'));
  const item = currentItems().find((entry) => entry.id === placeQuestions[0]);
  if (!item || item.list !== list.value || categoriesOf(list.value).length < 2) return false;
  $('#ask').hidden = false;
  $('#ask-text').textContent = t('askPlace', { title: item.title });
  $('#ask-lists').classList.toggle('pictures', categoriesOf(list.value).every((entry) => PART_PICTURES.includes(entry.value)));
  $('#ask-lists').replaceChildren(...categoriesOf(list.value).map((entry) => h('button', {
    type: 'button', 'data-key': 'place:' + entry.value,
    onclick: () => {
      placeQuestions = placeQuestions.filter((id) => id !== item.id);
      updateItem(item, { category: entry.value });
      render();
    }
  }, partPicture(entry.value), label(entry))));
  return true;
}

function renderAsk() {
  // An item that is still on its way may be one the sheet remembers, so wait for the answer.
  const waitForSheet = sync.state === 'syncing' || sync.state === 'synced';
  const items = unsortedItems().filter((item) => !(item.waiting && waitForSheet))
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const [item] = items;
  const box = $('#ask');
  if (askWhichBought() || askTaskPlace()) return;
  box.hidden = !item;
  if (!item) return;
  if (toastItem === item.id) $('#toast').hidden = true;
  $('#ask-text').textContent = [t('askPlace', { title: item.title }),
    items.length > 1 && t('askMore', { count: items.length - 1 })].filter(Boolean).join(' ');
  $('#ask-lists').classList.add('pictures');
  const dual = waitsForDual(item);
  $('#ask-lists').replaceChildren(...config().lists.filter((list) => !dual || ['groceries', 'pharma'].includes(list.value)).map((list) => h('button', {
    type: 'button', 'data-key': 'ask:' + list.value,
    onclick: () => {
      markAsked(item.id);
      keepDual(item.title, list.value);
      updateItem(item, { list: list.value, ...(dual && dualPlace(item.title)) });
      render();
      toast(t('addedTo', { list: label(list), title: item.title }));
    }
  }, picture(list), shortLabel(list))));
}

/* "I bought milk and eggs", typed or dictated with the phone keyboard's microphone. */

const BOUGHT = /^\s*(?:(?:אני|אנחנו|כבר)\s+)*(?:קניתי|קנינו|נקנו|נקנה)(?=[\s,:]|$)[\s,:]*|^\s*(?:(?:i|we|just|already|have|i've|we've|i\u2019ve)\s+)*bought(?=[\s,:]|$)[\s,:]*/i;
const SKIPPED = /^(?:את|גם|וגם|עוד|היום|כבר|the|a|an|some|and|also|today|\d+)$/;
let boughtQuestions = []; // { said, ids } where the name fits several items, or not exactly.

/**
 * Finds the items a sentence names. Dictation has no commas, so at every word
 * the longest run of words that fits an open item is taken.
 */
function readBought(text) {
  const open = shoppingItems().filter((item) => item.status === 'needed');
  const result = { ids: new Set(), questions: [], unknown: [] };
  const lookUp = (words) => {
    const said = words.join(' ');
    // "וחלב", "החלב" and "והחלב" are all "חלב". The word as it was said comes first.
    for (const name of new Set([said, said.replace(/^ו/, ''), said.replace(/^ו?ה/, '')])) {
      if (!name || SKIPPED.test(name)) continue;
      const exact = open.filter((item) => sortKey(item.title) === name);
      const found = exact.length ? exact : open.filter((item) => mentions(item.title, name));
      if (found.length) return { name, found };
    }
    return null;
  };
  for (const part of text.split(/[\n;,.]+(?!\d)/)) {
    const words = sortKey(part).split(' ').filter(Boolean);
    let last = null;   // The match right before this word.
    let loose = [];    // Words that fit nothing.
    const flush = () => {
      if (loose.length && last && !/^(ו|and )/.test(loose.join(' '))) {
        // "חלב שקדים" when only "חלב" is on the list: ask, do not guess.
        result.questions.push({ said: [last.name, ...loose].join(' '), ids: last.found.map((item) => item.id) });
        last = null;
      } else if (loose.length) {
        result.unknown.push(loose.join(' ').replace(/^(?:ו|and )(?=.{2})/, ''));
      }
      loose = [];
    };
    const settle = () => {
      if (!last) return;
      if (last.found.length === 1) result.ids.add(last.found[0].id);
      else result.questions.push({ said: last.name, ids: last.found.map((item) => item.id) });
      last = null;
    };
    for (let at = 0; at < words.length;) {
      let size = words.length - at;
      let match = null;
      while (size && !(match = lookUp(words.slice(at, at + size)))) size -= 1;
      if (match) {
        flush();
        settle();
        last = match;
        at += size;
        continue;
      }
      if (!SKIPPED.test(words[at])) {
        if (/^ו/.test(words[at]) || words[at - 1] === 'and') {
          flush();
          settle();
        }
        loose.push(words[at]);
      }
      at += 1;
    }
    flush();
    settle();
  }
  result.questions = result.questions
    .map((question) => ({ ...question, ids: question.ids.filter((id) => !result.ids.has(id)) }))
    .filter((question) => question.ids.length);
  return result;
}

function markBought(ids, unknown = []) {
  const items = currentItems().filter((item) => ids.includes(item.id) && item.status === 'needed');
  items.forEach((item) => updateItem(item, { status: 'bought' }));
  const message = [
    items.length && t('boughtNow', { titles: items.map((item) => item.title).join(', ') }),
    unknown.length && t('boughtUnknown', { titles: unknown.join(', ') })
  ].filter(Boolean).join('. ');
  if (message) toast(message, items.length ? t('undo') : '', items.length ? () => backToList(items.map((item) => item.id)) : null);
}

function backToList(ids) {
  currentItems().filter((item) => ids.includes(item.id)).forEach((item) => updateItem(item, { status: 'needed' }));
}

function boughtFromText(text) {
  const { ids, questions, unknown } = readBought(text);
  if (!ids.size && !questions.length && !unknown.length) toast(t('boughtWhat'));
  boughtQuestions.push(...questions);
  markBought([...ids], unknown);
  render();
}

/** A name is enough. "eggs, milk" adds two items. */
function addFromText(text) {
  if (isTasks(currentList())) return addTask(text);
  if (BOUGHT.test(text)) return boughtFromText(text.replace(BOUGHT, ''));
  const titles = text.split(/[\n;]|,(?!\d)/).map((part) => part.trim()).filter(Boolean);
  for (const title of titles) addByName(title);
}

function addByName(title) {
  const matches = shoppingItems().filter((item) => sameText(item.title, title));
  const open = matches.find((item) => item.status === 'needed');
  if (open) {
    toast(t('alreadyThere', { list: label(listNamed(listOf(open))), title: open.title }));
    return open.id;
  }
  let id;
  let place;
  if (matches.length) { // Bought before: put it back on the list.
    ({ id } = matches[0]);
    place = listOf(matches[0]);
    updateItem(matches[0], { status: 'needed' });
  } else {
    const sorted = sortItem(title);
    // With no match it waits in Other until someone says where it belongs.
    const canAsk = config().lists.some((list) => list.value === UNSORTED);
    place = sorted?.list || (canAsk ? UNSORTED : currentList().value);
    id = createItem({
      list: place, title, quantity: '', category: sorted?.category || (!canAsk && view.category) || 'other',
      assignedTo: '', notes: ''
    }, !(place === 'pharma' && isMedical(title)) && !isDual(title)); // The sheet must not move a medicine by a food word, or guess.
  }
  if (place !== currentList().value) {
    toast(t('addedTo', { list: label(listNamed(place)), title }), t('change'), () => {
      const item = currentItems().find((entry) => entry.id === id);
      if (item) openItem(item);
    });
    toastItem = id;
  }
  return id;
}

/** A task stays on the page where it was typed. Which of the lists there is asked right away. */
function addTask(title) {
  const list = currentList().value;
  const open = itemsIn(list).find((item) => item.status === 'needed' && sameText(item.title, title));
  if (open) return toast(t('alreadyThere', { list: label(currentList()), title: open.title }));
  const id = createItem({ list, title, quantity: '', category: view.category || DEFAULT_TASKS, assignedTo: '', notes: '', remindAt: '' });
  if (!view.category) placeQuestions.push(id);
  render();
}

/** Sends only the fields that changed, with what they were before. */
function updateItem(before, fields) {
  const patch = {};
  const prev = {};
  for (const [key, value] of Object.entries(fields)) {
    if (value !== before[key]) {
      patch[key] = value;
      prev[key] = before[key] ?? '';
    }
  }
  if (!Object.keys(patch).length) return;
  enqueue([{
    action: 'update', id: before.id, patch, prev,
    baseUpdatedAt: before.updatedAt, title: before.title
  }]);
}

const removeItems = (items) => enqueue(items.map((item) => ({ action: 'delete', id: item.id, title: item.title })));
const restoreItems = (items) => enqueue(items.map(({ waiting, ...snapshot }) => ({
  action: 'update', id: snapshot.id, patch: { isDeleted: false }, snapshot, title: snapshot.title
})));

function deleteItems(items) {
  removeItems(items);
  const message = items.length === 1
    ? t('deleted', { title: items[0].title })
    : t('deletedMany', { count: items.length });
  toast(message, t('undo'), () => restoreItems(items));
}

/* ---------- Talking to Apps Script ---------- */

class ApiError extends Error {
  constructor(code, detail = '') {
    super(detail || code);
    this.code = code;
    this.detail = detail;
  }
}

async function callApi(target, action, payload = {}) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 45000);
  let text;
  try {
    // text/plain keeps this a "simple" request: Apps Script cannot answer a CORS preflight.
    const response = await fetch(target.url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action, token: target.token, user: target.user, ...payload }),
      credentials: 'omit',
      redirect: 'follow',
      signal: abort.signal
    });
    text = await response.text();
  } catch {
    throw new ApiError(abort.signal.aborted ? 'TIMEOUT' : 'NETWORK');
  } finally {
    clearTimeout(timer);
  }

  let reply;
  try {
    reply = JSON.parse(text);
  } catch {
    throw new ApiError('BAD_RESPONSE'); // A Google sign-in or error page.
  }
  if (!reply.ok) throw new ApiError(reply.code || 'SERVER', reply.error);
  if (reply.data?.serverTime) clockOffset = Date.parse(reply.data.serverTime) - Date.now();
  return reply.data;
}

function errorText(error) {
  return TEXT.en['err' + error.code]
    ? t('err' + error.code, { detail: error.detail })
    : t('errOTHER', { detail: error.detail || error.code });
}

/* ---------- Sync ---------- */

const BATCH_SIZE = 100;
const RETRY_SECONDS = [5, 15, 60, 300];
const POLL_SECONDS = 45;
let running = false;
let runAgain = false;
let failures = 0;
let retryTimer = 0;

async function syncNow() {
  if (!connection) return;
  if (running) {
    runAgain = true;
    return;
  }
  running = true;
  clearTimeout(retryTimer);
  const target = connection;
  setSync('syncing');

  try {
    do {
      runAgain = false;
      queue = store.get('queue', queue);
      const ops = queue.slice(0, BATCH_SIZE);
      const data = await callApi(target, 'batchSync', {
        ops: ops.map(({ snapshot, title, ...op }) => op),
        ...(seen > (server?.seenUntil || '') && { seen })
      });
      if (connection !== target) return; // Settings changed meanwhile.
      acceptReply(ops, data);
      await sendOrderMarks(target);
      if (connection !== target) return;
    } while (runAgain || queue.length);
    failures = 0;
    setSync('synced');
    addAskedFavorites();
  } catch (error) {
    if (connection !== target) return;
    const code = error instanceof ApiError ? error.code : 'OTHER';
    if (code === 'OTHER') console.error(error);
    const offline = !navigator.onLine && (code === 'NETWORK' || code === 'TIMEOUT');
    setSync(offline ? 'offline' : 'error', error instanceof ApiError ? error : new ApiError('OTHER', error.message));
    if (code !== 'AUTH' && code !== 'SETUP') {
      const wait = RETRY_SECONDS[Math.min(failures++, RETRY_SECONDS.length - 1)];
      retryTimer = setTimeout(syncNow, wait * 1000);
    }
  } finally {
    running = false;
    if (connection && connection !== target) syncNow();
  }
}

const fromReply = ({ items, config, role, familyToken, seenUntil, rules, recipes }) => ({ items, config, role, familyToken, seenUntil, rules, recipes });

function acceptReply(sentOps, data) {
  const finished = new Set(sentOps.map((op) => op.opId));
  queue = store.get('queue', queue).filter((op) => !finished.has(op.opId));
  store.set('queue', queue);
  server = fromReply(data);
  store.set('server', server);

  for (const result of data.results || []) {
    const op = sentOps.find((sent) => sent.opId === result.opId);
    const title = result.item?.title || op?.item?.title || op?.title || '';
    if (!result.ok) {
      toast(t(result.code === 'NOT_FOUND' ? 'errNOT_FOUND' : 'errREJECTED', { title, detail: result.error }));
    } else if (result.conflicts?.length) {
      toast(t('conflict', { title }));
    } else if (op?.action === 'create' && op.item.list === UNSORTED && result.item && result.item.list !== UNSORTED) {
      toast(t('addedTo', { list: label(listNamed(result.item.list)), title })); // The sheet remembered it.
    }
  }
  placeUnsorted();
  render();
}

function setSync(state, error = null) {
  sync = { state, error };
  renderStatus();
}

/* ---------- Screen ---------- */

const $ = (selector) => document.querySelector(selector);

/** Builds an element. Text is always set as text, never as HTML. */
function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'class') node.className = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.filter((child) => child !== null && child !== undefined && child !== false));
  return node;
}

function drawing(className, d) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', className);
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  svg.append(path);
  return svg;
}
const bell = () => drawing('bell', 'M5 17.5C7 15.5 6.5 13 6.8 10C7.2 6.5 9.3 4.8 12 4.7C14.8 4.8 16.8 6.6 17.2 10C17.5 13 17.2 15.4 19.2 17.3C14.5 17.9 9.5 17.9 5 17.5M10 20.6C11 21.8 13 21.8 14 20.6');
const arrow = () => drawing('arrow', 'M4 8.5C7 12 9.5 14.5 12.2 16.500C14.5 14 17 11.5 20 8');

/** Pages with their own picture and tape in art/. Any other list shows the sign from the Config tab. */
const PICTURES = ['groceries', 'home', 'pharma', 'clothing', 'other', 'tasks', 'laundry', 'schedule'];
const artOf = (list) => (PICTURES.includes(list.value) ? list.value : '');
const picture = (list) => (artOf(list)
  ? h('img', { class: 'picture', src: `art/${artOf(list)}.webp`, alt: '' })
  : h('span', { class: 'picture', 'aria-hidden': 'true' }, list.icon || '•'));
const shortLabel = (list) => (list.value === 'tasks' ? t('tasksTab') : label(list));

function applyPrefs() {
  const root = document.documentElement;
  root.lang = prefs.lang;
  root.dir = prefs.lang === 'he' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll('[data-i18n-label]').forEach((node) => node.setAttribute('aria-label', t(node.dataset.i18nLabel)));
  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => { node.placeholder = t(node.dataset.i18nPlaceholder); });
}

function savePrefs(changes) {
  prefs = { ...prefs, ...changes };
  store.set('prefs', prefs);
  applyPrefs();
  render();
}

function render() {
  if (drag?.moving) { // Do not take the row away from under the finger.
    drag.renderLater = true;
    return;
  }
  const focusKey = document.activeElement?.dataset?.key;
  const lists = config().lists;
  const list = currentList();

  $('#page-title').textContent = label(list);
  $('#page-title').dataset.art = artOf(list);
  document.title = APP_NAME;
  document.documentElement.classList.toggle('first', !connection);

  const tabs = $('#list-tabs');
  tabs.hidden = lists.length < 2;
  tabs.replaceChildren(...lists.map((entry) => h('button', {
    type: 'button', 'data-key': 'list:' + entry.value, 'data-art': artOf(entry),
    'aria-pressed': String(entry.value === list.value), 'aria-label': tabText(entry),
    onclick: () => showList(entry.value)
  }, picture(entry), h('span', {}, shortLabel(entry)))));

  const items = itemsIn(list.value);
  renderCategoryFilter(items);
  renderScreens();
  renderStatus();

  $('#quick-title').placeholder = listText('quickAdd');
  $('#quick-title').setAttribute('aria-label', listText('quickAdd'));
  $('#known-titles').replaceChildren(...[...new Set((isTasks(list) ? items : shoppingItems()).map((item) => item.title))]
    .map((value) => h('option', { value })));
  $('.bottom').hidden = !connection;
  $('#open-rules').hidden = !pricesReady() && !hasRecipes();
  $('#open-recipes').hidden = !hasRecipes();
  $('#open-favorites').hidden = !canEditFavorites();
  renderOrderBar();
  renderAsk();
  renderNews();
  document.documentElement.style.setProperty('--bottom-height', $('.bottom').offsetHeight + 'px');

  if (focusKey) document.querySelector(`[data-key="${CSS.escape(focusKey)}"]`)?.focus({ preventScroll: true });
}

function tabText(list) {
  const count = itemsIn(list.value).filter((item) => item.status === 'needed').length;
  return count ? t('remainingLabel', { list: label(list), count }) : label(list);
}

/** Moves to a list. The screens slide unless motion is turned off. */
function showList(value, smooth = true) {
  if (value !== currentList().value) {
    view.category = '';
    savePrefs({ list: value });
  }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  slidingUntil = Date.now() + 1500;
  scrollToList(smooth && !calm);
}

let slidingUntil = 0; // While a page that was asked for moves into place.

function scrollToList(smooth) {
  const main = $('#items');
  const screen = main.querySelector('.current');
  if (!screen) return;
  const distance = screen.getBoundingClientRect().left - main.getBoundingClientRect().left;
  if (Math.abs(distance) > 1) main.scrollTo({ left: main.scrollLeft + distance, behavior: smooth ? 'smooth' : 'instant' });
  // By hand, and not with scrollIntoView(): that may move the whole page, with the line for adding.
  const tabs = $('#list-tabs');
  const tab = tabs.querySelector('[aria-pressed="true"]');
  if (tab) {
    const box = tabs.getBoundingClientRect(), own = tab.getBoundingClientRect();
    tabs.scrollTop += Math.min(own.top - box.top, 0) + Math.max(own.bottom - box.bottom, 0);
  }
}

/** After a swipe, the screen that stopped in view becomes the current list. */
function listAfterSwipe() {
  const main = $('#items');
  if (main.scrollWidth <= main.clientWidth + 1) return;
  const edge = main.getBoundingClientRect().left;
  const nearest = [...main.children].reduce((best, screen) => {
    const gap = Math.abs(screen.getBoundingClientRect().left - edge);
    return !best || gap < best.gap ? { gap, list: screen.dataset.list } : best;
  }, null);
  if (Date.now() < slidingUntil && !swiping) { // Stopped halfway, for example by an update of the list.
    scrollToList(false);
    return;
  }
  if (nearest?.list && nearest.list !== currentList().value) {
    showList(nearest.list, false);
    slidingUntil = 0;
  }
}

function toggleButton(key, text, pressed, onclick) {
  return h('button', { type: 'button', 'data-key': key, 'aria-pressed': String(pressed), onclick }, text);
}

function renderCategoryFilter(items) {
  const used = new Set(items.map(categoryOf));
  const entries = categoriesOf(currentList().value).filter((entry) => used.has(entry.value));
  if (!used.has(view.category)) view.category = '';
  const bar = $('#category-filter');
  const scroll = bar.scrollLeft;
  bar.hidden = entries.length < 2;
  bar.replaceChildren(...[{ value: '', text: t('allCategories') },
    ...entries.map((entry) => ({ value: entry.value, text: label(entry) }))
  ].map(({ value, text }) => toggleButton('category:' + value, text, view.category === value, () => {
    view.category = value;
    render();
  })));
  bar.scrollLeft = scroll;
}

/** Items whose category is not in Config are shown under "Other". */
function categoryOf(item) {
  const entries = categoriesOf(listOf(item));
  const has = (value) => entries.some((entry) => entry.value === value);
  return [item.category, 'other', DEFAULT_TASKS].find(has) || entries[0]?.value || 'other';
}

function renderScreens() {
  const main = $('#items');
  if (!server && !queue.length) {
    main.replaceChildren(h('div', { class: 'screen' }, ...(connection && sync.state === 'syncing'
      ? Array.from({ length: 6 }, () => h('div', { class: 'skeleton' })) : [])));
    return;
  }
  const lists = config().lists.length ? config().lists : [currentList()];
  const shownLists = [...main.children].map((screen) => screen.dataset.list).join();
  if (shownLists !== lists.map((list) => list.value).join()) {
    main.replaceChildren(...lists.map((list) => h('section', { class: 'screen', 'data-list': list.value })));
  }
  lists.forEach((list, index) => {
    const screen = main.children[index];
    screen.classList.toggle('current', list.value === currentList().value);
    screen.setAttribute('aria-label', label(list));
    screen.replaceChildren(...listContent(list, itemsIn(list.value)), h('div', { class: 'rest' }));
  });
}

/* A ticked item stays in its place, crossed off, while the app is in use. It moves to "Bought" at the next use. */

const NEXT_USE_MINUTES = 10; // This long in the background counts as the end of a use.
const crossedOff = new Set(); // Ids of items ticked on this phone during this use.
let hiddenAt = 0;

function tick(item) {
  const done = item.status === 'bought';
  if (!done) crossedOff.add(item.id);
  updateItem(item, { status: done ? 'needed' : 'bought' });
}

function noteUse() {
  if (document.visibilityState === 'hidden') {
    hiddenAt = Date.now();
  } else if (hiddenAt && Date.now() - hiddenAt >= NEXT_USE_MINUTES * 60000) {
    crossedOff.clear();
    render();
  }
}

/** The groups of one list, or a message when there is nothing to show. */
function listContent(list, all) {
  const isCurrent = list.value === currentList().value;
  const words = view.search.toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const shown = all.filter((item) => {
    if (isCurrent && view.category && categoryOf(item) !== view.category) return false;
    const text = [item.title, item.notes, item.assignedTo, item.quantity].join(' ').toLocaleLowerCase();
    return words.every((word) => text.includes(word));
  }).sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''));

  // An empty tasks page still shows its lists.
  if (!shown.length && (all.length || !isTasks(list))) {
    const filtered = all.length > 0;
    return [h('div', { class: 'empty' },
      h('strong', {}, t(filtered ? 'noMatchTitle' : 'emptyTitle')),
      t(filtered ? 'noMatchText' : 'emptyText'),
      filtered ? h('div', {}, h('button', { type: 'button', class: 'link-button', onclick: clearFilters }, t('clearFilters')))
        : h('img', { class: 'frog', src: 'art/frog.webp', alt: '' }))];
  }

  const open = shown.filter((item) => item.status !== 'bought' || crossedOff.has(item.id));
  const done = shown.filter((item) => !open.includes(item));
  if (isTasks(list)) return taskContent(list, open, done, isCurrent && (words.length > 0 || view.category));

  // In the order of the shop: vegetables together, dairy together.
  const places = categoriesOf(list.value).map((entry) => entry.value);
  open.sort((a, b) => places.indexOf(categoryOf(a)) - places.indexOf(categoryOf(b)));
  return [
    h('ul', {}, ...open.map(itemRow)),
    done.length > 0 && doneHead(list, done),
    done.length > 0 && h('ul', {}, ...done.map(itemRow))
  ].filter(Boolean);
}

function doneHead(list, items) {
  return h('div', { class: 'section-head' }, h('h2', {}, listText('bought', list)), h('button', {
    type: 'button', class: 'link-button', 'data-key': 'clear:' + list.value, onclick: () => deleteItems(items)
  }, t('clearBought')));
}

/**
 * One step up or down: half a kilo, 100 grams or millilitres, else one.
 * "2 packs" keeps its words. An amount in words, such as "a little", becomes 1.
 * The smallest amount stays as it is: only the box and Delete take an item off.
 */
function stepAmount(text, by) {
  const [, number, unit] = /^(\d+(?:[.,]\d+)?)(?![\d/.,–-])\s*(.*)$/.exec(text.trim() || '1') || [];
  if (!number) return '1';
  const name = unit.toLowerCase().replace(/["'\u05F3\u05F4.]/g, '').trim();
  const step = /^(kg|kilo|kilos|קג|קילו)$/.test(name) ? 0.5 : /^(g|gr|grams?|גרם|גר|ml|מל)$/.test(name) ? 100 : 1;
  const count = Math.round((Number(number.replace(',', '.')) + by * step) * 1000) / 1000;
  return count > 0 && count <= 9999 ? [count, unit].filter(Boolean).join(' ') : text;
}

function amountStepper(item) {
  const amount = item.quantity || '1';
  const button = (key, sign, by) => {
    const next = stepAmount(item.quantity, by);
    return h('button', {
      type: 'button', 'data-key': `${key}:${item.id}`, 'aria-label': `${t(key)}: ${item.title}`,
      'aria-disabled': String(next === item.quantity), onclick: () => updateItem(item, { quantity: next })
    }, sign);
  };
  return h('div', { class: 'stepper amount' }, button('less', '−', -1), h('bdi', {}, amount), button('more', '+', 1));
}

function itemRow(item) {
  const done = item.status === 'bought';
  const detail = [item.assignedTo, item.notes].filter(Boolean).join(' · ');
  return h('li', { class: done ? 'item done' : 'item' },
    h('button', {
      type: 'button', class: 'check', role: 'checkbox', 'data-key': 'check:' + item.id,
      'aria-checked': String(done), 'aria-label': `${listText('bought', listNamed(listOf(item)))}: ${item.title}`,
      onclick: () => tick(item)
    }),
    h('button', { type: 'button', class: 'item-body', 'data-key': 'item:' + item.id, onclick: () => openItem(item) },
      h('span', { class: 'item-line' },
        h('span', { class: 'item-title' }, h('bdi', {}, item.title)),
        done && item.quantity && h('span', { class: 'item-quantity' }, h('bdi', {}, item.quantity))),
      detail && h('span', { class: 'item-detail' }, h('bdi', {}, detail))),
    item.waiting && h('span', { class: 'waiting', role: 'img', 'aria-label': t('waitingToSync'), title: t('waitingToSync') }),
    !done && amountStepper(item));
}

/* ---------- Tasks ---------- */

// Lists of the tasks page that have a picture in art/, as part-<value>.webp: talk, remember, later.
const PART_PICTURES = ['talk', 'remember', 'later'];
const partPicture = (value) => PART_PICTURES.includes(value) &&
  h('img', { class: 'part-picture', src: `art/part-${value}.webp`, alt: '' });

/** The lists of the tasks page, each with its own fold. */
function taskContent(list, open, done, showAll) {
  const parts = categoriesOf(list.value).map((entry) => {
    const own = open.filter((item) => categoryOf(item) === entry.value);
    const isOpen = showAll || !prefs.folded.includes(entry.value);
    return h('div', { class: 'part', 'data-category': entry.value },
      foldButton(entry.value, label(entry), own.filter((item) => item.status !== 'bought').length, isOpen, () => savePrefs({
        folded: isOpen ? [...prefs.folded, entry.value] : prefs.folded.filter((value) => value !== entry.value)
      })),
      isOpen && h('ul', {}, ...own.map(taskRow)));
  });
  return [
    ...parts,
    done.length > 0 && doneHead(list, done),
    done.length > 0 && h('ul', {}, ...done.map(taskRow))
  ].filter(Boolean);
}

function foldButton(key, text, count, isOpen, onclick) {
  return h('button', { type: 'button', class: 'fold', 'data-key': 'fold:' + key, 'aria-expanded': String(isOpen), onclick },
    arrow(), partPicture(key), h('span', {}, text), !isOpen && h('small', {}, String(count)));
}

/** The place of a person in the Config tab decides their color. */
function personIndex(name) {
  const at = config().members.indexOf(name);
  return at < 0 ? undefined : String(at % 4);
}

const pointsOf = (item) => (item.notes || '').split('\n').map((line) => line.replace(/^[\s•*-]+/, '').trim()).filter(Boolean);
const openPoints = new Set(); // Tasks whose points are shown now.

function taskRow(item) {
  const done = item.status === 'bought';
  const points = pointsOf(item);
  const isOpen = points.length > 0 && openPoints.has(item.id);
  const reminder = item.remindAt && t('reminderSet', { when: reminderText(item.remindAt) });
  return h('li', {
    class: done ? 'item task done' : 'item task', 'data-id': item.id, 'data-person': personIndex(item.assignedTo),
    onpointerdown: done ? undefined : (event) => startDrag(event, item)
  },
    h('button', {
      type: 'button', class: 'check', role: 'checkbox', 'data-key': 'check:' + item.id,
      'aria-checked': String(done), 'aria-label': `${t('boughtTask')}: ${item.title}`,
      onclick: () => tick(item)
    }),
    h('button', {
      type: 'button', class: 'item-body', 'data-key': 'item:' + item.id, 'aria-expanded': points.length > 0 && String(isOpen),
      onclick: () => {
        if (!points.length) return openItem(item);
        if (!openPoints.delete(item.id)) openPoints.add(item.id);
        render();
      }
    },
      h('span', { class: 'item-title' }, h('bdi', {}, item.title)),
      reminder && h('span', { class: 'hidden-text' }, ', ' + reminder),
      item.assignedTo && h('span', { class: 'hidden-text' }, ', ' + item.assignedTo)),
    points.length > 0 && !isOpen && h('span', { class: 'point-count', role: 'img', 'aria-label': t('pointCount', { count: points.length }) }, `• ${points.length}`),
    reminder && bell(),
    item.waiting && h('span', { class: 'waiting', role: 'img', 'aria-label': t('waitingToSync'), title: t('waitingToSync') }),
    item.assignedTo && h('span', { class: 'initial', 'aria-hidden': 'true' }, item.assignedTo[0]),
    isOpen && h('div', { class: 'points' },
      h('ul', {}, ...points.map((point) => h('li', { dir: 'auto' }, point))),
      h('button', { type: 'button', class: 'link-button', 'data-key': 'edit:' + item.id, onclick: () => openItem(item) }, t('edit'))));
}

/* Dragging a task to another list: hold it for a moment, then move. The task's details can do the same. */

const HOLD_MS = 350;
let drag = null; // { item, row, screen, x, y, startY, timer, moving, target, renderLater }

function startDrag(event, item) {
  if (event.button || event.target.closest('.check, .points')) return;
  const row = event.currentTarget;
  drag = { item, row, screen: row.closest('.screen'), startX: event.clientX, startY: event.clientY, y: event.clientY };
  drag.startScroll = drag.screen.scrollTop;
  drag.timer = setTimeout(() => {
    drag.moving = true;
    row.classList.add('dragging');
    navigator.vibrate?.(15);
    placeDrag();
  }, HOLD_MS);
}

function placeDrag() {
  if (!drag?.moving) return;
  const { row, screen, y, startY, startScroll } = drag;
  const box = screen.getBoundingClientRect();
  if (y < box.top + 40) screen.scrollTop -= 6;
  if (y > box.bottom - 40) screen.scrollTop += 6;
  row.style.transform = `translateY(${y - startY + screen.scrollTop - startScroll}px)`;
  const parts = [...screen.querySelectorAll('.part')];
  const target = parts.filter((part) => y >= part.getBoundingClientRect().top).pop() || parts[0];
  if (target !== drag.target) {
    drag.target?.classList.remove('target');
    target.classList.toggle('target', target.dataset.category !== categoryOf(drag.item));
    drag.target = target;
  }
  requestAnimationFrame(placeDrag);
}

function endDrag(drop) {
  if (!drag) return;
  const { item, row, timer, moving, target, renderLater } = drag;
  clearTimeout(timer);
  drag = null;
  if (!moving) return;
  row.classList.remove('dragging');
  row.style.transform = '';
  target?.classList.remove('target');
  // The finger lifting is not a tap on the task.
  window.addEventListener('click', (event) => { event.stopPropagation(); event.preventDefault(); }, { capture: true, once: true, signal: AbortSignal.timeout(80) });
  if (drop && target && target.dataset.category !== categoryOf(item)) updateItem(item, { category: target.dataset.category });
  else if (renderLater) render();
}

window.addEventListener('pointermove', (event) => {
  if (!drag) return;
  drag.y = event.clientY;
  // Moving before the hold is over is a scroll or a swipe.
  if (!drag.moving && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 8) endDrag(false);
});
window.addEventListener('pointerup', () => endDrag(true));
window.addEventListener('pointercancel', () => endDrag(false));
document.addEventListener('touchmove', (event) => { if (drag?.moving) event.preventDefault(); }, { passive: false });
document.addEventListener('contextmenu', (event) => { if (drag) event.preventDefault(); });

/* What someone else added to the tasks page. "Seen" is kept in the sheet's script for each name, so the widget knows it too. */

let seen = store.get('seen', ''); // Said on this phone, and maybe not yet known to the script.

function newTasks() {
  if (!server?.seenUntil || !connection) return [];
  const since = seen > server.seenUntil ? seen : server.seenUntil;
  return currentItems().filter((item) => isTasks(listNamed(listOf(item))) && item.status === 'needed' && item.createdBy &&
    item.createdAt > since && !sameText(item.createdBy, connection.user))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function renderNews() {
  const fresh = newTasks();
  const box = $('#news');
  box.hidden = !fresh.length;
  if (!fresh.length) return;
  const names = [...new Set(fresh.map((item) => item.createdBy))];
  const heading = h('strong', {}, t('news', { who: names.join(', ') }));
  if (names.length === 1 && personIndex(names[0])) heading.dataset.person = personIndex(names[0]);
  const markSeen = () => {
    seen = fresh[0].createdAt;
    store.set('seen', seen);
    render();
    syncNow();
  };
  const tasks = config().lists.find(isTasks);
  box.replaceChildren(...[heading,
    ...fresh.slice(0, 5).map((item) => h('p', {}, h('bdi', {}, item.title))),
    fresh.length > 5 && h('p', {}, t('newsMore', { count: fresh.length - 5 })),
    h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'primary', 'data-key': 'news:seen', onclick: markSeen }, t('newsSeen')),
      !isTasks(currentList()) && h('button', {
        type: 'button', class: 'secondary', 'data-key': 'news:open',
        onclick: () => {
          markSeen();
          showList(tasks.value);
        }
      }, t('newsOpen')))].filter(Boolean));
}

/* Reminders: a link that opens Google Calendar with the event filled in. Nothing is sent before Save is tapped there. */

const TIME_ZONE = 'Asia/Jerusalem';

function calendarLink(title, remindAt) {
  const start = new Date(remindAt + ':00Z'); // Read as UTC only to add half an hour; the time zone is named in the link.
  const stamp = (date) => date.toISOString().replace(/[-:]|\.\d+Z$/g, '');
  const params = new URLSearchParams({
    action: 'TEMPLATE', text: title, dates: `${stamp(start)}/${stamp(new Date(start.getTime() + 30 * 60000))}`, ctz: TIME_ZONE
  });
  return 'https://calendar.google.com/calendar/render?' + params;
}

function reminderText(remindAt) {
  const date = new Date(remindAt);
  if (isNaN(date)) return '';
  const days = (date - Date.now()) / 86400000;
  const near = days > -1 && days < 6;
  return new Intl.DateTimeFormat(prefs.lang === 'he' ? 'he-IL' : 'en-GB', {
    ...(near ? { weekday: 'short' } : { day: 'numeric', month: 'numeric' }), hour: '2-digit', minute: '2-digit'
  }).format(date);
}

function readReminder() {
  const { date, time } = itemForm.elements;
  return date.value ? `${date.value}T${time.value || '09:00'}` : '';
}

/** Tapping the link saves the task and lets the browser open the calendar. */
function remind(event) {
  const input = itemForm.elements;
  const remindAt = readReminder();
  if (!input.title.value.trim() || !remindAt) {
    event.preventDefault();
    setMessage($('#item-message'), t(remindAt ? 'titleRequired' : 'dateNeeded'));
    $('#item-message').scrollIntoView({ block: 'nearest' });
    return;
  }
  $('#remind').href = calendarLink(input.hide.checked ? t('remindTitle') : input.title.value.trim(), remindAt);
  saveItem();
}

function toggleTools(open) {
  $('#tools').hidden = !open;
  $('#toggle-tools').setAttribute('aria-expanded', String(open));
  $('.top').classList.toggle('open', open);
  if (!open) clearFilters();
}

function clearFilters() {
  Object.assign(view, { search: '', category: '' });
  $('#search').value = '';
  render();
}

function renderStatus() {
  const node = $('#sync-status');
  const text = [t(sync.state), queue.length && sync.state !== 'syncing' && t(queue.length === 1 ? 'waitingOne' : 'waiting', { count: queue.length })]
    .filter(Boolean).join(' · ');
  node.hidden = !connection;
  node.dataset.state = sync.state;
  if (node.textContent !== text) node.textContent = text;

  const showBanner = Boolean(connection && sync.state === 'error' && sync.error);
  $('#banner').hidden = !showBanner;
  if (showBanner) {
    const needsSettings = ['AUTH', 'BAD_RESPONSE'].includes(sync.error.code);
    const message = errorText(sync.error);
    if ($('#banner-text').textContent !== message) $('#banner-text').textContent = message;
    $('#banner-action').textContent = t(needsSettings ? 'openSettings' : 'tryAgain');
    $('#banner-action').onclick = needsSettings ? () => openSettings() : syncNow;
  }
  if (!server && !queue.length) renderScreens();
  if (server) renderAsk();
  document.documentElement.style.setProperty('--bottom-height', $('.bottom').offsetHeight + 'px');
}

let toastTimer = 0;
let toastItem = ''; // The new item that the message is about.
function toast(message, actionText, action, sticky = false) {
  clearTimeout(toastTimer);
  toastItem = '';
  const box = $('#toast');
  const button = $('#toast-action');
  $('#toast-text').textContent = message;
  button.hidden = !action;
  button.textContent = actionText || '';
  button.onclick = () => {
    box.hidden = true;
    action();
  };
  box.hidden = false;
  if (!sticky) toastTimer = setTimeout(() => { box.hidden = true; }, action ? 8000 : 5000);
}

/* ---------- Edit sheet ---------- */

const itemDialog = $('#item-dialog');
const itemForm = $('#item-form');
let editing = null;

function openItem(item) {
  editing = item;
  itemForm.reset();
  itemForm.elements.title.removeAttribute('aria-invalid');
  const list = listNamed(listOf(item));
  $('#item-heading').textContent = listText('editItem', list);
  setMessage($('#item-message'), '');
  $('#item-meta').textContent = item.updatedBy
    ? t('updatedBy', { user: item.updatedBy, when: formatDate(item.updatedAt) }) : '';

  itemForm.elements.list.replaceChildren(...config().lists.map((entry) =>
    h('option', { value: entry.value }, label(entry))));
  itemForm.elements.list.value = list.value;
  fillCategories(list, categoryOf(item));
  const people = [...config().members, connection.user, ...currentItems().map((i) => i.assignedTo)];
  $('#known-people').replaceChildren(...[...new Set(people.filter(Boolean))]
    .map((value) => h('option', { value })));
  for (const key of ['title', 'quantity', 'assignedTo', 'notes']) itemForm.elements[key].value = item[key] || '';
  [itemForm.elements.date.value, itemForm.elements.time.value] = (item.remindAt || 'T').split('T');
  renderTaskFields();
  itemDialog.showModal();
}

function fillCategories(list, selected) {
  const select = itemForm.elements.category;
  select.replaceChildren(...categoriesOf(list.value).map((entry) =>
    h('option', { value: entry.value }, label(entry))));
  select.value = selected;
  if (!select.value) select.value = isTasks(list) ? DEFAULT_TASKS : 'other';
  $('#shopping-fields').hidden = isTasks(list);
  $('#person-field').hidden = isTasks(list) && config().members.length > 0;
  $('#task-fields').hidden = $('#task-reminder').hidden = !isTasks(list);
  $('#list-label').textContent = t(isTasks(list) ? 'page' : 'screen');
  $('#notes-label').textContent = t(isTasks(list) ? 'points' : 'notes');
  itemForm.elements.notes.rows = isTasks(list) ? 4 : 2;
}

/** Words to tap for who and which list. The form fields hold the answers. */
function renderTaskFields() {
  const input = itemForm.elements;
  const focusKey = document.activeElement?.dataset?.key;
  const choices = (box, name, entries) => {
    $(box).hidden = !entries.length;
    $(box).replaceChildren(...entries.map(([value, text]) => {
      const button = toggleButton(`${name}:${value}`, text, input[name].value === value, () => {
        input[name].value = value;
        renderTaskFields();
      });
      if (name === 'assignedTo' && value) button.dataset.person = personIndex(value);
      return button;
    }));
  };
  const { members } = config();
  const other = input.assignedTo.value && !members.includes(input.assignedTo.value) ? [input.assignedTo.value] : [];
  choices('#task-people', 'assignedTo', members.length ? [...[...members, ...other].map((name) => [name, name]), ['', t('nobody')]] : []);
  choices('#task-places', 'category', categoriesOf(input.list.value).map((entry) => [entry.value, label(entry)]));
  if (focusKey) itemForm.querySelector(`[data-key="${CSS.escape(focusKey)}"]`)?.focus();
}

function formatDate(iso) {
  const date = new Date(iso);
  return isNaN(date) ? '' : new Intl.DateTimeFormat(prefs.lang === 'he' ? 'he-IL' : 'en-GB',
    { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(date);
}

function setMessage(node, text, good = false) {
  node.textContent = text;
  node.classList.toggle('good', good);
}

function saveItem() {
  const input = itemForm.elements;
  const fields = {};
  for (const key of ['list', 'title', 'quantity', 'category', 'assignedTo', 'notes']) fields[key] = input[key].value.trim();
  if (!fields.title) {
    setMessage($('#item-message'), t('titleRequired'));
    input.title.setAttribute('aria-invalid', 'true');
    input.title.focus();
    return;
  }
  // An unknown category is shown as "Other"; leave it alone unless it was changed.
  if (!fields.list || fields.list === listOf(editing)) {
    delete fields.list;
    if (!fields.category || fields.category === categoryOf(editing)) delete fields.category;
  }
  if (isTasks(listNamed(input.list.value))) {
    fields.remindAt = readReminder();
    placeQuestions = placeQuestions.filter((id) => id !== editing.id);
  }
  if (fields.list && fields.list !== editing.list) keepDual(fields.title || editing.title, fields.list);
  updateItem(editing, fields);
  itemDialog.close();
}

/* ---------- Placing an order (owner only) ---------- */

const orderDialog = $('#order-dialog');
const ORDER_LIST = 'groceries'; // The only list that goes to online stores.
let order = null; // See newOrder().

/**
 * PRIVACY: the only door out of the app. Everything that goes into an order, a
 * price comparison or a store link must pass here. It stops if anything is not
 * from Groceries, and lets out only a name, a quantity and a grocery category.
 */
function forStore(entries) {
  return entries.map((entry) => {
    if (entry.list !== ORDER_LIST) throw new Error('Blocked: only groceries may leave the app.');
    return { name: entry.title, quantity: entry.quantity || '', category: entry.category };
  });
}

// Reads the list as it is written in the sheet, and not listOf(), which has a fallback.
const orderable = () => currentItems().filter((item) => item.list === ORDER_LIST && item.status === 'needed');

/**
 * The other list an item seems to belong to, or ''. It is left out of the order
 * at first. This covers every list with words in Config, including new ones.
 */
function belongsElsewhere(title) {
  // What the family asks about before every order is a grocery, also when a word list says otherwise.
  if (isMedicine(title) && isKept(title)) return ''; // Let in by the owner, one at a time.
  if (forOrder(config().staples).some((entry) => sameText(entry.labelHe, title) || sameText(entry.labelEn, title))) return '';
  if (isDual(title)) return ''; // It is only here when someone said so.
  const twin = currentItems().find((item) => item.list !== ORDER_LIST && item.list !== UNSORTED && sameText(item.title, title));
  if (twin) return listOf(twin);
  if (isMedical(title)) return 'pharma';
  const place = matchWords(title, [...config().words, ...MORE_WORDS])?.list;
  return place && place !== ORDER_LIST ? place : '';
}

const forOrder = (entries) => entries.filter((entry) => entry.list === ORDER_LIST);
const openOrderItems = () => orderable().filter((item) => savedOrder?.ids.includes(item.id));

function renderOrderBar() {
  const bar = $('#order-bar');
  bar.hidden = !isOwner() || currentList().value !== ORDER_LIST;
  renderSplit(!bar.hidden);
  if (bar.hidden) return;
  const button = $('#order');
  const ordered = openOrderItems();
  const count = orderable().length - ordered.length;
  const nudge = count >= (Number(config().settings.nudgeAt) || 15);
  const waiting = ordered.length > 0 && !nudge;
  bar.classList.toggle('nudge', nudge);
  $('#order-note').hidden = !waiting;
  $('#order-note').textContent = waiting ? t('orderOpen', { when: formatDate(savedOrder.when) }) : '';
  button.replaceChildren(h('img', { src: 'art/groceries.webp', alt: '' }), h('span', {},
    h('strong', {}, t(waiting ? 'orderBought' : 'order')),
    !waiting && h('small', {}, t(nudge ? 'orderNudge' : count === 1 ? 'orderCountOne' : 'orderCount', { count }))));
  button.onclick = waiting ? startArrival : () => {
    startOrder();
    if (canUsePriceApp() && prices.app) bringPhonePrices(); // Only a tap may open it.
    beginPrices(); // They come while the questions are answered.
  };
  bar.classList.toggle('open', ordered.length > 0);
  $('#order-cancel').hidden = !ordered.length;
}

/** Takes back an order. The items were never marked as bought, so nothing on the list changes. */
function cancelOrder() {
  const before = savedOrder;
  if (!before) return;
  setOrder(null, before.id, 'cancelled');
  if (orderDialog.open) orderDialog.close();
  toast(t('orderCancelled'), t('undo'), () => setOrder(before, before.id, 'requested'));
}

/** Keeps the open order on this phone, and the status of its row in Orders for the next sync. */
function setOrder(value, id, status) {
  savedOrder = value;
  store.set('order', savedOrder);
  if (id) { // An order saved before version 1.5 has no id here.
    orderMarks = { ...orderMarks, [id]: status };
    store.set('orderMarks', orderMarks);
  }
  render();
  syncNow();
}

async function sendOrderMarks(target) {
  for (const [id, status] of Object.entries(orderMarks)) {
    try {
      await callApi(target, 'markOrder', { id, status });
    } catch (error) {
      if (!(error instanceof ApiError) || ['NETWORK', 'TIMEOUT', 'BUSY'].includes(error.code)) throw error;
      // The script is older than this, or the row was removed by hand. The order is closed here either way.
    }
    if (connection !== target) return;
    if (orderMarks[id] === status) {
      const { [id]: sent, ...rest } = orderMarks;
      orderMarks = rest;
      store.set('orderMarks', orderMarks);
    }
  }
}

/** The order is here: whatever is marked as missing stays on the list. */
function startArrival() {
  order = { step: 'arrived', items: openOrderItems(), missing: new Set() };
  renderOrder();
  orderDialog.showModal();
}

function finishArrival() {
  const before = savedOrder;
  const items = openOrderItems().filter((item) => order.items.some((entry) => entry.id === item.id));
  const came = items.filter((item) => !order.missing.has(item.id));
  orderDialog.close();
  setOrder(null, before.id, 'arrived');
  if (came.length) {
    enqueue(came.map((item) => ({
      action: 'update', id: item.id, patch: { status: 'bought' }, prev: { status: item.status },
      baseUpdatedAt: item.updatedAt, title: item.title
    })));
  }
  toast(t('arrivedResult', { bought: came.length, missing: items.length - came.length }), t('undo'), () => {
    backToList(came.map((item) => item.id));
    setOrder(before, before.id, 'requested');
  });
}

/** Eggs are bought by the carton. "12" written for one carton becomes 1, so nobody orders twelve. */
function countCartons() {
  for (const item of orderable()) {
    const eggs = Number(/^\d+$/.exec(item.quantity.trim())?.[0]);
    if (eggs >= 6 && ['ביצים', 'ביצי', 'eggs'].some((word) => mentions(item.title, word))) {
      updateItem(item, { quantity: String(Math.ceil(eggs / 12)) });
    }
  }
}

/** byHand: what the owner took out or put in. picks: products for this order, see productsFor(). open: the parts of the first page that are open. */
const newOrder = () => ({
  step: 'add', id: newId(), restock: new Map(), answers: {}, produce: newProduce(), cooking: newCooking(),
  entries: [], out: new Set(), byHand: new Map(), picks: new Map(), open: new Set()
});

function startOrder() {
  countCartons();
  order = newOrder();
  renderOrder();
  orderDialog.showModal();
}

/** Questions added in Config, besides the one that has its own screen. */
const plainQuestions = () => forOrder(config().questions).filter((entry) => entry !== produceQuestion());

function staplesToAsk() {
  const onList = orderable();
  return forOrder(config().staples).filter((entry) => !onList.some((item) =>
    mentions(item.title, entry.labelHe) || mentions(item.title, entry.labelEn)));
}

function choiceRow(text, options, value, choose, note = '', look = '') {
  return h('div', { class: 'choice ' + look }, h('span', {}, h('bdi', {}, text), note && h('small', {}, note)),
    h('div', { class: 'words', role: 'group', 'aria-label': text },
      ...options.map(([key, name]) => toggleButton(`${text}:${key}`, name, value === key, () => {
        choose(key);
        renderOrder();
      }))));
}

/** The first page: is anything missing? Each part opens with a tap, and all of them can be skipped. */
function drawAdding() {
  const { restock, produce, cooking, open, answers } = order;
  const part = (name, pictures, title, text, draw) => {
    const isOpen = open.has(name);
    return h('section', { class: 'add-card' },
      h('button', {
        type: 'button', class: 'add-head', 'data-key': 'part:' + name, 'aria-expanded': String(isOpen),
        onclick: () => {
          if (!open.delete(name)) open.add(name);
          renderOrder();
        }
      }, h('span', { class: 'add-pictures' }, ...pictures.map(pictureOf)), h('strong', {}, title, h('small', {}, text))),
      isOpen && h('div', { class: 'add-body' }, ...draw()));
  };
  const added = (count, text) => (count ? t(count === 1 ? 'addedOne' : 'added', { count }) : text);
  const question = produceQuestion();
  const count = orderable().length;
  return [
    h('p', { class: 'hint' }, t(count === 1 ? 'addTextOne' : 'addText', { count })),
    ...plainQuestions().map((entry) => choiceRow(
      label(entry), [['yes', t('yes')], ['no', t('no')]],
      answers[entry.value] ? 'yes' : 'no', (key) => { answers[entry.value] = key === 'yes'; })),
    part('staples', ['toilet-paper', 'white-wine'], t('favoritesStaples'), added(restock.size, t('restockTitle')), drawRestock),
    question && part('produce', ['tomato', 'cucumber'], t('produceTitle'), added(produce.picked.size, label(question)), drawProduce),
    hasRecipes() && part('recipes', ['challah', 'orange-soup'], t('recipesTitleOrder'), added(cooking.picked.size, t('recipesShort')), () => [
      ...drawRecipes(), quiet('recipes:open', t('recipesEdit'), openRecipes)
    ])
  ].filter(Boolean);
}

function drawRestock() {
  const staples = staplesToAsk();
  return [
    h('p', { class: 'hint' }, t(staples.length ? 'restockText' : 'nothingToAsk')),
    staples.length > 0 && h('div', { class: 'tiles stock' }, ...staples.map((entry) => {
      const { value } = entry;
      const amount = order.restock.get(value);
      return pickTile({
        key: 'stock:' + value, title: label(entry), picture: favoritePicture(entry, 'staples'), on: Boolean(amount), amount,
        choose: () => {
          if (!order.restock.delete(value)) order.restock.set(value, inLanguage(entry.amount) || '1');
          renderOrder();
        },
        step: (by) => {
          const next = stepAmount(amount, by);
          if (by < 0 && next === amount) order.restock.delete(value); // Less than the smallest amount is none.
          else order.restock.set(value, next);
          renderOrder();
        }
      });
    })),
    editFavorites('staples')
  ].filter(Boolean);
}

const editFavorites = (group) => canEditFavorites() && quiet('favorites:' + group, t('favoritesEdit'), () => openFavorites(group));

function renderOrder() {
  const focusKey = document.activeElement?.dataset?.key;
  const body = $('#order-body');
  const headings = { add: 'addTitle', final: 'chooseTitle', saved: 'orderSavedTitle', arrived: 'arrivedTitle' };
  $('#order-heading').textContent = t(headings[order.step]);
  $('#order-next').textContent = t(order.step === 'arrived' ? 'arrivedSave' : 'next');
  $('#order-next').hidden = order.step === 'saved';
  orderDialog.classList.toggle('page', order.step === 'add');
  $('#order-save').hidden = order.step !== 'final';
  $('#order-copy').hidden = order.step !== 'saved';
  $('#order-undo').hidden = order.step !== 'saved';
  $('#order-close').textContent = t(order.step === 'saved' ? 'close' : 'cancel');
  setMessage($('#order-message'), '');

  if (order.step === 'arrived') {
    body.replaceChildren(h('p', { class: 'hint' }, t('arrivedText')), ...order.items.map((item) => choiceRow(
      item.title, [['yes', t('arrived')], ['no', t('missing')]],
      order.missing.has(item.id) ? 'no' : 'yes',
      (key) => (key === 'no' ? order.missing.add(item.id) : order.missing.delete(item.id)))));
  } else if (order.step === 'add') {
    fill(body, drawAdding());
  } else if (order.step === 'final') {
    const waiting = itemsIn(UNSORTED).filter((item) => item.status === 'needed').length;
    body.replaceChildren(
      h('p', { class: 'hint' }, [t('finalText'), t('chooseText'), waiting && t(waiting === 1 ? 'finalOtherOne' : 'finalOther', { count: waiting })].filter(Boolean).join(' ')),
      ...order.entries.map((entry) => choiceRow(
        [entry.title, entry.quantity].filter(Boolean).join(', '), [['in', t('included')], ['out', t('excluded')]],
        order.out.has(entry.key) ? 'out' : 'in',
        (key) => {
          order.byHand.set(entry.key, key === 'in');
          if (key === 'out') order.out.add(entry.key);
          else order.out.delete(entry.key);
        },
        entry.elsewhere && order.out.has(entry.key) ? t('looksElsewhere', { list: label(listNamed(entry.elsewhere)) }) : '')),
      order.entries.length ? '' : h('p', {}, t('orderEmpty')),
      quiet('prices:connect', t('pricesConnect'), () => {
        openSettings();
        settingsForm.elements.priceUrl.focus();
      }));
  } else {
    body.replaceChildren(h('p', {}, t('orderSaved')), h('pre', { class: 'summary' }, order.summary));
  }
  if (focusKey) document.querySelector(`[data-key="${CSS.escape(focusKey)}"]`)?.focus();
}

/** What the last step shows. Left out at first: answers such as "separate vegetable order", and items that seem to belong to another list. */
function prepareFinalList() {
  const leaveOut = new Set(plainQuestions()
    .filter((q) => order.answers[q.value]).map((q) => q.category).filter(Boolean));
  const places = categoriesOf(ORDER_LIST).map((entry) => entry.value);
  const extra = forOrder(config().staples).filter((entry) => order.restock.has(entry.value))
    .map((entry) => ({ key: 'staple:' + entry.value, staple: entry.value, title: label(entry), quantity: order.restock.get(entry.value), category: entry.category, list: ORDER_LIST }));
  order.entries = [
    ...orderable().map((item) => ({
      key: item.id, id: item.id, title: item.title, quantity: item.quantity, category: categoryOf(item),
      list: item.list, elsewhere: belongsElsewhere(item.title)
    })), ...extra
  ].sort((a, b) => Number(Boolean(b.elsewhere)) - Number(Boolean(a.elsewhere)) || places.indexOf(a.category) - places.indexOf(b.category));
  order.out = new Set(order.entries.filter((entry) => entry.elsewhere || (leaveOut.has(entry.category) && !order.cooking.added.has(entry.id)) || producesStaysOut(entry)).map((entry) => entry.key));
  order.byHand.forEach((on, key) => (on ? order.out.delete(key) : order.out.add(key))); // What was chosen by hand always wins.
}

const chosenEntries = () => order.entries.filter((entry) => !order.out.has(entry.key));

/** The text that is saved to the Orders tab and can be copied. It holds the chosen groceries and nothing else. */
function orderText(products) {
  const line = (product) => '- ' + [product.name, product.quantity].filter(Boolean).join(', ');
  const parts = categoriesOf(ORDER_LIST).map((entry) => {
    const lines = products.filter((product) => product.category === entry.value).map(line);
    return lines.length ? [label(entry), ...lines].join('\n') : '';
  }).filter(Boolean);
  return [`${APP_NAME} · ${label(listNamed(ORDER_LIST))} · ${formatDate(serverNow())}`, ...parts].join('\n\n');
}

/** Someone may have moved, renamed or bought an item while the list was on the screen. */
function orderIsCurrent() {
  const now = new Map(orderable().map((item) => [item.id, item]));
  return chosenEntries().every((entry) => {
    const item = now.get(entry.id);
    return !entry.id || (item && item.title === entry.title && item.quantity === entry.quantity);
  });
}

async function nextOrderStep() {
  if (order.step === 'arrived') return finishArrival();
  if (order.step === 'final') {
    if (!checkFinalList()) return;
    if (!chosenEntries().length) return setMessage($('#order-message'), t('orderEmpty'));
    return startShopping();
  }
  addProduce();
  addIngredients();
  prepareFinalList();
  if (!order.entries.length) return setMessage($('#order-message'), t('orderEmpty'));
  if (pricesReady()) return startShopping();
  order.step = 'final';
  renderOrder();
  $('#order-heading').focus();
}

/** Someone may have changed an item while the list was on the screen. Then the list is made again. */
function checkFinalList() {
  if (orderIsCurrent()) return true;
  const { out, entries } = order;
  prepareFinalList();
  // What was chosen by hand stays as it was, in both directions.
  entries.forEach(({ key }) => (out.has(key) ? order.out.add(key) : order.out.delete(key)));
  renderOrder();
  setMessage($('#order-message'), t('orderChanged'));
  return false;
}

async function saveOrder() {
  if (!checkFinalList()) return;
  const current = order;
  const button = $('#order-save');
  button.disabled = true;
  const problem = await recordOrder();
  button.disabled = false;
  if (problem) return setMessage($('#order-message'), problem);
  current.step = 'saved';
  if (order === current && orderDialog.open) renderOrder();
}

/** Writes the chosen items in Orders. Returns what went wrong, or ''. */
async function recordOrder() {
  if (queue.length) { // The sheet checks every item, so it must know them all first.
    syncNow();
    return t('orderWait');
  }
  const chosen = chosenEntries();
  if (!chosen.length) return t('orderEmpty');
  const current = order;
  current.summary = orderText(forStore(chosen));
  try {
    // The same id is used on a retry, so an order is never saved twice.
    // The sheet checks each item again and writes the text itself.
    const reply = await callApi(connection, 'placeOrder', {
      id: current.id, list: ORDER_LIST, lang: prefs.lang, summary: current.summary,
      items: chosen.map((entry) => ({
        [entry.id ? 'id' : 'staple']: entry.id || entry.staple, name: entry.title, quantity: entry.quantity
      }))
    });
    current.summary = reply.summary || current.summary;
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (!['CHANGED', 'NOT_GROCERIES'].includes(error.code)) return errorText(error);
    syncNow();
    return t('orderChanged');
  }
  const added = chosen.filter((entry) => !entry.id).map((entry) => createItem({
    list: ORDER_LIST, title: entry.title, quantity: entry.quantity, category: entry.category, assignedTo: '', notes: ''
  }));
  savedOrder = {
    id: current.id, when: serverNow(), ids: chosen.map((entry) => entry.id).filter(Boolean).concat(added)
  };
  store.set('order', savedOrder);
  render();
  return '';
}

async function copyOrder() {
  try {
    await navigator.clipboard.writeText(order.summary);
    setMessage($('#order-message'), t('copied'), true);
  } catch {
    setMessage($('#order-message'), t('copyFailed'));
  }
}

/* ---------- Settings and first launch ---------- */

const settingsDialog = $('#settings-dialog');
const settingsForm = $('#settings-form');
const isStandalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIos = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let installPrompt = null;
let usedInvite = ''; // The link that filled the form, if any.

function openSettings(invite) {
  const input = settingsForm.elements;
  const first = !connection;
  $('#settings-heading').textContent = t(first ? 'welcome' : 'settings');
  $('#save-settings').textContent = t(first ? 'connect' : 'save');
  $('#close-settings').hidden = first;
  $('#settings-extra').hidden = first;
  $('#made-by-badge').hidden = first;
  $('#welcome-badge').hidden = !first;
  $('#price-fields').hidden = !isOwner();
  $('#photo-state').textContent = pricesReady() ? t(photosOff ? 'photoOff' : 'photoState', photoCount) : '';
  renderPriceApp();
  $('#ios-hint').hidden = !(isIos && !isStandalone);
  $('#install').hidden = !installPrompt;
  $('#disconnect').textContent = t('disconnect');
  delete $('#disconnect').dataset.armed;
  delete $('#save-settings').dataset.armed;
  setMessage($('#settings-message'), '');
  input.lang.value = prefs.lang;
  if (!settingsDialog.open) {
    input.user.value = connection?.user || '';
    input.priceUrl.value = prices?.url || '';
    input.priceToken.value = prices?.token || '';
    input.url.value = connection?.url || '';
    input.token.value = connection?.token || '';
    settingsDialog.showModal();
  }
  if (invite) fillFromInvite(invite);
  if (invite && connection && invite.url !== connection.url) setMessage($('#settings-message'), t('otherList'));
  const invited = Boolean(usedInvite);
  $('#settings-intro').hidden = !first && !invited;
  $('#settings-intro').textContent = t(invited ? 'welcomeInvite' : 'welcomeText');
  $('#connection-fields').hidden = invited;
  placeBadge();
}

/** The logo stands in the free space above the first form. On a small screen, or while typing, it is left out. */
function placeBadge() {
  const badge = $('#welcome-badge');
  if (badge.hidden || !settingsDialog.open) return;
  const top = 70; // Under the spiral.
  const size = Math.min(264, settingsDialog.getBoundingClientRect().top - top - 24);
  badge.style.cssText = size < 110 ? 'display: none' : `width: ${size}px; top: ${top}px`;
}

function renderPriceApp() {
  $('#price-app').hidden = !canUsePriceApp();
  if ($('#price-app').hidden) return;
  $('#price-app-text').textContent = t(prices.app ? 'priceAppOn' : 'priceAppText');
  $('#price-app-button').textContent = t(prices.app ? 'priceAppOff' : 'priceAppConnect');
}

/** With an invite there is nothing to type except a name. */
function fillFromInvite(invite) {
  usedInvite = invite.code;
  settingsForm.elements.url.value = invite.url;
  settingsForm.elements.token.value = invite.token;
}

/** Accepts the Web App URL. Returns an error text, or '' when it is fine. */
function urlProblem(url) {
  if (/^https:\/\/script\.google\.com\/.+\/dev$/.test(url)) return t('devUrl');
  return /^https:\/\/script\.google\.com\/(a\/)?macros\/[\w./-]+\/exec$/.test(url) ? '' : t('badUrl');
}

async function saveSettings() {
  const input = settingsForm.elements;
  const next = {
    url: input.url.value.trim(),
    token: input.token.value.trim(),
    user: input.user.value.trim()
  };
  const message = $('#settings-message');
  if (!next.url || !next.token || !next.user) return setMessage(message, t('fillAll'));
  const problem = urlProblem(next.url);
  if (problem) return setMessage(message, problem);

  // PRIVACY: the price script gets its own passcode and never the one of the list.
  const priceUrl = input.priceUrl.value.trim(), priceToken = input.priceToken.value.trim();
  if (isOwner()) {
    if (Boolean(priceUrl) !== Boolean(priceToken)) return setMessage(message, t('pricesBoth'));
    if (priceUrl && urlProblem(priceUrl)) return setMessage(message, urlProblem(priceUrl));
    if (priceUrl && (priceUrl === next.url || priceToken === next.token)) return setMessage(message, t('pricesSame'));
    const same = prices?.url === priceUrl && prices.token === priceToken;
    prices = priceUrl ? { url: priceUrl, token: priceToken, app: same && prices.app === true } : null;
    store.set('prices', prices);
    render();
  }

  // Only the name changed: nothing to check with Google.
  if (connection && next.url === connection.url && next.token === connection.token) {
    if (!sameText(connection.user, next.user)) { // What was seen belongs to a name.
      seen = '';
      store.set('seen', seen);
    }
    connection = next;
    store.set('connection', connection);
    settingsDialog.close();
    syncNow();
    return;
  }

  // PRIVACY: a link to another script must never take over quietly, or receive what waits to be sent here.
  const button = $('#save-settings');
  const switching = Boolean(connection && next.url !== connection.url);
  if (switching && button.dataset.armed !== next.url) {
    button.dataset.armed = next.url;
    button.textContent = t('otherListGo');
    return setMessage(message, [t('otherList'), queue.length && t('otherListLost', { count: queue.length })].filter(Boolean).join(' '));
  }
  setMessage(message, '');
  button.disabled = true;
  button.textContent = t('connecting');
  try {
    const data = await callApi(next, 'list');
    if (switching) {
      clearTimeout(retryTimer);
      store.clear();
      queue = [];
      prices = null;
      savedOrder = null;
      orderMarks = {};
      asked = null;
      seen = '';
    }
    connection = next;
    server = fromReply(data);
    store.set('connection', connection);
    store.set('server', server);
    const codes = [usedInvite, readInvite(location.hash)?.code].filter(Boolean);
    prefs.invites = [...new Set([...prefs.invites, ...codes])].slice(-10);
    store.set('prefs', prefs);
    if (fromLink) history.replaceState(null, '', location.pathname + location.search);
    settingsDialog.close();
    setSync('synced');
    render();
    syncNow();
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    setMessage(message, errorText(error));
  } finally {
    button.disabled = false;
    delete button.dataset.armed;
    button.textContent = t(connection ? 'save' : 'connect');
  }
}

const INVITE_MARK = '#join=';

/** The part after # is never sent to the web host. */
function inviteLink() {
  const bytes = new TextEncoder().encode(JSON.stringify([connection.url, server?.familyToken || connection.token]));
  const code = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return location.origin + location.pathname + INVITE_MARK + code;
}

function readInvite(text) {
  const at = text.indexOf(INVITE_MARK);
  if (at < 0) return null;
  try {
    const code = text.slice(at + INVITE_MARK.length).trim();
    const bytes = Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (char) => char.charCodeAt(0));
    const [url, token] = JSON.parse(new TextDecoder().decode(bytes));
    return typeof url === 'string' && typeof token === 'string' ? { url, token, code } : null;
  } catch {
    return null;
  }
}

/** Opening an invite only fills the form. Nothing connects until it is confirmed. */
function takeInviteFromAddress() {
  const invite = readInvite(location.hash);
  if (!invite) return false;
  if (isIos && !isStandalone) {
    // Keep the link in the address, so an icon added now opens with it. Without
    // the manifest, iPhones use the current address and not start_url.
    document.querySelector('link[rel="manifest"]')?.remove();
  } else {
    history.replaceState(null, '', location.pathname + location.search);
  }
  if (connection) {
    const known = prefs.invites.includes(invite.code) ||
      (connection.url === invite.url && (connection.token === invite.token || isOwner()));
    if (known) {
      // PRIVACY: a widget's link needs the invite once. After that the passcode does not stay in the address.
      if (fromLink) history.replaceState(null, '', location.pathname + location.search);
      return false;
    }
  }
  openSettings(invite);
  return true;
}

async function shareInvite() {
  const url = inviteLink();
  if (navigator.share) {
    try {
      await navigator.share({ title: APP_NAME, text: t('inviteText'), url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    setMessage($('#settings-message'), t('inviteCopied'), true);
  } catch {
    setMessage($('#settings-message'), t('inviteFailed'));
  }
}

function disconnect() {
  const button = $('#disconnect');
  if (!button.dataset.armed) {
    button.dataset.armed = 'yes';
    button.textContent = queue.length ? t('disconnectPending', { count: queue.length }) : t('disconnectConfirm');
    return;
  }
  clearTimeout(retryTimer);
  store.clear();
  connection = null;
  server = null;
  queue = [];
  prices = null;
  savedOrder = null;
  orderMarks = {};
  asked = null;
  seen = '';
  usedInvite = '';
  prefs.invites = [];
  store.set('prefs', prefs);
  settingsForm.reset();
  settingsDialog.close();
  render();
  openSettings();
}

/* ---------- Events ---------- */

$('#quick-add').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = $('#quick-title');
  const title = input.value.trim();
  input.focus();
  if (!title) return;
  input.value = '';
  addFromText(title);
});
// Suggestions open only after two letters, so they don't cover the list at once.
$('#quick-title').addEventListener('input', (event) => {
  event.target.toggleAttribute('list', false);
  if (event.target.value.trim().length > 1) event.target.setAttribute('list', 'known-titles');
});
// Answering or adding keeps the keyboard open, so the next item can be typed at once.
document.addEventListener('mousedown', (event) => {
  if (event.target.closest('#ask, .quick-add button, [data-key^="typed-add:"]')) event.preventDefault();
});
// Enter in a field of its own means "done": it closes the keyboard.
document.addEventListener('keydown', (event) => {
  const { target } = event;
  if (event.key === 'Enter' && !event.isComposing && !event.defaultPrevented && target.matches('input') && isTextField(target) && !target.form) target.blur();
});
$('#toggle-tools').addEventListener('click', () => toggleTools($('#tools').hidden));
$('#refresh').addEventListener('click', syncNow);
$('#open-settings').addEventListener('click', () => openSettings());
$('#price-app-button').addEventListener('click', () => {
  if (prices.app) setPriceApp(false);
  else if (!connectPrices()) setMessage($('#settings-message'), t('priceAppFailed'));
  renderPriceApp();
});
settingsDialog.addEventListener('close', () => { // Opened from the last step of an order.
  if (orderDialog.open) renderOrder();
});
$('#search').addEventListener('input', (event) => {
  view.search = event.target.value;
  render();
});

itemForm.addEventListener('submit', (event) => {
  event.preventDefault();
  saveItem();
});
itemForm.elements.list.addEventListener('change', (event) => {
  fillCategories(listNamed(event.target.value), 'other');
  renderTaskFields();
});
$('#remind').addEventListener('click', remind);
$('#delete-item').addEventListener('click', () => {
  const item = editing;
  itemDialog.close();
  deleteItems([item]);
});
$('#order-form').addEventListener('submit', (event) => {
  event.preventDefault();
  nextOrderStep();
});
$('#order-save').addEventListener('click', saveOrder);
$('#order-copy').addEventListener('click', copyOrder);
$('#order-undo').addEventListener('click', cancelOrder);
$('#order-cancel').addEventListener('click', cancelOrder);

settingsForm.addEventListener('submit', (event) => {
  event.preventDefault();
  saveSettings();
});
settingsForm.elements.lang.addEventListener('change', (event) => {
  savePrefs({ lang: event.target.value });
  openSettings();
});
settingsForm.elements.url.addEventListener('input', (event) => {
  const invite = readInvite(event.target.value);
  if (invite) openSettings(invite);
});
settingsDialog.addEventListener('cancel', (event) => {
  if (!connection) event.preventDefault(); // The app needs a connection first.
});
settingsDialog.addEventListener('close', () => {
  usedInvite = '';
  if (!connection) openSettings();
});
$('#invite').addEventListener('click', shareInvite);
$('#disconnect').addEventListener('click', disconnect);
$('#install').addEventListener('click', async () => {
  await installPrompt?.prompt();
  installPrompt = null;
  $('#install').hidden = true;
});

document.querySelectorAll('[data-close]').forEach((button) =>
  button.addEventListener('click', () => button.closest('dialog').close()));

document.addEventListener('visibilitychange', () => {
  noteUse();
  if (document.visibilityState === 'visible') syncNow();
});
window.addEventListener('online', syncNow);
window.addEventListener('offline', () => setSync('offline'));
window.addEventListener('hashchange', takeInviteFromAddress);
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  $('#install').hidden = false;
});
window.addEventListener('storage', (event) => {
  // Another tab changed something.
  if (!event.key?.startsWith(STORE)) return;
  queue = store.get('queue', []);
  server = store.get('server', null);
  connection = store.get('connection', null);
  savedOrder = store.get('order', null);
  orderMarks = store.get('orderMarks', {});
  asked = store.get('asked', null);
  dualLists = store.get('dual', {});
  seen = store.get('seen', '');
  render();
  if (!connection) openSettings();
});

// iPhones slide the keyboard over the page. Keep the add box above it.
let swipeTimer = 0;
let swiping = false; // A finger moved the pages, and not a tab.
$('#items').addEventListener('touchstart', () => { swiping = true; }, { passive: true });
$('#list-tabs').addEventListener('pointerdown', () => { swiping = false; });
$('#items').addEventListener('scroll', () => {
  clearTimeout(swipeTimer);
  swipeTimer = setTimeout(listAfterSwipe, 150);
}, { passive: true });
window.addEventListener('resize', () => scrollToList(false));

const isTextField = (node) => Boolean(node?.matches('textarea, input:not([type="checkbox"], [type="date"], [type="time"])'));
let fullSize = { width: 0, height: 0 }; // The page without a keyboard.

/**
 * The page is as tall as what is really seen, so its last line is never under the phone's own bars.
 * Android makes the whole page shorter for the keyboard (interactive-widget in index.html). An iPhone covers the page.
 */
function fitScreen() {
  if (!window.visualViewport) return;
  const { innerWidth: width, innerHeight: height } = window;
  if (width !== fullSize.width || height > fullSize.height) fullSize = { width, height };
  const shorter = fullSize.height - height > 120 && isTextField(document.activeElement) && matchMedia('(pointer: coarse)').matches;
  document.documentElement.style.setProperty('--full', fullSize.height + 'px');
  document.documentElement.style.setProperty('--page', Math.round(visualViewport.height * visualViewport.scale) + 'px');
  const covered = window.innerHeight - visualViewport.height * visualViewport.scale;
  document.documentElement.style.setProperty('--keyboard', (covered > 120 ? Math.round(covered) : 0) + 'px');
  document.documentElement.classList.toggle('typing', covered > 120 || shorter);
  if ((covered > 120 || shorter) && document.activeElement.closest('dialog')) document.activeElement.scrollIntoView({ block: 'nearest' });
  window.scrollTo(0, 0);
}
window.visualViewport?.addEventListener('resize', fitScreen);
window.visualViewport?.addEventListener('resize', placeBadge);
window.addEventListener('pageshow', fitScreen);
document.addEventListener('visibilitychange', fitScreen);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  askPhoneTimes();
  bringSplit();
});
fitScreen();
document.documentElement.classList.toggle('android-app', isStandalone && /Android/.test(navigator.userAgent));
setInterval(() => {
  if (document.visibilityState === 'visible' && navigator.onLine && sync.state === 'synced') syncNow();
}, POLL_SECONDS * 1000);

/* ---------- Service worker and updates ---------- */

async function startServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true;
    location.reload();
  });

  const offerUpdate = (worker) => toast(t('updateReady'), t('update'), () => worker.postMessage('SKIP_WAITING'), true);
  const registration = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
  if (registration.waiting && navigator.serviceWorker.controller) offerUpdate(registration.waiting);
  registration.addEventListener('updatefound', () => {
    const worker = registration.installing;
    worker?.addEventListener('statechange', () => {
      if (worker.state === 'installed' && navigator.serviceWorker.controller) offerUpdate(worker);
    });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') registration.update().catch(() => {});
  });
}

/* ---------- Start ---------- */

let fromLink = false; // Opened by the widget and not by the family link.

/** ?list=home opens a screen. ?add or ?add=eggs puts the cursor in the add box. */
function readAddress() {
  const params = new URLSearchParams(location.search);
  if (!params.has('list') && !params.has('add')) return;
  fromLink = true;
  if (params.get('list')) prefs.list = params.get('list');
  if (params.has('add')) {
    $('#quick-title').value = params.get('add').slice(0, 120);
    if (connection) setTimeout(() => $('#quick-title').focus());
  }
  history.replaceState(null, '', location.pathname + location.hash);
}

// Another site must not show the app inside its own page and trick someone into tapping.
if (window.top !== window.self) document.documentElement.hidden = true;

readAddress();
applyPrefs();
render();
scrollToList(false);
if (!takeInviteFromAddress() && !connection) openSettings();
else {
  resumeTrip();
  askPhoneTimes();
  bringSplit();
}
syncNow();
if (connection) navigator.storage?.persist?.(); // Asks the browser to keep the list on this phone.
startServiceWorker().catch((error) => console.warn('Service worker not available:', error));
