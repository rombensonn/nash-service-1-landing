import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

type Asset = {
  name: string;
  width: number;
  height: number;
  accent: string;
  secondary: string;
  scene: "hero" | "tire" | "lift" | "brake" | "wheel" | "og";
};

const outDir = path.join(process.cwd(), "public", "images");

const assets: Asset[] = [
  { name: "hero-service", width: 1600, height: 1000, accent: "#f4c430", secondary: "#1d4ed8", scene: "hero" },
  { name: "tire-service", width: 720, height: 420, accent: "#f4c430", secondary: "#2563eb", scene: "tire" },
  {
    name: "suspension-diagnostics",
    width: 720,
    height: 420,
    accent: "#b8e35f",
    secondary: "#1d4ed8",
    scene: "lift"
  },
  { name: "brake-repair", width: 720, height: 420, accent: "#f59e0b", secondary: "#ef4444", scene: "brake" },
  { name: "wheel-repair", width: 720, height: 460, accent: "#f4c430", secondary: "#38bdf8", scene: "wheel" },
  { name: "og-service", width: 1200, height: 630, accent: "#f4c430", secondary: "#1d4ed8", scene: "og" }
];

function baseDefs(asset: Asset) {
  return `
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#111827"/>
      <stop offset="52%" stop-color="#172033"/>
      <stop offset="100%" stop-color="#263244"/>
    </linearGradient>
    <linearGradient id="floor" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0%" stop-color="#273449"/>
      <stop offset="100%" stop-color="#101827"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#020617" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <rect x="0" y="${asset.height * 0.72}" width="${asset.width}" height="${asset.height * 0.28}" fill="url(#floor)"/>
  <path d="M0 ${asset.height * 0.78} C ${asset.width * 0.25} ${asset.height * 0.66}, ${asset.width * 0.65} ${asset.height * 0.92}, ${asset.width} ${asset.height * 0.73}" fill="none" stroke="${asset.accent}" stroke-opacity="0.28" stroke-width="8"/>
  <path d="M${asset.width * 0.06} ${asset.height * 0.16} H${asset.width * 0.94}" stroke="#ffffff" stroke-opacity="0.08" stroke-width="2"/>
  <path d="M${asset.width * 0.08} ${asset.height * 0.28} H${asset.width * 0.9}" stroke="#ffffff" stroke-opacity="0.05" stroke-width="2"/>
  `;
}

