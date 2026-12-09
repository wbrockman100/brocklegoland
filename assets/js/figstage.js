// The picture box on a figure's own page: the figure standing in front of its theme's scene (pictures.js says which
// scene and which spot of it). The build cuts each figure out of its photo and says where in the photo the figure is
// (build/cutouts.py: image.cut = { mask, box: [x, y, w, h], size: [w, h] }); the photo is shown through that mask and
// scaled so that every figure stands on the same ground line at about the same size. A figure whose photo could not be
// cut out, or that has no photo, is shown as a framed card in front of the scene instead.
//
// The scene is printed like a poster, in one colour: the theme's own. The figure (or its photo card) is then the only
// thing in the box in full colour, so the eye goes to it and the scene stays in the background (Will, 2026-12-07: the
// scenes in full colour were too busy behind the figures).
//
// Every figure card in a list shows the same box, small (figCardStage; Will, 2026-12-08). A list is long, so a card
// uses light files, the card copy of the scene and the small photo, and fetches them, and the mask, only when the card
// comes near the screen.
import { html, img, NEUTRAL_ACCENT } from './ui.js?v=1796818393';
import { figScene } from './pictures.js?v=1796818393';

// The scene is cropped to a square, so it is drawn about 2.3 times as wide as the box. Phones take the small file.
// Both pictures are decoded in step with the page (`sync`), so the figure never shows on an empty box first.
const SCENE_SIZES = '(min-width: 900px) 1073px, (min-width: 600px) 180vw, 60vw';
const whole = (list, n) => Array.isArray(list) && list.length === n && list.every(v => Number.isFinite(v));
const usable = cut => !!cut && typeof cut.mask === 'string' && cut.mask && whole(cut.box, 4) && whole(cut.size, 2)
  && cut.box[2] > 0 && cut.box[3] > 0 && cut.size[0] > 0 && cut.size[1] > 0;
const percent = n => `${Math.round(n * 1000) / 1000}%`;

// A colour as hue (0 to 360), strength and lightness (0 to 1), from red, green and blue (0 to 1); and back, to 0-255.
const toHsl = ([r, g, b]) => {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
  if (!d) return [0, 0, l];
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, d / (1 - Math.abs(2 * l - 1)), l];
};
const fromHsl = (h, s, l) => [0, 8, 4].map(n => {
  const k = (n + h / 30) % 12;
  return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
});

// A print has two inks of the one colour: a deep one where the scene is dark and a pale one where it is light.
// Both are the colour itself, darker and lighter. A yellow that is only darkened turns olive, so yellows deepen towards
// amber instead. The deep ink is never above the pale one in red, green or blue, or the print could not be laid as
// two layers (see figStage). Anything that is not a colour like "#0057d9" prints in the neutral colour.
// Returns { dark: [r, g, b], light: [r, g, b] }, each 0 to 255.
export function printInks(colour) {
  const hex = typeof colour === 'string' && /^#[0-9a-f]{6}$/i.test(colour) ? colour : NEUTRAL_ACCENT;
  const [h, s, l] = toHsl([1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255));
  const yellow = h > 38 && h < 66;
  const light = fromHsl(h, s, Math.min(0.9, l + 0.17));
  const dark = fromHsl((h - (yellow ? 16 : 0) + 360) % 360, s, Math.max(0, l - (yellow ? 0.06 : 0.11)));
  return { dark: dark.map((v, i) => Math.min(v, light[i])), light };
}

