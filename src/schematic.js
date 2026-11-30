// Schematic in two views. Left: a nephron in its interstitium with the site of the selected agent lit
// (interstitium, proximal tubule, thick ascending limb, distal tubule, collecting duct or papilla) and its own
// lesion (light-chain casts, fading aquaporin-2, papillary necrosis). Right: a light-microscopy field of the
// same kidney: tubule cross-sections in an interstitium that fills with oedema and an infiltrate of lymphocytes
// and eosinophils (tubulitis when it invades the epithelium), then with collagen as fibrosis and tubular atrophy
// set in. Built once per entity and language, then only updated, so every change is eased.
import { stage, set, txt, show, hot, clamp, esc, seeded } from './kit.js';

const FX = 566, FY = 190, FR = 132; // microscopy field
const TUB = [[-62, -58], [34, -70], [-80, 24], [8, 6], [76, 32], [-22, 84], [64, 98]];
const NI = 44, NF = 26;

function build(e, tr) {
  const L = (k) => esc(tr(`schem.${k}`));
  const pts = (n, a) => Array.from({ length: n }, (_, i) => {
    const t = seeded(i, a) * Math.PI * 2, r = Math.sqrt(seeded(i, a + 1)) * (FR - 10);
    return [FX + r * Math.cos(t), FY + r * Math.sin(t)];
  });
  const infl = pts(NI, 3).map(([x, y], i) => i % 5 === 0
    ? `<g data-r="i${i}" opacity="0"><circle cx="${x}" cy="${y}" r="6" fill="#f2a0a0"/><circle cx="${x - 2}" cy="${y}" r="2.4" fill="#7a3ea8"/><circle cx="${x + 2.4}" cy="${y}" r="2.4" fill="#7a3ea8"/></g>`
    : `<circle data-r="i${i}" cx="${x}" cy="${y}" r="4.2" fill="#4c3d8f" opacity="0"/>`).join('');
  const fib = pts(NF, 11).map(([x, y], i) => `<path data-r="f${i}" d="M${x - 16} ${y} q8 -8 16 0 t16 0" stroke="#8fa0c8" stroke-width="2.4" fill="none" opacity="0"/>`).join('');
  const tubules = TUB.map(([dx, dy], i) => `<g data-r="t${i}" style="transform: translate(${FX + dx}px, ${FY + dy}px) scale(1)">
      <circle r="26" fill="var(--tissue2)" stroke="var(--tissue-line)" stroke-width="1.5"/>
      ${Array.from({ length: 8 }, (_, k) => `<circle cx="${Math.cos((k / 8) * 6.283) * 19}" cy="${Math.sin((k / 8) * 6.283) * 19}" r="3" fill="#8e6c9c" opacity=".55"/>`).join('')}
      <circle r="11" fill="var(--page)"/>
      <path data-r="cast${i}" d="M-8 -4 L2 -9 L9 -1 L3 8 L-6 6 Z" fill="#c9708f" opacity="0"/>
      <circle data-r="tb${i}" cx="16" cy="-12" r="3.6" fill="#4c3d8f" opacity="0"/>
    </g>`).join('');
  return `<svg viewBox="0 0 720 420" role="img" aria-label="${L('aria')}">
  <defs><clipPath id="fov"><circle cx="${FX}" cy="${FY}" r="${FR}"/></clipPath></defs>
  <!-- nephron in its interstitium -->
  <rect data-r="inter" x="14" y="40" width="396" height="340" rx="16" fill="var(--tissue)" opacity=".5" stroke="var(--tissue-line)" stroke-dasharray="6 4"/>
  <text data-r="interT" x="28" y="62" class="small">${L('intersticio')}</text>
  <circle cx="74" cy="168" r="34" fill="var(--surface)" stroke="var(--tissue-line)" stroke-width="2"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${54 + i * 4} ${154 + i * 5} q 18 20 38 14" stroke="var(--vessel)" stroke-width="3" fill="none"/>`).join('')}
  <text x="74" y="220" text-anchor="middle" class="small">${L('glomerulo')}</text>
  <path data-r="pct" d="M108 168 C 130 128 156 204 178 162 C 196 130 218 198 236 158" stroke="var(--tissue-line)" stroke-width="8" fill="none" stroke-linecap="round"/>
  <text data-r="pctT" x="172" y="118" text-anchor="middle" class="small">${L('proximal')}</text>
  <text data-r="fanc" x="172" y="214" text-anchor="middle" class="small is-hot" opacity="0">${L('fanconi')}</text>
  <path d="M236 158 V 300 Q 251 324 266 300" stroke="var(--tissue-line)" stroke-width="6" fill="none"/>
  <path data-r="tal" d="M266 300 V 168" stroke="var(--tissue-line)" stroke-width="9" fill="none"/>
  <text data-r="talT" x="276" y="250" class="small">${L('asa')}</text>
  <path data-r="dct" d="M266 168 C 282 128 306 196 324 150 C 336 126 348 168 360 142" stroke="var(--tissue-line)" stroke-width="8" fill="none" stroke-linecap="round"/>
  <text data-r="dctT" x="300" y="112" text-anchor="middle" class="small">${L('distal')}</text>
  ${Array.from({ length: 7 }, (_, i) => `<rect data-r="mc${i}" x="${272 + i * 13}" y="${150 + (i % 2) * 8}" width="10" height="6" rx="2" fill="var(--hot)" opacity="0"/>`).join('')}
  <path data-r="cd" d="M360 142 H 384 V 316" stroke="var(--tissue-line)" stroke-width="10" fill="none" stroke-linecap="round"/>
  <text data-r="cdT" x="384" y="128" class="small" text-anchor="middle">${L('colector')}</text>
  ${[0, 1, 2, 3].map((i) => `<rect data-r="aq${i}" x="389" y="${190 + i * 16}" width="10" height="7" rx="2" fill="var(--s1)" opacity=".9"/>`).join('')}
  <text data-r="aqT" x="376" y="282" class="small" text-anchor="end">${L('aqp')}</text>
  <path data-r="pap" d="M356 316 L 412 316 L 384 368 Z" fill="var(--tissue-line)" opacity=".7"/>
  <text data-r="papT" x="300" y="360" class="small">${L('papila')}</text>
  <!-- microscopy field -->
  <circle cx="${FX}" cy="${FY}" r="${FR + 6}" fill="var(--surface)" stroke="var(--axis)" stroke-width="2"/>
  <g clip-path="url(#fov)">
    <circle data-r="bg" cx="${FX}" cy="${FY}" r="${FR}" fill="#f4dde4"/>
    <circle data-r="edema" cx="${FX}" cy="${FY}" r="${FR}" fill="#fff" opacity="0"/>
    ${fib}${infl}${tubules}
  </g>
  <text x="${FX}" y="${FY + FR + 26}" text-anchor="middle" class="small">${L('micro')}</text>
  <text data-r="microT" x="${FX}" y="${FY + FR + 44}" text-anchor="middle" class="small is-hot"></text>
  <text data-r="fg" x="${FX}" y="40" text-anchor="middle" class="val"></text>
