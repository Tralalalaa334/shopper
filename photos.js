/*
 * Photos of products (owner only). They come from Open Food Facts, through the
 * price script, as text that holds the picture. Only codes of groceries leave,
 * and never the code of a medicine. A photo that was taken here stays on this
 * phone. Without a photo the drawing is shown, as before.
 */

const PHOTO_BOX = 'shopper-photos'; // The service worker leaves this one alone when it cleans up.
const PHOTO_DAYS = 7;        // After this a product without a photo is asked about again.
const PHOTO_GROUP = 8;       // Codes in one request, so the first photos are here soon.
const PHOTO_TRIES = 4;       // The photo site is often busy.
const PHOTO_PAUSE = 15000;   // Before the next try. Each pause is longer.
const PHOTO_SIZE = 240;      // Of a photo that was taken here, in pixels.
const photos = new Map();    // Code: { own, shared }, as text for an image. What is here was looked up already.
let photosOff = false;       // The price script is older than the photos. Until the app is opened again.
let photoRun = 0;            // Changes when all photos are removed, so that what was still on its way is dropped.
const photoCount = { came: 0, none: 0, busy: 0 }; // Since the app was opened, for the line in the settings.

const photoOf = (code) => photos.get(code)?.own || photos.get(code)?.shared || '';
/** The photo of a product, or else the drawing of the item. */
const lookOf = (title, code) => (photoOf(code) ? h('img', { class: 'photo', src: photoOf(code), alt: '' }) : productPicture(title));

const photoKey = (kind, code) => new URL(`${kind}/${code}`, 'https://photos.invalid/').href;

async function readPhoto(box, kind, code) {
  const saved = await box.match(photoKey(kind, code));
  return saved ? saved.json() : null;
}
const keepPhoto = (box, kind, code, text) => box.put(photoKey(kind, code), new Response(JSON.stringify({ text, at: Date.now(), sure: true })));

/**
 * Looks for photos of these products: [{ barcode, name }]. draw is called when there is something new.
 * It never waits and never complains: photos are only an extra.
 */
async function bringPhotos(wanted, draw) {
  if (!pricesReady()) return;
  // PRIVACY: a medicine that was let into an order still gets no photo from outside.
  const codes = [...new Set(wanted.filter((one) => one.barcode && one.name && !isMedicine(one.name)).map((one) => String(one.barcode)))].filter((code) => !photos.has(code));
  if (!codes.length) return;
  codes.forEach((code) => photos.set(code, {}));
  const ask = [];
  try {
    const box = await caches.open(PHOTO_BOX);
    await Promise.all(codes.map(async (code) => {
      const [own, shared] = await Promise.all([readPhoto(box, 'own', code), readPhoto(box, 'shared', code)]);
      photos.set(code, { own: own?.text || '', shared: shared?.text || '' });
      const isNone = shared?.sure && Date.now() - shared.at < PHOTO_DAYS * 86400000;
      if (!own && !shared?.text && !isNone && /^\d{8,14}$/.test(code)) ask.push(code);
    }));
  } catch {
    return; // No place to keep them, for example in a private window.
  }
  if (codes.some(photoOf)) draw();
  for (let i = 0; i < ask.length; i += PHOTO_GROUP) askForPhotos(ask.slice(i, i + PHOTO_GROUP), draw);
}

/** Asks, and asks again later for what the photo site did not answer. */
async function askForPhotos(codes, draw) {
  const run = photoRun;
  let open = codes;
  for (let i = 1; open.length && i <= PHOTO_TRIES && !photosOff; i += 1) {
    let reply = null;
    try {
      reply = await askPhotos(prices.url, prices.token, open);
    } catch (error) {
      if (['REFUSED', 'AUTH'].includes(error.code)) photosOff = true;
    }
    if (run !== photoRun || photosOff) return;
    if (reply) {
      const done = open.filter((code) => !reply.later.includes(code));
      open = open.filter((code) => reply.later.includes(code));
      done.forEach((code) => photos.set(code, { ...photos.get(code), shared: reply.photos[code] || '' }));
      photoCount.came += done.filter((code) => reply.photos[code]).length;
      photoCount.none += done.filter((code) => !reply.photos[code]).length;
      if (done.some(photoOf)) draw();
      try {
        const box = await caches.open(PHOTO_BOX);
        await Promise.all(done.map((code) => keepPhoto(box, 'shared', code, reply.photos[code] || '')));
      } catch { /* The phone is full. The photos stay until the app is closed. */ }
    }
    if (open.length && i < PHOTO_TRIES) await new Promise((next) => setTimeout(next, PHOTO_PAUSE * i));
  }
  if (run !== photoRun || photosOff) return;
  photoCount.busy += open.length;
  open.forEach((code) => { if (!photoOf(code)) photos.delete(code); }); // Asked again when they are needed again.
}

/** A photo from the camera, small and square. It is kept on this phone and never sent. */
async function takePhoto(code, file) {
  const picture = await createImageBitmap(file);
  const side = Math.min(picture.width, picture.height);
  const canvas = Object.assign(document.createElement('canvas'), { width: PHOTO_SIZE, height: PHOTO_SIZE });
  canvas.getContext('2d').drawImage(picture, (picture.width - side) / 2, (picture.height - side) / 2, side, side, 0, 0, PHOTO_SIZE, PHOTO_SIZE);
  const text = canvas.toDataURL('image/jpeg', .8);
  await keepPhoto(await caches.open(PHOTO_BOX), 'own', code, text);
  photos.set(code, { ...photos.get(code), own: text });
  navigator.storage?.persist?.(); // Asks the browser not to clean it up when the phone is full.
}

async function forgetPhoto(code) {
  await (await caches.open(PHOTO_BOX)).delete(photoKey('own', code));
  photos.set(code, { ...photos.get(code), own: '' });
}

/** With the list, when it is removed from this phone. */
function forgetPhotos() {
  photoRun += 1;
  photos.clear();
  window.caches?.delete(PHOTO_BOX);
}
