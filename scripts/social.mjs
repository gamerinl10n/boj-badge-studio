import { Resvg } from "@resvg/resvg-js";
import { writeFileSync, accessSync } from "node:fs";
import { renderBadge, sampleProfile } from "../public/badge.mjs";

const card = renderBadge(sampleProfile(13), { width: "full", motion: "off", palette: "forest", skin: "stars", progress: "1" });
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#11131c"/>
  <g font-family="DejaVu Sans" text-anchor="middle">
    <text x="600" y="135" fill="#faf6ed" font-weight="700" font-size="76">BOJ Badge Studio</text>
    <text x="600" y="201" fill="#98dfcb" font-size="32">Your solved.ac tier on GitHub</text>
  </g>
  <g transform="translate(100 271) scale(1.25)">${card.replaceAll("system-ui, sans-serif", "DejaVu Sans")}</g>
</svg>`;
const fontFiles = ["DejaVuSans", "DejaVuSans-Bold"].map(name => `node_modules/dejavu-fonts-ttf/ttf/${name}.ttf`);
fontFiles.forEach(file => accessSync(file));
const image = new Resvg(svg, { font: { fontFiles, defaultFontFamily: "DejaVu Sans" } });
writeFileSync("public/social.png", image.render().asPng());
