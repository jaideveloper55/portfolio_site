import { CanvasTexture, SRGBColorSpace } from "three";
import { isInkBrand, type Tech } from "@/lib/techStack";

const cache = new Map<string, CanvasTexture>();

/** A rounded app-icon tile with the brand mark, drawn once per theme. */
export function techSprite(t: Pick<Tech, "slug" | "hex" | "path">, dark: boolean) {
  const key = `${t.slug}-${dark ? "d" : "l"}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const S = 160;
  const pad = 18;
  const tile = S - pad * 2;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const ctx = cv.getContext("2d")!;

  // tile with a soft drop shadow
  ctx.shadowColor = dark ? "rgba(0,0,0,0.55)" : "rgba(22,24,29,0.16)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = dark ? "#1d1f25" : "#ffffff";
  ctx.beginPath();
  ctx.roundRect(pad, pad, tile, tile, 34);
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = dark ? "rgba(255,255,255,0.09)" : "rgba(22,24,29,0.08)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // brand mark (Simple Icons paths are drawn on a 24×24 grid)
  const icon = 62;
  ctx.save();
  ctx.translate(S / 2 - icon / 2, S / 2 - icon / 2);
  ctx.scale(icon / 24, icon / 24);
  ctx.fillStyle = isInkBrand(t.hex) ? (dark ? "#f1f1ef" : "#16181d") : t.hex;
  ctx.fill(new Path2D(t.path));
  ctx.restore();

  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  cache.set(key, tex);
  return tex;
}
