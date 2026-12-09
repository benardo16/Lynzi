// Generates favicons, app icons and the social share image into public/.
//
//   npm run assets
//
// Renders with a local Chrome through puppeteer-core. Set CHROME_PATH if
// Chrome is not at the default macOS location.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// Keep in sync with app/components/logo.tsx and app/app.css.
const LEAF_VIEWBOX = "195 175 660 660";
const LEAF_PATHS = [
  "M716 202C766 312 800 470 720 578C648 678 456 700 338 632C288 568 284 448 368 368C450 290 560 284 640 252C672 240 696 222 716 202Z",
  "M270 802C266 720 290 656 336 604C396 534 470 494 520 470C546 456 566 442 578 422",
];
const C = {
  bg: "#0b3a2c",
  deep: "#062219",
  leaf: "#45b386",
  paper: "#f2f5f2",
  soft: "#c3d5cc",
  copper: "#e5804d",
  bandA: "#0f4a38",
  bandB: "#175c45",
};

const leaf = (stroke = C.leaf, width = 46) =>
  `<g fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${LEAF_PATHS.map(
    (d) => `<path d="${d}"/>`,
  ).join("")}</g>`;

/** Square icon: leaf centred on a malachite tile. `pad` is the share of the tile left around the leaf. */
function iconSvg({ size, pad = 0.2, radius = 0.22, width = 46 }) {
  const [vx, vy, vw] = LEAF_VIEWBOX.split(" ").map(Number);
  const inner = size * (1 - pad * 2);
  const scale = inner / vw;
  const off = size * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
<rect width="${size}" height="${size}" rx="${size * radius}" fill="${C.bg}"/>
<g transform="translate(${off} ${off}) scale(${scale}) translate(${-vx} ${-vy})">${leaf(C.leaf, width)}</g>
</svg>`;
}

// Malachite banding, same generator as app/components/malachite.tsx.
function rings(n = 22) {
  return Array.from({ length: n }, (_, i) => {
    const base = 26 + i * 21;
    const phase = i * 0.47;
    let d = "";
    for (let s = 0; s <= 96; s++) {
      const t = (s / 96) * Math.PI * 2;
      const w =
        1 +
        0.07 * Math.sin(3 * t + phase) +
        0.035 * Math.sin(5 * t - phase * 1.7) +
        0.02 * Math.sin(9 * t + i);
      d += `${s ? "L" : "M"}${(Math.cos(t) * base * w * 1.08).toFixed(1)} ${(Math.sin(t) * base * w * 0.92).toFixed(1)}`;
    }
    const width = i % 3 === 0 ? 9 : i % 3 === 1 ? 2.5 : 5;
    return `<path d="${d}Z" fill="none" stroke="${i % 2 ? C.bandB : C.bandA}" stroke-width="${width}"/>`;
  }).join("");
}

const ogHtml = `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Gloock&family=Figtree:wght@400..700&display=block" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:${C.bg};color:${C.paper};font-family:Figtree,sans-serif;position:relative;overflow:hidden}
.stone{position:absolute;width:1100px;height:1100px;right:-380px;top:-235px}
.wrap{position:absolute;inset:0;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:12px;font-family:Gloock,serif;font-size:38px}
.brand svg{width:44px;height:44px}
h1{font-family:Gloock,serif;font-weight:400;font-size:88px;line-height:1.02;letter-spacing:-.015em;max-width:12ch}
.foot{display:flex;gap:12px;align-items:center;font-weight:600;font-size:22px;color:${C.soft}}
.tile{display:inline-grid;place-items:center;width:58px;height:58px;border:2px solid rgba(242,245,242,.55);border-radius:6px;color:${C.paper};font-family:Gloock,serif;font-size:26px}
.tile.cu{background:${C.copper};border-color:${C.copper};color:#0d1f18}
.foot span.t{margin-left:14px}
</style></head><body>
<svg class="stone" viewBox="-500 -500 1000 1000">${rings()}</svg>
<div class="wrap">
  <div class="brand"><svg viewBox="${LEAF_VIEWBOX}">${leaf()}</svg>Lynzi</div>
  <h1>Copper and 3T, traded on verified ground.</h1>
  <div class="foot"><span class="tile cu">Cu</span><span class="tile">Sn</span><span class="tile">Ta</span><span class="tile">W</span><span class="t">Sourced in Africa, sold worldwide</span></div>
</div></body></html>`;

/** Packs PNG buffers into a .ico (PNG-compressed entries, supported everywhere current). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const dir = [];
  for (const { size, buf } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += buf.length;
    dir.push(e);
  }
  return Buffer.concat([header, ...dir, ...images.map((i) => i.buf)]);
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
});
const page = await browser.newPage();

async function png(svgOrHtml, w, h, { transparent = true, html = false } = {}) {
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  const content = html
    ? svgOrHtml
    : `<!doctype html><html><body style="margin:0;background:transparent">${svgOrHtml}</body></html>`;
  await page.setContent(content, { waitUntil: html ? "networkidle0" : "load" });
  if (html) await page.evaluate(() => document.fonts.ready);
  return Buffer.from(
    await page.screenshot({
      omitBackground: transparent,
      clip: { x: 0, y: 0, width: w, height: h },
    }),
  );
}

const out = (name, data) =>
  fs
    .writeFile(path.join(pub, name), data)
    .then(() => console.log("wrote", name));

// Scalable favicon: thicker stroke so it reads at 16px.
await out("favicon.svg", iconSvg({ size: 64, pad: 0.16, width: 64 }) + "\n");

// .ico with 16/32/48: the thickest stroke for the smallest sizes.
await out(
  "favicon.ico",
  ico([
    {
      size: 16,
      buf: await png(
        iconSvg({ size: 16, pad: 0.12, radius: 0.2, width: 78 }),
        16,
        16,
      ),
    },
    {
      size: 32,
      buf: await png(
        iconSvg({ size: 32, pad: 0.14, radius: 0.2, width: 66 }),
        32,
        32,
      ),
    },
    {
      size: 48,
      buf: await png(iconSvg({ size: 48, pad: 0.16, width: 58 }), 48, 48),
    },
  ]),
);

// iOS crops its own corners, so the touch icon is a full-bleed square.
await out(
  "apple-touch-icon.png",
  await png(iconSvg({ size: 180, pad: 0.2, radius: 0 }), 180, 180, {
    transparent: false,
  }),
);
await out(
  "icon-192.png",
  await png(iconSvg({ size: 192, pad: 0.2 }), 192, 192),
);
await out(
  "icon-512.png",
  await png(iconSvg({ size: 512, pad: 0.2 }), 512, 512),
);
// Maskable: full bleed, leaf inside the central 60% safe zone.
await out(
  "icon-maskable-512.png",
  await png(iconSvg({ size: 512, pad: 0.27, radius: 0 }), 512, 512, {
    transparent: false,
  }),
);

await out(
  "og-image.png",
  await png(ogHtml, 1200, 630, { transparent: false, html: true }),
);

await browser.close();