function tire(x: number, y: number, r: number, accent: string) {
  return `
    <circle cx="${x}" cy="${y}" r="${r}" fill="#0f172a" stroke="#94a3b8" stroke-width="${r * 0.1}" filter="url(#shadow)"/>
    <circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="#1f2937" stroke="${accent}" stroke-width="${r * 0.06}"/>
    <circle cx="${x}" cy="${y}" r="${r * 0.24}" fill="#cbd5e1"/>
    ${Array.from({ length: 8 })
      .map((_, index) => {
        const angle = (Math.PI * 2 * index) / 8;
        const x2 = x + Math.cos(angle) * r * 0.43;
        const y2 = y + Math.sin(angle) * r * 0.43;
        return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="#e2e8f0" stroke-width="${r * 0.045}" stroke-linecap="round"/>`;
      })
      .join("")}
  `;
}

function carBody(asset: Asset, lift = false) {
  const w = asset.width;
  const h = asset.height;
  const y = h * (lift ? 0.46 : 0.58);
  return `
    <g filter="url(#shadow)">
      <path d="M${w * 0.18} ${y} L${w * 0.28} ${y - h * 0.14} H${w * 0.62} L${w * 0.76} ${y} H${w * 0.86} C${w * 0.9} ${y} ${w * 0.92} ${y + h * 0.05} ${w * 0.88} ${y + h * 0.08} H${w * 0.13} C${w * 0.1} ${y + h * 0.08} ${w * 0.1} ${y + h * 0.02} ${w * 0.14} ${y} Z" fill="${asset.secondary}"/>
      <path d="M${w * 0.32} ${y - h * 0.11} H${w * 0.57} L${w * 0.68} ${y - h * 0.02} H${w * 0.25} Z" fill="#dbeafe" opacity="0.9"/>
      <rect x="${w * 0.16}" y="${y + h * 0.04}" width="${w * 0.67}" height="${h * 0.055}" rx="10" fill="${asset.accent}"/>
    </g>
    ${lift ? `<rect x="${w * 0.24}" y="${y + h * 0.16}" width="${w * 0.52}" height="${h * 0.035}" rx="8" fill="${asset.accent}"/><rect x="${w * 0.32}" y="${y + h * 0.16}" width="18" height="${h * 0.32}" fill="#94a3b8"/><rect x="${w * 0.66}" y="${y + h * 0.16}" width="18" height="${h * 0.32}" fill="#94a3b8"/>` : ""}
  `;
}

function brakeDisc(asset: Asset) {
  const w = asset.width;
  const h = asset.height;
  const x = w * 0.5;
  const y = h * 0.51;
  const r = Math.min(w, h) * 0.25;
  return `
    <g filter="url(#shadow)">
      <circle cx="${x}" cy="${y}" r="${r}" fill="#cbd5e1"/>
      <circle cx="${x}" cy="${y}" r="${r * 0.72}" fill="#94a3b8"/>
      <circle cx="${x}" cy="${y}" r="${r * 0.25}" fill="#e2e8f0"/>
      ${Array.from({ length: 14 })
        .map((_, index) => {
          const angle = (Math.PI * 2 * index) / 14;
          const cx = x + Math.cos(angle) * r * 0.5;
          const cy = y + Math.sin(angle) * r * 0.5;
          return `<circle cx="${cx}" cy="${cy}" r="${r * 0.045}" fill="#475569"/>`;
        })
        .join("")}
      <path d="M${x + r * 0.28} ${y - r * 0.72} C${x + r * 1.08} ${y - r * 0.58}, ${x + r * 1.08} ${y + r * 0.48}, ${x + r * 0.32} ${y + r * 0.68}" fill="none" stroke="${asset.secondary}" stroke-width="${r * 0.32}" stroke-linecap="round"/>
    </g>
  `;
}

function toolMarks(asset: Asset) {
  const w = asset.width;
  const h = asset.height;
  return `
    <g opacity="0.86">
      <rect x="${w * 0.1}" y="${h * 0.18}" width="${w * 0.18}" height="16" rx="8" fill="${asset.accent}"/>
      <rect x="${w * 0.78}" y="${h * 0.21}" width="${w * 0.12}" height="14" rx="7" fill="#e2e8f0"/>
      <path d="M${w * 0.82} ${h * 0.38} l${w * 0.08} ${h * 0.08}" stroke="${asset.accent}" stroke-width="18" stroke-linecap="round"/>
      <path d="M${w * 0.81} ${h * 0.39} l${w * 0.08} ${h * 0.08}" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
    </g>
  `;
}

function svg(asset: Asset) {
  const w = asset.width;
  const h = asset.height;
  let scene = "";

  if (asset.scene === "hero" || asset.scene === "og") {
    scene = `${carBody(asset)}${tire(w * 0.28, h * 0.69, Math.min(w, h) * 0.1, asset.accent)}${tire(w * 0.7, h * 0.69, Math.min(w, h) * 0.1, asset.accent)}${toolMarks(asset)}`;
  }
  if (asset.scene === "tire") {
    scene = `${tire(w * 0.36, h * 0.55, h * 0.28, asset.accent)}${tire(w * 0.62, h * 0.55, h * 0.23, asset.secondary)}${toolMarks(asset)}`;
  }
  if (asset.scene === "lift") {
    scene = `${carBody(asset, true)}${toolMarks(asset)}`;
  }
  if (asset.scene === "brake") {
    scene = `${brakeDisc(asset)}${toolMarks(asset)}`;
  }
  if (asset.scene === "wheel") {
    scene = `${tire(w * 0.5, h * 0.55, h * 0.28, asset.accent)}<path d="M${w * 0.18} ${h * 0.22} C${w * 0.28} ${h * 0.1}, ${w * 0.42} ${h * 0.13}, ${w * 0.5} ${h * 0.2}" fill="none" stroke="${asset.secondary}" stroke-width="16" stroke-linecap="round"/>${toolMarks(asset)}`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">${baseDefs(asset)}${scene}</svg>`;
}

async function main() {
  await mkdir(outDir, { recursive: true });

  for (const asset of assets) {
    const input = Buffer.from(svg(asset));
    await sharp(input)
      .resize(asset.width, asset.height)
      .webp({ quality: 88 })
      .toFile(path.join(outDir, `${asset.name}.webp`));
    await sharp(input)
      .resize(asset.width, asset.height)
      .avif({ quality: 62 })
      .toFile(path.join(outDir, `${asset.name}.avif`));
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
