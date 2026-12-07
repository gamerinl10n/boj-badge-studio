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

function render() {
  const options = Object.fromEntries(new FormData(settings));
  options.solved = options.solved ? "1" : "0";
  options.class = options.class ? "1" : "0";
  const svg = renderBadge(profile ?? { ...demo, tier: sampleTier }, options);
  preview.height = options.layout === "compact" ? 76 : 160;
  preview.src = "data:image/svg+xml," + encodeURIComponent(svg);
  preview.classList.remove("reveal");
  requestAnimationFrame(() => preview.classList.add("reveal"));
  byId("preview-heading").textContent = profile ? "@" + profile.handle : "예시 배지";
  markdown.value = profile
    ? "[![solved.ac 티어](" + new URL(svgUrl(profile.handle, options), location.origin).href +
      ")](https://solved.ac/u/" + profile.handle + ")"
    : "";
  byId("sample").hidden = Boolean(profile);
  copy.disabled = !profile;
  copyStatus.textContent = "";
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
  status.textContent = "프로필 조회 중…";
  try {
    const response = await fetch("/api/profile?" + new URLSearchParams({ handle }), { signal: request.signal });
    if (request.signal.aborted) return;
    if (!response.ok) {
      status.textContent = response.status === 503 ? "실시간 조회를 준비 중이에요. 예시 배지는 꾸며볼 수 있어요." : response.status === 404 ? "solved.ac에서 해당 프로필을 찾을 수 없어요." : "지금 프로필을 불러올 수 없어요. 잠시 후 다시 시도해 주세요.";
      return;
    }
    const result = await response.json();
    if (request.signal.aborted) return;
    profile = result;
    status.textContent = "프로필을 불러왔어요.";
    render();
  } catch {
    if (!request.signal.aborted) status.textContent = "연결을 확인하고 다시 시도해 주세요.";
  }
});

byId("background").addEventListener("click", ({ currentTarget }) => {
  const light = byId("stage").classList.toggle("light");
  currentTarget.setAttribute("aria-pressed", String(light));
  currentTarget.textContent = light ? "어두운 배경" : "밝은 배경";
});

byId("sample").addEventListener("click", () => {
  sampleTier = sampleTier >= 28 ? 3 : sampleTier + 5;
  render();
});

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(markdown.value);
    copyStatus.textContent = "복사했어요.";
  } catch {
    markdown.focus();
    markdown.select();
    copyStatus.textContent = "선택한 코드를 복사해 주세요.";
  }
});
render();
