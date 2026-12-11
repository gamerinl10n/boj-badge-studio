const ranks = [
  ["Unrated", "#a1a8bb"], ["Bronze", "#edaa77"], ["Silver", "#bbcde0"],
  ["Gold", "#f3cd71"], ["Platinum", "#76e4bb"], ["Diamond", "#88dfff"],
  ["Ruby", "#ff82a5"], ["Master", "#cbabff"],
];
const divisions = ["V", "IV", "III", "II", "I"];
export const demo = { handle: "example", tier: 13, solvedCount: 247, class: 3 };
export const validHandle = (handle) => /^[a-z0-9_]{1,20}$/i.test(handle);
export const svgUrl = (handle, options) => "/api/badge?" + new URLSearchParams({ handle, ...options });
const xml = (value) => String(value).replace(/[<>&"']/g, (char) => ({
  "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;",
})[char]);
const emblems = {
  crest: '<path d="M14 21 2 10l4 24 15 8 19 16 19-16 15-8 4-24-12 11-26-18Z" fill="url(#metal)" stroke="currentColor"/><path d="m14 21 9 15-14-6m57-9-9 15 14-6M40 8 22 24l18 26 18-26z" fill="none" stroke="currentColor"/>',
  gem: '<path d="M40 1 72 18v24L40 60 8 42V18Z" fill="url(#metal)" stroke="currentColor"/><path d="m40 1 18 28-18 31-18-31ZM8 18l14 11h36l14-11M8 42l14-13m50 13L58 29" fill="none" stroke="currentColor"/>',
  blades: '<path d="M4 3 31 13l28 30 7-7 5 5-7 7 8 8-5 5-8-8-7 7-5-5 7-7-29-29Zm72 0L49 13 21 43l-7-7-5 5 7 7-8 8 5 5 8-8 7 7 5-5-7-7 29-29Z" fill="url(#metal)" stroke="currentColor"/>',
};
// https://solved.ac/en/help/stats/ac-rating
const thresholds = [
  1, 30, 60, 90, 120, 150, 200, 300, 400, 500, 650,
  800, 950, 1100, 1250, 1400, 1600, 1750, 1900, 2000, 2100,
  2200, 2300, 2400, 2500, 2600, 2700, 2800, 2850, 2900, 2950, 3000,
];
const tierShapes = [
  "M40 55Q8 41 15 12Q40 10 40 38Q41 5 67 5Q69 37 40 55Z",
  "M40 3 68 18 62 46 40 59 18 46 12 18Z",
  "M40 2 50 20 76 10 62 42 40 60 18 42 4 10 30 20Z",
  "M6 12 27 25 40 2 53 25 74 12 64 49 40 57 16 49Z",
  "M40 2 55 14 78 6 66 35 51 42 40 60 29 42 14 35 2 6 25 14Z",
  "M5 22 21 5 59 5 75 22 40 60Z",
  "M40 1 56 16 75 8 70 36 40 59 10 36 5 8 24 16Z",
  "M40 1 49 19 76 6 65 31 76 43 53 44 40 61 27 44 4 43 15 31 4 6 31 19Z",
];

export function tierColor(tier) {
  return ranks[Math.ceil(tier / 5)][1];
}

export function badgeSize(options) {
  const width = options.width === "full" ? 800 : options.width === "half" ? 398 : 360;
  return { width, height: options.layout === "compact" ? 76 : 160 };
}

function progressBar(profile, accent, compact, width) {
  const { tier, rating } = profile;
  const goal = thresholds[tier + 1];
  if (!goal || !Number.isFinite(rating)) return "";
  const start = thresholds[tier];
  const fraction = Math.max(0, Math.min(1, (rating - start) / (goal - start)));
  const track = width === 800 ? (compact ? 698 : 570) : width - (compact ? 100 : 162);
  return `<g transform="translate(${compact ? 76 : 25} ${compact ? 69 : 137})">
    <title>${rating} / ${goal} AC</title>
    <rect width="${track}" height="4" rx="2" fill="#898995" opacity=".35"/>
    <rect width="${(track * fraction).toFixed(2)}" height="4" rx="2" fill="${accent}"/>
  </g>`;
}

export function sampleProfile(tier) {
  const start = thresholds[tier];
  const end = thresholds[tier + 1] ?? start;
  return { ...demo, tier, rating: Math.round(start + (end - start) * .64) };
}

export const motionStyles = `@media (prefers-reduced-motion: no-preference) {
  .shine { animation: sweep 5s ease-in-out infinite; }
  .star { animation: twinkle 5s ease-out infinite; }
  .echo { animation-delay: .45s; }
}
@keyframes sweep {
  0% { transform: translateX(-45px); opacity: 0; }
  6%, 22% { opacity: .95; }
  30%, 100% { transform: translateX(115px); opacity: 0; }
}
@keyframes twinkle {
  0%, 10%, 40%, 100% { opacity: 0; transform: scale(.25); }
  19% { opacity: 1; transform: scale(1.15); }
  29% { opacity: .8; transform: scale(.8); }
}`;

