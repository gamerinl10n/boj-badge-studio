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

export function badgeSize(options, profile) {
  const width = options.width === "full" ? 800 : options.width === "half" ? 398 : 360;
  const charts = (options.history !== "0" && profile?.history?.length > 1) ||
    (options.distribution !== "0" && profile?.distribution?.length === 6);
  return { width, height: options.layout === "compact" ? 76 : width === 800 && charts ? 220 : 160 };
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
  return { ...demo, tier, rank: 12345, currentStreak: 7, maxStreak: 30,
    distribution: [80, 92, 48, 21, 5, 1],
    history: [0, 12, 8, 32, 30, 44, 63].map((value, i) => ({
      day: "2026-01-" + String(i + 1).padStart(2, "0"), value: start + Math.round((end-start)*value/100)
    })), rating: Math.round(start + (end - start) * .64) };
}

export const motionStyles = `@media (prefers-reduced-motion: no-preference) {
  .orbit { animation: spin 12s linear infinite; }
  .pulse { animation: breathe 3s ease-in-out infinite alternate; }
  .rise { animation: drift 4s ease-out infinite; }
  .shine { animation: sweep 5s ease-in-out infinite; }
  .star { animation: twinkle 5s ease-out infinite; }
  .echo { animation-delay: .45s; }
}
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes breathe { to { opacity: .85; transform: scale(1.1); } }
@keyframes drift { from { opacity: 0; transform: translateY(14px); } 45% { opacity: 1; } to { opacity: 0; transform: translateY(-14px); } }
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

function tierEffect(group) {
  const effect = ["pulse","rise","orbit","pulse","rise","orbit","pulse","orbit"][group];
  const count = [1,3,4,6,7,8,10,12][group];
  const motes = Array.from({length: count}, (_, i) =>
    `<path transform="rotate(${360*i/count}) translate(0 -30)" d="M0 -4 2 0 0 4 -2 0Z"/>`).join("");
  return `<g transform="translate(40 32)" fill="currentColor"><g class="${effect}" opacity=".48">${motes}</g></g>`;
}

function illuminate(icon, motion, tier) {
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
  ${motion === "ranked" ? tierEffect(Math.ceil(tier / 5)) : ""}
  <g id="emblem">${icon}</g>
  <g mask="url(#silhouette)">
    <g class="shine" opacity="0"><rect width="28" height="68" transform="skewX(-22)" fill="url(#beam)"/></g>
  </g>
  ${motion === "shine" ? "" : `<g transform="translate(68 9)"><g class="star" opacity="0">${star}</g></g>
  <g transform="translate(11 45) scale(.72)"><g class="star echo" opacity="0">${star}</g></g>`}`;
}

function backdrop(skin, accent) {
  switch (skin) {
    case "plain": return "";
    case "glow":
      return `<defs><radialGradient id="glow"><stop stop-color="${accent}" stop-opacity=".32"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="122" cy="35" rx="330" ry="165" fill="url(#glow)"/>`;
    case "holo":
      return `<defs><linearGradient id="foil"><stop stop-color="#61e3fd"/><stop offset=".5" stop-color="#cd85ff"/><stop offset="1" stop-color="#f4c886"/></linearGradient></defs>
        <path fill="url(#foil)" opacity=".18" d="M0 0H340L120 220H0ZM410 0H465L245 220H190Z"/>`;
    case "pixel":
      return `<defs><pattern id="pixels" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M8 0h6v6H8zM27 23h4v4h-4z" fill="${accent}" opacity=".14"/></pattern></defs>
        <rect width="800" height="220" fill="url(#pixels)"/>`;
    default:
      return `<g fill="${accent}" opacity=".42">${Array.from({length: 30}, (_, i) =>
        `<circle cx="${(i * 151 + 23) % 795}" cy="${(i * i * 19 + 11) % 214}" r="${i % 4 ? .7 : 1.5}"/>`).join("")}</g>`;
  }
}

