#!/usr/bin/env node
/**
 * design-sense v3.0 - Zero-dependency WCAG 2.2 + APCA-W3 (0.0.98G-4g) + sRGB gamut verifier
 * Supports: #rgb, #rrggbb, rgb(r, g, b), oklch(L C H) [0..1 or %, leading decimal, deg, or 'none' hue]
 *
 * Usage:
 *   node scripts/contrast.mjs [--mode body|ui|display] "<fg>" "<bg>" [<fg2> <bg2> ...]
 *
 * Modes:
 *   --mode body    (default) WCAG >= 4.5:1 AND APCA |Lc| >= 75 (body prose)
 *   --mode ui      WCAG >= 4.5:1 AND APCA |Lc| >= 60 (buttons, accents, muted UI labels)
 *   --mode display WCAG >= 3.0:1 AND APCA |Lc| >= 45 (large headlines >= 42px)
 */

function clamp01(x) {
  return Math.min(1, Math.max(0, x));
}

function srgbToLin(c) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function linToSrgb(c) {
  return c <= 0.0031308 ? 12.92 * c : 1.055 * (c ** (1 / 2.4)) - 0.055;
}

function toHex(r, g, b) {
  const f = (v) => Math.round(clamp01(v) * 255).toString(16).padStart(2, "0");
  return `#${f(r)}${f(g)}${f(b)}`;
}