</svg>`;
}

export function drawSchematic(box, e, pt, tr) {
  const R = stage(box, `${e.key}|${tr('schem.aria')}`, () => build(e, tr));
  const Ls = clamp(pt.lesion || 0, 0, 1);
  const g = pt.g;
  const loc = e.loc;
  const act = new Set(pt.active);
  const fg = g.fg ?? 90;
  // site of the selected agent on the nephron
  const seg = { proximal: ['pct', 'pctT'], asa: ['tal', 'talT'], distal: ['dct', 'dctT'], colector: ['cd', 'cdT'], papila: ['pap', 'papT'], intersticio: ['inter', 'interT'] };
  for (const [k, [p, t]] of Object.entries(seg)) { hot(R[p], loc === k); hot(R[t], loc === k); }
  set(R.inter, { opacity: 0.25 + 0.35 * clamp(fg / 100, 0, 1) });
  show(R.fanc, loc === 'proximal' && Ls > 0.2);
  const casts = loc === 'distal' ? Math.round(1 + 6 * Ls) : 0;
  for (let i = 0; i < 7; i++) show(R[`mc${i}`], i < casts);
  for (let i = 0; i < 4; i++) set(R[`aq${i}`], { opacity: loc === 'colector' ? Math.max(0.1, 1 - Ls) : 0.9 });
  set(R.pap, { fill: loc === 'papila' ? 'var(--hot)' : 'var(--tissue-line)', opacity: loc === 'papila' ? 0.3 + 0.6 * Ls : 0.7 });
  // microscopy: oedema and infiltrate early in acute interstitial nephritis, then collagen and atrophy
  const acute = e.key === 'nti_aguda';
  const inflam = loc === 'intersticio' ? (acute ? Ls : 0.4 * Ls) : 0.15 * Ls;
  const fibro = act.has('fibrosis') || act.has('ir') || act.has('trs') || (!acute && loc !== 'colector') ? Ls : acute ? 0 : 0.3 * Ls;
  set(R.edema, { opacity: acute ? 0.35 * Ls : 0 });
  const ni = Math.round(NI * inflam);
  for (let i = 0; i < NI; i++) {
    const eos = i % 5 === 0;
    show(R[`i${i}`], i < ni && (!eos || acute || (g.eos || 0) > 2), 0.9);
  }
  const nf = Math.round(NF * fibro);
  for (let i = 0; i < NF; i++) show(R[`f${i}`], i < nf, 0.85);
  const atrophy = 1 - 0.35 * fibro;
  TUB.forEach(([dx, dy], i) => {
    set(R[`t${i}`], { style: { transform: `translate(${FX + dx}px, ${FY + dy}px) scale(${atrophy.toFixed(3)})` } });
    show(R[`cast${i}`], loc === 'distal' && i < Math.round(7 * Ls));
    show(R[`tb${i}`], loc === 'intersticio' && Ls > 0.45 && i % 2 === 0);
  });
  const notes = [];
  if (acute && Ls > 0.2) notes.push(tr('schem.infiltrado'));
  if (loc === 'distal' && Ls > 0.2) notes.push(tr('schem.cilindros'));
  if (fibro > 0.3) notes.push(tr('schem.fibrosis'));
  txt(R.microT, notes.join(' · '));
  txt(R.fg, `${tr('schem.fg')} ${Math.round(fg)}`);
}