function trendLine(history, accent) {
  const values = history.map(point => point.value);
  const low = Math.min(...values);
  const high = Math.max(...values);
  const start = Date.parse(history[0].day);
  const duration = Date.parse(history.at(-1).day) - start;
  const points = history.map(({day, value}) => {
    const x = 25 + 334 * (Date.parse(day) - start) / (duration || 1);
    const y = high === low ? 189 : 202 - 24 * (value - low) / (high - low);
    return x.toFixed(1) + "," + y.toFixed(1);
  });
  return `<text x="25" y="167">AC RATING · 90D</text>
    <text x="359" y="167" text-anchor="end">${values[0]} → ${values.at(-1)}</text>
    <polyline points="${points.join(" ")}" stroke="${accent}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`;
}

function difficultyMix(counts) {
  const max = Math.max(1, ...counts);
  return `<text x="411" y="167">RATED PROBLEMS</text>` + counts.map((count, i) => {
    const [name, color] = ranks[i + 1];
    return `<g transform="translate(${411 + i * 62} 190)">
      <title>${name} · ${count}</title>
      <text font-size="12">${name[0]} ${count}</text>
      <rect y="7" width="49" height="4" rx="2" fill="#888" opacity=".25"/>
      <rect y="7" width="${49 * count / max}" height="4" rx="2" fill="${color}"/>
    </g>`;
  }).join("");
}