function parseColor(input) {
  const s = input.trim().toLowerCase();

  const hexMatch = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (hexMatch) {
    let h = hexMatch[1];
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const r = parseInt(h.slice(0, 2), 16) / 255;
    const g = parseInt(h.slice(2, 4), 16) / 255;
    const b = parseInt(h.slice(4, 6), 16) / 255;
    return { srgb: [r, g, b], lin: [srgbToLin(r), srgbToLin(g), srgbToLin(b)], inSrgb: true, hex: `#${h}` };
  }

  const rgbMatch = s.match(/^rgba?\(\s*([0-9]*\.?[0-9]+)[,\s]+([0-9]*\.?[0-9]+)[,\s]+([0-9]*\.?[0-9]+)/);
  if (rgbMatch) {
    const r = clamp01(parseFloat(rgbMatch[1]) / 255);
    const g = clamp01(parseFloat(rgbMatch[2]) / 255);
    const b = clamp01(parseFloat(rgbMatch[3]) / 255);
    return { srgb: [r, g, b], lin: [srgbToLin(r), srgbToLin(g), srgbToLin(b)], inSrgb: true, hex: toHex(r, g, b) };
  }

  const okMatch = s.match(/^oklch\(\s*([0-9]*\.?[0-9]+%?)\s+([0-9]*\.?[0-9]+)\s+(?:([0-9]*\.?[0-9]+)(?:deg)?|none)/);
  if (okMatch) {
    const L = okMatch[1].endsWith("%") ? parseFloat(okMatch[1]) / 100 : parseFloat(okMatch[1]);
    const C = parseFloat(okMatch[2]);
    const H = ((okMatch[3] ? parseFloat(okMatch[3]) : 0) * Math.PI) / 180;
    const a = C * Math.cos(H);
    const b = C * Math.sin(H);

    const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

    const l = l_ ** 3;
    const m = m_ ** 3;
    const sv = s_ ** 3;

    const rLin = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * sv;
    const gLin = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * sv;
    const bLin = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * sv;

    const inSrgb =
      rLin >= -0.0005 && rLin <= 1.0005 &&
      gLin >= -0.0005 && gLin <= 1.0005 &&
      bLin >= -0.0005 && bLin <= 1.0005;

    const cR = clamp01(rLin), cG = clamp01(gLin), cB = clamp01(bLin);
    const sr = linToSrgb(cR), sg = linToSrgb(cG), sb = linToSrgb(cB);
    return { srgb: [sr, sg, sb], lin: [cR, cG, cB], inSrgb, hex: toHex(sr, sg, sb) };
  }

  throw new Error(`Unsupported color format: "${input}". Use #hex, rgb(), or oklch(L C H).`);
}

function wcagContrast(lin1, lin2) {
  const Y1 = 0.2126 * lin1[0] + 0.7152 * lin1[1] + 0.0722 * lin1[2];
  const Y2 = 0.2126 * lin2[0] + 0.7152 * lin2[1] + 0.0722 * lin2[2];
  return (Math.max(Y1, Y2) + 0.05) / (Math.min(Y1, Y2) + 0.05);
}

// Official Myndex APCA-W3 0.0.98G-4g constants
function apcaContrast(txtSrgb, bgSrgb) {
  const mainTRC = 2.4;
  const [sRco, sGco, sBco] = [0.2126729, 0.7151522, 0.0721750];
  const [blkThrs, blkClmp, deltaYmin, loClip] = [0.022, 1.414, 0.0005, 0.1];

  let Ytxt = sRco * (txtSrgb[0] ** mainTRC) + sGco * (txtSrgb[1] ** mainTRC) + sBco * (txtSrgb[2] ** mainTRC);
  let Ybg  = sRco * (bgSrgb[0]  ** mainTRC) + sGco * (bgSrgb[1]  ** mainTRC) + sBco * (bgSrgb[2]  ** mainTRC);

  if (Ytxt < blkThrs) Ytxt += (blkThrs - Ytxt) ** blkClmp;
  if (Ybg  < blkThrs) Ybg  += (blkThrs - Ybg)  ** blkClmp;
  if (Math.abs(Ybg - Ytxt) < deltaYmin) return 0;

  if (Ybg > Ytxt) {
    const sapc = (Ybg ** 0.56 - Ytxt ** 0.57) * 1.14;
    return sapc < loClip ? 0 : (sapc - 0.027) * 100;
  }
  const sapc = (Ybg ** 0.65 - Ytxt ** 0.62) * 1.14;
  return sapc > -loClip ? 0 : (sapc + 0.027) * 100;
}

const rawArgs = process.argv.slice(2);
let mode = "body";
const colorArgs = [];
for (let i = 0; i < rawArgs.length; i++) {
  if (rawArgs[i] === "--mode" && rawArgs[i + 1]) {
    mode = rawArgs[++i].toLowerCase();
  } else {
    colorArgs.push(rawArgs[i]);
  }
}

const thresholds = {
  body:    { wcag: 4.5, apca: 75 },
  ui:      { wcag: 4.5, apca: 60 },
  display: { wcag: 3.0, apca: 45 },
};

if (!thresholds[mode] || colorArgs.length < 2 || colorArgs.length % 2 !== 0) {
  console.error('Usage: node contrast.mjs [--mode body|ui|display] "<fg>" "<bg>" [<fg2> <bg2> ...]');
  process.exit(2);
}

const { wcag: minWcag, apca: minApca } = thresholds[mode];
let hasFailure = false;

for (let i = 0; i < colorArgs.length; i += 2) {
  const fgRaw = colorArgs[i];
  const bgRaw = colorArgs[i + 1];
  const fg = parseColor(fgRaw);
  const bg = parseColor(bgRaw);
  const cr = wcagContrast(fg.lin, bg.lin);
  const lc = apcaContrast(fg.srgb, bg.srgb);
  const absLc = Math.abs(lc);

  const wcagTier = cr >= 7.0 ? "AAA" : cr >= 4.5 ? "AA" : cr >= 3.0 ? "AA-Large" : "FAIL";
  const apcaTier =
    absLc >= 90 ? "Body-Preferred" :
    absLc >= 75 ? "Body-Min" :
    absLc >= 60 ? "Fluent/UI" :
    absLc >= 45 ? "Display-Large" :
    absLc >= 30 ? "Spot-Only" : "FAIL";

  const pass = cr >= minWcag && absLc >= minApca;
  if (!pass) hasFailure = true;

  const gamutWarn = (!fg.inSrgb || !bg.inSrgb)
    ? " [WARN: out-of-sRGB - wrap P3 value in @media (color-gamut: p3)]"
    : "";

  console.log(
    `[${pass ? "PASS" : "FAIL"} | ${mode}] ${fgRaw} (${fg.hex}) on ${bgRaw} (${bg.hex})\n` +
    `  WCAG 2.2: ${cr.toFixed(2)}:1 [${wcagTier}]  |  APCA-W3: Lc ${lc.toFixed(1)} [${apcaTier}]${gamutWarn}`
  );
}

process.exit(hasFailure ? 1 : 0);