// The box for a figure, at page size or (`card`) at card size. `colour` is the theme's colour (ui.js themeDot); without
// one the scene is printed in the neutral colour.
function stage(f, colour, card) {
  const { picture, x } = figScene(f);
  const im = (f && f.image) || {};
  // The print is laid by the stylesheet as two layers over the scene, which it first turns grey (app.css, .fig-stage):
  // "lift" raises the scene's black, and the pale ink is then laid over everything. Black comes out as lift x pale,
  // which must be the deep ink, so lift is the deep ink divided by the pale one.
  const { dark, light } = printInks(colour);
  const rgb = c => `rgb(${c.join(', ')})`;
  const inks = `--print-lift:${rgb(dark.map((v, i) => (light[i] ? Math.round(255 * v / light[i]) : 0)))};--print-pale:${rgb(light)}`;
  const cut = !!im.full && usable(im.cut);
  const box = `${card ? '' : 'img-well '}fig-stage${card ? ' mini' : ''}`;
  const scene = card
    ? html`<img class="fig-scene" src="assets/img/${picture.file}.card.jpg" alt="" loading="lazy" decoding="async" style="object-position:${x}% 50%">`
    : html`<img class="fig-scene" src="assets/img/${picture.file}.small.jpg" srcset="assets/img/${picture.file}.small.jpg 1100w, assets/img/${picture.file}.jpg 2200w" sizes="${SCENE_SIZES}" alt="" decoding="sync" style="object-position:${x}% 50%">`;
  const photo = img({ item: f, kind: 'fig', cls: cut ? 'fig-cut' : '', size: card ? 'thumb' : 'full', alt: (f && f.name) || '', lazy: !!card, decoding: 'sync' });
  if (!cut) return html`<div class="${box} framed" style="${inks}">${scene}<div class="fig-card">${photo}</div></div>`;
  const [bx, by, bw, bh] = im.cut.box, [iw, ih] = im.cut.size;
  const place = `left:${percent(-bx / bw * 100)};top:${percent(-by / bh * 100)};width:${percent(iw / bw * 100)};height:${percent(ih / bh * 100)}`;
  const stand = `--ar:${(bw / bh).toFixed(4)};--px:${bh}`;
  // On a card the mask is not written into the page, where it would be fetched at once: a picture element of its own
  // asks for it when the card comes near the screen, and it is set as the mask when it has arrived (see below).
  if (card) return html`<div class="${box} cut" style="${inks}">${scene}
    <div class="fig-stand" style="${stand}">
      <div class="fig-crop" style="${place}">${photo}<img class="fig-mask" src="${im.cut.mask}" alt="" loading="lazy" decoding="async"></div>
    </div></div>`;
  const mask = `url("${encodeURI(im.cut.mask)}")`;
  return html`<div class="${box} cut" style="${inks}">${scene}
    <div class="fig-stand" style="${stand}">
      <div class="fig-crop" data-mask="${im.cut.mask}" style="${place};-webkit-mask-image:${mask};mask-image:${mask}">${photo}</div>
    </div></div>`;
}

// The picture box on a figure's own page.
export const figStage = (f, colour) => stage(f, colour, false);

// The same box at card size, for the figure cards in lists (views/figs.js, views/bigfigs.js). It goes inside the
// card's picture square, before the badges.
export const figCardStage = (f, colour) => stage(f, colour, true);

// Turn a cut-out box into the card kind: the photo, unmasked, in a white frame.
function toCard(stage) {
  const stand = stage && stage.querySelector('.fig-stand');
  const photo = stand && stand.querySelector('img:not(.fig-mask)');
  if (!photo) return;
  photo.classList.remove('fig-cut');
  const card = document.createElement('div');
  card.className = 'fig-card';
  card.appendChild(photo);
  stand.replaceWith(card);
  stage.classList.remove('cut');
  stage.classList.add('framed');
}

// If the photo fails to load, ui.js moves on to its fall-back picture, and that one must not be shown through this
// figure's mask. If a card's mask cannot be fetched, there is nothing to show the photo through.
document.addEventListener('error', e => {
  const el = e.target;
  if (el instanceof HTMLImageElement && (el.classList.contains('fig-cut') || el.classList.contains('fig-mask'))) toCard(el.closest('.fig-stage'));
}, true);

// On a card the figure is hidden until its photo and its mask have both arrived (app.css: .fig-stand without .on), so
// it is never seen unmasked. When the mask arrives it is set as the mask, and the element that fetched it has done its
// work. Whichever of the two arrives last shows the figure.
document.addEventListener('load', e => {
  const el = e.target;
  if (!(el instanceof HTMLImageElement)) return;
  const isMask = el.classList.contains('fig-mask');
  if (!isMask && !el.classList.contains('fig-cut')) return;
  const crop = el.closest('.fig-stage.mini .fig-crop');
  if (!crop || !crop.isConnected) return;
  if (isMask) {
    const mask = `url("${el.src.replace(/["\\]/g, c => (c === '"' ? '%22' : '%5C'))}")`;
    crop.style.webkitMaskImage = mask;
    crop.style.maskImage = mask;
    crop.classList.add('masked');
    el.remove();
  }
  const photo = crop.querySelector('img.fig-cut');
  if (crop.classList.contains('masked') && photo && photo.complete && photo.naturalWidth) crop.parentElement.classList.add('on');
}, true);

// A mask that has not loaded hides the figure altogether, so make sure each one does load; if it cannot, show the
// card. Resolves when every page-size box under `root` has been settled (the boxes on cards look after themselves).
export function watchFigStages(root) {
  return Promise.all([...root.querySelectorAll('.fig-stage.cut:not(.mini) .fig-crop')].map(crop => new Promise(done => {
    const probe = new Image();
    probe.onload = () => done();
    probe.onerror = () => { toCard(crop.closest('.fig-stage')); done(); };
    probe.src = crop.dataset.mask;
  })));
}