function illuminate(icon, motion) {
  if (motion === "off") return icon;
  const star = '<path d="M0-11Q1-1 9 0Q1 1 0 11Q-1 1-9 0Q-1-1 0-11Z" fill="currentColor"/>' +
    '<path d="M0-6 1-1 5 0 1 1 0 6-1 1-5 0-1-1Z" fill="white"/>';
  return `<defs>
    <linearGradient id="beam">
      <stop stop-color="white" stop-opacity="0"/>
      <stop offset=".5" stop-color="white"/>
      <stop offset="1" stop-color="white" stop-opacity="0"/>
    </linearGradient>
    <mask id="silhouette" mask-type="alpha" maskUnits="userSpaceOnUse" x="-2" y="-2" width="84" height="68">
      <use href="#emblem"/>
    </mask>
  </defs>
  <g id="emblem">${icon}</g>
  <g mask="url(#silhouette)">
    <g class="shine" opacity="0"><rect width="28" height="68" transform="skewX(-22)" fill="url(#beam)"/></g>
  </g>
  ${motion === "shine" ? "" : `<g transform="translate(68 9)"><g class="star" opacity="0">${star}</g></g>
  <g transform="translate(11 45) scale(.72)"><g class="star echo" opacity="0">${star}</g></g>`}`;
}

export function renderBadge(profile, options = {}) {
  const tier = profile.tier;
  const group = tier === 0 ? 0 : Math.ceil(tier / 5);
  const rank = tier === 0 && profile.rating > 0 ? "Novice" : ranks[group][0];
  const accent = typeof options.color === "string" && /^[a-f0-9]{6}$/i.test(options.color)
    ? "#" + options.color : tierColor(tier);
  const label = tier > 0 && tier < 31 ? rank + " " + divisions[(tier - 1) % 5] : rank;
  const light = options.theme === "light";
  const compact = options.layout === "compact";
  const bg = light ? "#faf6ed" : "#14131f";
  const ink = light ? "#221b2c" : "#fcf7ec";
  const muted = light ? "#51465e" : "#c5bed0";
  const detail = [
    options.solved !== "0" && Number.isInteger(profile.solvedCount) ? profile.solvedCount.toLocaleString("en-US") + " solved" : "",
    options.class !== "0" && Number.isInteger(profile.class) ? "CLASS " + profile.class : "",
  ].filter(Boolean).join("  ·  ");
  const { width, height } = badgeSize(options);
  const wide = width === 800;
  const title = xml(profile.handle + " · " + label);
  const icon = options.icon === "tier"
    ? `<path d="${tierShapes[group]}" fill="url(#metal)" stroke="currentColor" stroke-width="2"/>
       <path d="M27 28 40 18 53 28 40 45Z" fill="none" stroke="currentColor" stroke-width="2"/>`
    : Object.hasOwn(emblems, options.icon) ? emblems[options.icon] : emblems.crest;
  const transform = compact ? "translate(14 18) scale(.64)"
    : wide ? "translate(628 26) scale(1.7)" : `translate(${width - 108} 43) scale(1.12)`;
  const x = compact ? 76 : 25;
  const stripes = compact ? "" : `<path transform="translate(${width - 360} 0)" d="M205 133 323 15m-98 134L344 30m-84 108 81-81" stroke="${accent}" opacity=".22"/>`;
  const statsX = wide ? (compact ? 520 : 358) : x;
  const statsY = wide ? (compact ? 43 : 86) : (compact ? 63 : 119);
  const statsSize = wide ? (compact ? 16 : 19) : (compact ? 11 : 13);
  const stats = detail
    ? `<text x="${statsX}" y="${statsY}" fill="${muted}" font-size="${statsSize}">${xml(detail)}</text>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
    <title>${title}</title>
    ${options.motion === "off" ? "" : `<style>${motionStyles}</style>`}
    <defs>
      <linearGradient id="metal" x2="0%" y2="100%">
        <stop stop-color="${accent}"/>
        <stop offset="1" stop-color="#171526"/>
      </linearGradient>
    </defs>
    <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="12" fill="${bg}" stroke="${accent}" stroke-opacity=".58"/>
    ${stripes}
    ${options.progress === "1" ? progressBar(profile, accent, compact, width) : ""}
    <g transform="${transform}" color="${accent}">${illuminate(icon, options.motion)}</g>
    <g font-family="system-ui, sans-serif">
      <text x="${x}" y="${compact ? (wide ? 43 : 28) : (wide ? 100 : 84)}" fill="${ink}" font-size="${compact ? 17 : (wide ? 40 : 34)}" font-weight="750">${label}</text>
      <text x="${compact && wide ? 245 : x}" y="${compact ? (wide ? 43 : 46) : 41}" fill="${muted}" font-size="${wide ? 16 : 12}">@${xml(profile.handle)}</text>
      ${stats}
    </g>
  </svg>`;
}