function wideBody(profile, options, palette, label, icon) {
  const { ink, muted, accent } = palette;
  const { tier, rating, solvedCount, currentStreak, maxStreak } = profile;
  const goal = thresholds[tier + 1];
  const showProgress = options.progress !== "0" && goal && Number.isFinite(rating);
  const nextRank = tier === 30 ? "Master" : ranks[Math.ceil((tier + 1) / 5)]?.[0] + " " + divisions[tier % 5];
  const fraction = Math.max(0, Math.min(1, (rating - thresholds[tier]) / (goal - thresholds[tier])));
  const stats = [];
  function stat(key, name, value, suffix = "") {
    if (options[key] !== "0" && Number.isSafeInteger(value) && value >= 0) {
      stats.push([name, value.toLocaleString("en-US") + suffix]);
    }
  }
  stat("solved", "SOLVED", solvedCount);
  if (profile.rank > 0) stat("rank", "GLOBAL RANK", profile.rank);
  stat("streak", "STREAK", currentStreak, "d");
  stat("streak", "BEST", maxStreak, "d");
  stat("class", "CLASS", profile.class);
  const columns = stats.length > 4 ? 3 : 2;
  const statsSvg = stats.map(([name, value], i) => {
    const x = 472 + i % columns * (312 / columns);
    const y = (stats.length <= 2 ? 56 : 31) + Math.floor(i / columns) * 58;
    return `<g transform="translate(${x} ${y})"><text fill="${muted}" font-size="11" letter-spacing=".6">${name}</text>
      <text y="25" font-size="${value.length > 7 ? 16 : 20}" font-weight="700">${value}</text></g>`;
  }).join("");
  const award = maxStreak >= 30 ? "Marathoner" : solvedCount >= 1000 ? "Pathfinder" :
    solvedCount >= 100 ? "Trailblazer" : solvedCount >= 50 ? "Explorer" : "Rookie";
  const trend = options.history !== "0" && profile.history?.length > 1;
  const mix = options.distribution !== "0" && profile.distribution?.length === 6;
  return `<g clip-path="url(#inside)">${backdrop(options.skin, accent)}</g>
    <g transform="translate(21 28) scale(1.4)" color="${accent}">${illuminate(icon, options.motion, profile.tier)}</g>
    <g font-family="system-ui, sans-serif" fill="${ink}">
      ${options.title !== "0" ? `<text x="77" y="129" text-anchor="middle" font-size="13" fill="${muted}">${award}</text>` : ""}
      <text x="151" y="31" fill="${muted}" font-size="15">@${xml(profile.handle)}</text>
      <text x="151" y="69" font-size="32" font-weight="750">${label}</text>
      ${options.rating !== "0" && Number.isFinite(rating) ? `<text x="151" y="94" font-size="15" font-weight="650">${rating} AC</text>` : ""}
      ${showProgress ? `<text x="428" y="94" text-anchor="end" font-size="13" fill="${muted}">${Math.max(0, goal-rating)} pts → ${nextRank}</text>
        <rect x="151" y="110" width="232" height="7" rx="3.5" fill="#888" opacity=".3"/>
        <rect x="151" y="110" width="${232 * fraction}" height="7" rx="3.5" fill="${accent}"/>
        <text x="428" y="119" text-anchor="end" font-size="13">${Math.round(100 * fraction)}%</text>` : ""}
      <path d="M449 20V129" stroke="${muted}" opacity=".24"/>
      ${statsSvg}
      <g font-size="11" fill="${muted}">
        ${trend || mix ? `<path d="M25 145H775" stroke="${muted}" opacity=".24"/>` : ""}
        ${trend ? trendLine(profile.history, accent) : ""}
        ${mix ? difficultyMix(profile.distribution) : ""}
      </g>
    </g>`;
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
  const forest = options.palette === "forest";
  const bg = forest ? (light ? "#effaf5" : "#102621") : (light ? "#faf6ed" : "#14131f");
  const end = typeof options.gradient === "string" && /^[a-f0-9]{6}$/i.test(options.gradient)
    ? "#" + options.gradient : forest ? (light ? "#54c79e" : "#37dcaf") : null;
  const ink = light ? "#221b2c" : "#fcf7ec";
  const muted = light ? "#51465e" : "#c5bed0";
  const detail = [
    options.solved !== "0" && Number.isInteger(profile.solvedCount) ? profile.solvedCount.toLocaleString("en-US") + " solved" : "",
    options.class !== "0" && Number.isInteger(profile.class) ? "CLASS " + profile.class : "",
  ].filter(Boolean).join("  ·  ");
  const { width, height } = badgeSize(options, profile);
  const wide = width === 800;
  const title = xml(profile.handle + " · " + label);
  const icon = options.icon === "tier"
    ? `<path d="${tierShapes[group]}" fill="url(#metal)" stroke="currentColor" stroke-width="2"/>
       <path d="M27 28 40 18 53 28 40 45Z" fill="none" stroke="currentColor" stroke-width="2"/>`
    : Object.hasOwn(emblems, options.icon) ? emblems[options.icon] : emblems.crest;
  const detailed = wide && !compact;
  const transform = compact ? "translate(14 18) scale(.64)"
    : `translate(${width - 108} 43) scale(1.12)`;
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
      ${end ? `<linearGradient id="wash" x2="100%" y2="75%"><stop stop-color="${bg}"/><stop offset="1" stop-color="${end}" stop-opacity=".2"/></linearGradient>` : ""}
      <clipPath id="inside"><rect x="1" y="1" width="${width-2}" height="${height-2}" rx="12"/></clipPath>
      <linearGradient id="metal" x2="0%" y2="100%">
        <stop stop-color="${accent}"/>
        <stop offset="1" stop-color="#171526"/>
      </linearGradient>
    </defs>
    <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="12" fill="${bg}" stroke="${accent}" stroke-opacity=".58"/>
    ${end ? `<rect x="1" y="1" width="${width-2}" height="${height-2}" rx="12" fill="url(#wash)"/>` : ""}
    ${detailed ? wideBody(profile, options, { ink, muted, accent }, label, icon) : `
    ${stripes}
    ${options.progress === "1" ? progressBar(profile, accent, compact, width) : ""}
    <g transform="${transform}" color="${accent}">${illuminate(icon, options.motion, profile.tier)}</g>
    <g font-family="system-ui, sans-serif">
      <text x="${x}" y="${compact ? (wide ? 43 : 28) : (wide ? 100 : 84)}" fill="${ink}" font-size="${compact ? 17 : (wide ? 40 : 34)}" font-weight="750">${label}</text>
      <text x="${compact && wide ? 245 : x}" y="${compact ? (wide ? 43 : 46) : 41}" fill="${muted}" font-size="${wide ? 16 : 12}">@${xml(profile.handle)}</text>
      ${stats}
    </g>`}
  </svg>`;
}
