#!/usr/bin/env node
/**
 * design-sense deterministic contrast & sRGB gamut verifier
 * Supports: hex (#rgb, #rrggbb), rgb(r, g, b), oklch(L C H)
 * Outputs: sRGB gamut check, WCAG 2.2 ratio, and APCA-W3 (0.0.98G-4g) Lc score
 * Exits 1 if any pair falls below WCAG AA (4.5:1) or APCA Fluent/UI (|Lc| 60).
 * Target |Lc| >= 75 for body text (>= 90 preferred).
 *
 * Usage:
 *   node scripts/contrast.mjs "<text-color>" "<bg-color>" [<text2> <bg2> ...]
 *   node scripts/contrast.mjs "oklch(0.850 0.010 255)" "oklch(0.155 0.010 255)"
 */

function parseColor(input) {
  const s = input.trim().toLowerCase();

  // Hex (#rgb or #rrggbb)
  const hexMatch = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (hexMatch) {
    let h = hexMatch[1];
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const r = parseInt(h.slice(0, 2), 16) / 255;
    const g = parseInt(h.slice(2, 4), 16) / 255;
    const b = parseInt(h.slice(4, 6), 16) / 255;
    return { srgb: [r, g, b], lin: [srgbToLin(r), srgbToLin(g), srgbToLin(b)], inSrgb: true, hex: `#${h}` };
  }

  // rgb(r, g, b) or rgb(r g b)
  const rgbMatch = s.match(/^rgba?\(\s*([0-9.]+)[,\s]+([0-9.]+)[,\s]+([0-9.]+)/);
  if (rgbMatch) {
    const r = Math.min(255, Math.max(0, parseFloat(rgbMatch[1]))) / 255;
    const g = Math.min(255, Math.max(0, parseFloat(rgbMatch[2]))) / 255;
    const b = Math.min(255, Math.max(0, parseFloat(rgbMatch[3]))) / 255;
    return { srgb: [r, g, b], lin: [srgbToLin(r), srgbToLin(g), srgbToLin(b)], inSrgb: true, hex: toHex(r, g, b) };
  }

  // oklch(L C H) — supports L as 0..1 or 0%..100%, optional deg, or 'none' hue
  const okMatch = s.match(/^oklch\(\s*([0-9.]+%?)\s+([0-9.]+)\s+(?:([0-9.]+)(?:deg)?|none)/);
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

function wcagContrast(lin1, lin2) {
  const Y1 = 0.2126 * lin1[0] + 0.7152 * lin1[1] + 0.0722 * lin1[2];
  const Y2 = 0.2126 * lin2[0] + 0.7152 * lin2[1] + 0.0722 * lin2[2];
  return (Math.max(Y1, Y2) + 0.05) / (Math.min(Y1, Y2) + 0.05);
}

// Official APCA-W3 0.0.98G-4g constants (Myndex/apca-w3)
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
  } else {
    const sapc = (Ybg ** 0.65 - Ytxt ** 0.62) * 1.14;
    return sapc > -loClip ? 0 : (sapc + 0.027) * 100;
  }
}

const args = process.argv.slice(2);
if (args.length < 2 || args.length % 2 !== 0) {
  console.error('Usage: node contrast.mjs "<text-color>" "<bg-color>" [<text2> <bg2> ...]');
  process.exit(2);
}

let hasFailure = false;
for (let i = 0; i < args.length; i += 2) {
  const fgRaw = args[i];
  const bgRaw = args[i + 1];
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
    absLc >= 45 ? "Large-Only" :
    absLc >= 30 ? "Spot-Only" : "FAIL";

  const gamutWarn = (!fg.inSrgb || !bg.inSrgb) ? " [WARN: out-of-sRGB gamut — wrap in @media (color-gamut: p3)]" : "";
  if (cr < 4.5 || absLc < 60) hasFailure = true;

  console.log(
    `${fgRaw} (${fg.hex}) on ${bgRaw} (${bg.hex})\n` +
    `  WCAG 2.2: ${cr.toFixed(2)}:1 [${wcagTier}]  |  APCA-W3: Lc ${lc.toFixed(1)} [${apcaTier}]${gamutWarn}`
  );
}

process.exit(hasFailure ? 1 : 0);
