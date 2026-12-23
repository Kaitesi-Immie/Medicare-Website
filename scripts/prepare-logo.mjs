/**
 * Turns the hospital's logo (a JPEG on white) into the transparent files the site uses.
 * To change the logo: replace brand/logo-source.jpg, then run `npm run logo`.
 * Expects the stacked lockup: symbol on top, lettering below, in the three brand colours.
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const INDIGO = [45, 50, 146], SKY = [109, 208, 247], YELLOW = [254, 241, 0];
const INKS = [INDIGO, SKY, YELLOW];
const OUT = "public/brand/";

const { data, info } = await sharp("brand/logo-source.jpg").rotate().toColourspace("srgb").removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const blank = () => Buffer.alloc(w * h * 4);
const colour = blank(), white = blank(), ghost = blank(), ghostWhite = blank();
const put = (buf, i, rgb, a) => buf.set([...rgb, Math.round(a * 255)], i * 4);

for (let i = 0; i < w * h; i++) {
  const p = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
  let best;
  for (const ink of INKS) {
    const d = ink.map((v) => 255 - v), q = p.map((v) => 255 - v);
    const dot = d.reduce((s, v, k) => s + v * q[k], 0), len = d.reduce((s, v) => s + v * v, 0);
    const a = Math.min(1, Math.max(0, dot / len));
    const err = d.reduce((s, v, k) => s + (q[k] - a * v) ** 2, 0);
    if (!best || err < best.err) best = { ink, a, err };
  }
  // Two inks touching: keep the original pixel, fully opaque, so no hairline shows.
  const mixed = best.err > 2500;
  const a = mixed ? 1 : best.a < 0.04 ? 0 : best.a > 0.96 ? 1 : best.a;
  const rgb = mixed ? p : best.ink;
  put(colour, i, rgb, a);
  put(white, i, !mixed && best.ink === INDIGO ? [255, 255, 255] : rgb, a);
  // Ghost: one flat colour, with the yellow cross knocked out.
  const g = mixed ? Math.min(1, p[2] / SKY[2]) : best.ink === YELLOW ? 0 : a;
  put(ghost, i, INDIGO, g);
  put(ghostWhite, i, [255, 255, 255], g);
}

const inked = (y) => { for (let x = 0; x < w; x++) if (colour[(y * w + x) * 4 + 3] > 40) return true; return false; };
const rows = Array.from({ length: h }, (_, y) => inked(y));
const top = rows.indexOf(true), bottom = rows.lastIndexOf(true);

// The symbol and lettering are separated by the largest vertical gap.
let gap = { size: 0, at: 0 };
for (let y = top, run = 0; y <= bottom; y++) {
  run = rows[y] ? 0 : run + 1;
  if (run > gap.size) gap = { size: run, at: y };
}

function box(y0, y1) {
  let l = w, r = 0, t = h, b = 0;
  for (let y = y0; y <= y1; y++) for (let x = 0; x < w; x++) if (colour[(y * w + x) * 4 + 3] > 40) {
    l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y);
  }
  return { left: l, top: t, width: r - l + 1, height: b - t + 1 };
}
const mark = box(top, gap.at), wordmark = box(gap.at, bottom), lockup = box(top, bottom);
const cut = (buf, area) => sharp(buf, { raw: { width: w, height: h, channels: 4 } }).extract(area).png();

await mkdir(OUT, { recursive: true });
for (const [name, area] of Object.entries({ mark, wordmark, lockup })) {
  await cut(colour, area).toFile(`${OUT}logo-${name}.png`);
  await cut(white, area).toFile(`${OUT}logo-${name}-white.png`);
}
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
for (const [name, buf] of [["ghost", ghost], ["ghost-white", ghostWhite]]) {
  const cropped = await cut(buf, mark).toBuffer();
  await sharp(cropped).resize(512, 512, { fit: "contain", background: clear }).png().toFile(`${OUT}logo-${name}.png`);
}
const symbol = await cut(colour, mark).toBuffer();
for (const [file, size] of [["src/app/icon.png", 512], ["src/app/apple-icon.png", 180]]) {
  const inner = Math.round(size * 0.84);
  const art = await sharp(symbol).resize(inner, inner, { fit: "contain", background: clear }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 3, background: "#fff" } }).composite([{ input: art }]).png().toFile(file);
}
console.log("Logo files written to public/brand/");
