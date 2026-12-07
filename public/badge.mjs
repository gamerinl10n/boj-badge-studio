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
export function renderBadge(profile, options = {}) {
  const tier = profile.tier;
  const group = tier === 0 ? 0 : Math.ceil(tier / 5);
  const [rank, accent] = ranks[group];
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
  const height = compact ? 76 : 160;
  const title = xml(profile.handle + " · " + label);
  const icon = Object.hasOwn(emblems, options.icon) ? emblems[options.icon] : emblems.crest;
  const artwork = compact
    ? '<g transform="translate(14 18) scale(.64)" color="' + accent + '">' + icon + '</g>'
    : '<g transform="translate(252 43) scale(1.12)" color="' + accent + '">' + icon + '</g>';
  const x = compact ? 76 : 25;
  const heading = compact ? 28 : 84;

  return '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="' + height + '" viewBox="0 0 360 ' + height + '" role="img">' +
    '<title>' + title + '</title><defs><linearGradient id="metal" x2="0%" y2="100%"><stop stop-color="' + accent +
    '"/><stop offset="1" stop-color="#171526"/></linearGradient></defs>' +
    '<rect x=".5" y=".5" width="359" height="' + (height - 1) + '" rx="12" fill="' + bg + '" stroke="' + accent + '" stroke-opacity=".58"/>' +
    (compact ? '' : '<path d="M205 133 323 15m-98 134L344 30m-84 108 81-81" stroke="' + accent + '" opacity=".22"/>') +
    artwork + '<g font-family="system-ui, sans-serif"><text x="' + x + '" y="' + heading + '" fill="' + ink +
    '" font-size="' + (compact ? 17 : 34) + '" font-weight="750">' + label + '</text>' +
    '<text x="' + x + '" y="' + (compact ? 46 : 41) + '" fill="' + muted +
    '" font-size="12">@' + xml(profile.handle) + '</text>' +
    (!detail ? '' : '<text x="' + x + '" y="' + (compact ? 63 : 119) + '" fill="' + muted + '" font-size="' + (compact ? 11 : 13) + '">' + xml(detail) + '</text>') +
    '</g></svg>';
}
