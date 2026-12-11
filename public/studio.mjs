import { messages } from "./locale.mjs";
import { badgeSize, demo, sampleProfile, tierColor, renderBadge, svgUrl, validHandle } from "./badge.mjs";

const byId = (id) => document.getElementById(id);
const form = byId("lookup");
const settings = byId("settings");
const input = byId("handle");
const preview = byId("badge");
const markdown = byId("markdown");
const copy = byId("copy");
const status = byId("lookup-status");
const copyStatus = byId("copy-status");
let profile = null;
let sampleTier = demo.tier;
let customColor = "";
const accent = byId("accent");
let pendingLookup;
let lookupMessage = "hint";
let copyMessage;
const root = document.documentElement;
const language = byId("language");
const theme = byId("page-theme");
const background = byId("background");

function preference(key, value) {
  try {
    if (value === undefined) return localStorage.getItem("boj-" + key);
    localStorage.setItem("boj-" + key, value);
  } catch {
    return null;
  }
}

const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const storedLanguage = preference("language");
let locale = Object.hasOwn(messages, storedLanguage) ? storedLanguage : "ko";
let pageTheme = preference("theme") ?? (systemTheme.matches ? "dark" : "light");
const t = (key) => messages[locale][key];

function updateLabels() {
  root.lang = locale;
  root.dataset.theme = pageTheme;
  language.value = locale;
  language.setAttribute("aria-label", t("language"));
  theme.setAttribute("aria-pressed", String(pageTheme === "dark"));
  theme.textContent = t(pageTheme === "dark" ? "themeLight" : "themeDark");
  for (const element of document.querySelectorAll("[data-label]")) {
    element.textContent = t(element.dataset.label);
  }
  document.querySelector('meta[name="description"]').content = t("description");
  input.placeholder = t("handlePlaceholder");
  markdown.placeholder = t("markdownPlaceholder");
  preview.alt = t("previewAlt");
  background.textContent = t(background.getAttribute("aria-pressed") === "true" ? "dim" : "bright");
  byId("preview-heading").textContent = profile ? "@" + profile.handle : t("example");
  status.textContent = t(lookupMessage);
  copyStatus.textContent = copyMessage ? t(copyMessage) : "";
}

function announceLookup(key) {
  lookupMessage = key;
  status.textContent = t(key);
}

function announceCopy(key) {
  copyMessage = key;
  copyStatus.textContent = key ? t(key) : "";
}

language.addEventListener("change", () => {
  locale = language.value;
  preference("language", locale);
  updateLabels();
});

theme.addEventListener("click", () => {
  pageTheme = pageTheme === "dark" ? "light" : "dark";
  preference("theme", pageTheme);
  updateLabels();
});

function render() {
  const options = Object.fromEntries(new FormData(settings));
  const wide = options.width === "full" && options.layout === "card";
  byId("wide-options").hidden = !wide;
  for (const key of ["solved", "class", "progress"]) options[key] = options[key] ? "1" : "0";
  for (const key of ["rating", "rank", "streak", "history", "distribution", "title"]) {
    if (wide && !options[key]) options[key] = "0";
    else delete options[key];
  }
  if (!wide) delete options.skin;
  if (customColor) options.color = customColor;
  if (byId("tint").checked) options.gradient = byId("gradient").value.slice(1);
  const auto = options.theme === "auto";
  if (auto) options.theme = byId("stage").classList.contains("light") ? "light" : "dark";
  const current = profile ?? sampleProfile(sampleTier);
  accent.value = customColor ? "#" + customColor : tierColor(current.tier);
  const svg = renderBadge(current, options);
  const size = badgeSize(options, current);
  preview.width = size.width;
  preview.height = size.height;
  const percent = options.width === "full" ? "94.5%" : "47%";
  preview.style.width = percent;
  preview.src = "data:image/svg+xml," + encodeURIComponent(svg);
  preview.classList.remove("reveal");
  requestAnimationFrame(() => preview.classList.add("reveal"));
  byId("preview-heading").textContent = profile ? "@" + profile.handle : t("example");
  markdown.value = "";
  if (profile) {
    const url = theme => new URL(svgUrl(profile.handle, { ...options, theme }), location.origin).href.replaceAll("&", "&amp;");
    const image = `<img width="${percent}" alt="solved.ac tier for ${profile.handle}" src="${url(auto ? "light" : options.theme)}">`;
    const embed = auto ? `<picture><source media="(prefers-color-scheme: dark)" srcset="${url("dark")}">${image}</picture>` : image;
    markdown.value = `<a href="https://solved.ac/u/${profile.handle}">${embed}</a>`;
  }
  byId("sample").hidden = Boolean(profile);
  copy.disabled = !profile;
  announceCopy();
}
settings.addEventListener("change", render);
byId("gradient").addEventListener("input", () => {
  byId("tint").checked = true;
  render();
});
accent.addEventListener("input", () => {
  customColor = accent.value.slice(1);
  render();
});
byId("reset-color").addEventListener("click", () => {
  customColor = "";
  render();
});
const presets = {
  classic: { layout: "card", icon: "crest", theme: "dark", motion: "sparkle" },
  aurora: { layout: "card", icon: "tier", theme: "dark", motion: "shine" },
  mini: { layout: "compact", icon: "gem", theme: "light", motion: "off" },
};
for (const button of settings.querySelectorAll("[data-preset]")) {
  button.addEventListener("click", () => {
    const name = button.dataset.preset;
    for (const [key, value] of Object.entries(presets[name])) settings.elements[key].value = value;
    settings.elements.progress.checked = name !== "mini";
    settings.elements.skin.value = name === "aurora" ? "glow" : "stars";
    customColor = name === "aurora" ? "83e4cd" : "";
    render();
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const handle = input.value.trim().toLowerCase();
  if (!validHandle(handle)) return;
  pendingLookup?.abort();
  const request = new AbortController();
  pendingLookup = request;
  profile = null;
  render();
  announceLookup("loading");
  try {
    const response = await fetch("/api/profile?" + new URLSearchParams({ handle }), { signal: request.signal });
    if (request.signal.aborted) return;
    if (!response.ok) {
      announceLookup(response.status === 429 ? "busy" : response.status === 503 ? "unavailable" : response.status === 404 ? "missing" : "failed");
      return;
    }
    const result = await response.json();
    if (request.signal.aborted) return;
    profile = result;
    announceLookup("loaded");
    render();
  } catch {
    if (!request.signal.aborted) announceLookup("network");
  }
});

byId("background").addEventListener("click", ({ currentTarget }) => {
  const light = byId("stage").classList.toggle("light");
  currentTarget.setAttribute("aria-pressed", String(light));
  currentTarget.textContent = t(light ? "dim" : "bright");
  render();
});

byId("sample").addEventListener("click", () => {
  sampleTier = sampleTier >= 31 ? 0 : Math.min(31, sampleTier + (sampleTier === 0 ? 3 : 5));
  render();
});

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(markdown.value);
    announceCopy("copied");
  } catch {
    markdown.focus();
    markdown.select();
    announceCopy("copyManual");
  }
});
updateLabels();
render();
