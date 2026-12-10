import { messages } from "./locale.mjs";
import { demo, renderBadge, svgUrl, validHandle } from "./badge.mjs";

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
  options.solved = options.solved ? "1" : "0";
  options.class = options.class ? "1" : "0";
  const svg = renderBadge(profile ?? { ...demo, tier: sampleTier }, options);
  preview.height = options.layout === "compact" ? 76 : 160;
  preview.src = "data:image/svg+xml," + encodeURIComponent(svg);
  preview.classList.remove("reveal");
  requestAnimationFrame(() => preview.classList.add("reveal"));
  byId("preview-heading").textContent = profile ? "@" + profile.handle : t("example");
  markdown.value = profile
    ? "[![solved.ac 티어](" + new URL(svgUrl(profile.handle, options), location.origin).href +
      ")](https://solved.ac/u/" + profile.handle + ")"
    : "";
  byId("sample").hidden = Boolean(profile);
  copy.disabled = !profile;
  announceCopy();
}
settings.addEventListener("change", render);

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
      announceLookup(response.status === 503 ? "unavailable" : response.status === 404 ? "missing" : "failed");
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
});

byId("sample").addEventListener("click", () => {
  sampleTier = sampleTier >= 28 ? 3 : sampleTier + 5;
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
