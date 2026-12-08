import { CanvasTexture, SRGBColorSpace } from "three";

const C = {
  ink: "#16181d",
  ink2: "#2a2d35",
  cobalt: "#4f46e5",
  cobaltSoft: "#e4e2fc",
  amber: "#e8a33d",
  line: "#e6e5e1",
  white: "#ffffff",
};

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

const cache = new Map<string, CanvasTexture>();

/** Small hand-drawn "screens" for each layer's top face. Drawn once, cached. */
export function layerTexture(kind: "data" | "api" | "interface" | "delivery") {
  const hit = cache.get(kind);
  if (hit) return hit;
  const S = 512;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const ctx = cv.getContext("2d")!;

  if (kind === "data") {
    ctx.fillStyle = C.ink2;
    ctx.fillRect(0, 0, S, S);
    // table grid
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 2;
    for (let i = 0; i <= 8; i++) {
      const y = 48 + i * 52;
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(S - 40, y);
      ctx.stroke();
    }
    [40, 150, 300, S - 40].forEach((x) => {
      ctx.beginPath();
      ctx.moveTo(x, 48);
      ctx.lineTo(x, 48 + 8 * 52);
      ctx.stroke();
    });
    // cells
    for (let r = 0; r < 8; r++) {
      ctx.fillStyle = r === 0 ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.22)";
      rr(ctx, 58, 64 + r * 52, 60 + ((r * 37) % 30), 18, 9);
      ctx.fill();
      rr(ctx, 168, 64 + r * 52, 90 + ((r * 53) % 40), 18, 9);
      ctx.fill();
      ctx.fillStyle = r % 3 === 1 ? C.cobalt : "rgba(255,255,255,0.22)";
      rr(ctx, 318, 64 + r * 52, 110 + ((r * 29) % 40), 18, 9);
      ctx.fill();
    }
  }

  if (kind === "api") {
    ctx.fillStyle = C.cobalt;
    ctx.fillRect(0, 0, S, S);
    const methods = [C.amber, C.white, C.white, C.amber, C.white, C.white];
    for (let i = 0; i < 6; i++) {
      const y = 60 + i * 68;
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      rr(ctx, 40, y, S - 80, 48, 14);
      ctx.fill();
      ctx.fillStyle = methods[i];
      rr(ctx, 56, y + 14, 58, 20, 10);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      rr(ctx, 130, y + 16, 120 + ((i * 47) % 140), 16, 8);
      ctx.fill();
    }
  }

  if (kind === "interface") {
    ctx.fillStyle = C.white;
    ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = C.ink;
    ctx.fillRect(0, 0, 96, S);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i === 1 ? C.cobalt : "rgba(255,255,255,0.25)";
      rr(ctx, 24, 60 + i * 44, 48, 16, 8);
      ctx.fill();
    }
    // stat tiles
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = "#f2f4f8";
      rr(ctx, 124 + i * 124, 40, 108, 84, 14);
      ctx.fill();
      ctx.fillStyle = i === 0 ? C.cobalt : C.ink;
      rr(ctx, 140 + i * 124, 84, 50, 22, 6);
      ctx.fill();
    }
    // bar chart
    const bars = [0.4, 0.62, 0.5, 0.78, 0.66, 0.9, 0.72];
    bars.forEach((b, i) => {
      ctx.fillStyle = i === 5 ? C.cobalt : C.cobaltSoft;
      const h = b * 200;
      rr(ctx, 132 + i * 50, 360 - h, 32, h, 8);
      ctx.fill();
    });
    ctx.fillStyle = "#f2f4f8";
    rr(ctx, 124, 390, 356, 80, 14);
    ctx.fill();
  }

  if (kind === "delivery") {
    ctx.clearRect(0, 0, S, S);
    // pipeline: build -> test -> deploy -> live
    const pts = [
      [110, 170],
      [256, 170],
      [402, 170],
      [402, 342],
    ];
    ctx.strokeStyle = C.cobalt;
    ctx.lineWidth = 10;
    ctx.setLineDash([24, 16]);
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineTo(110, 342);
    ctx.stroke();
    ctx.setLineDash([]);
    pts.concat([[110, 342]]).forEach(([x, y], i) => {
      ctx.fillStyle = i === 4 ? C.amber : C.cobalt;
      ctx.beginPath();
      ctx.arc(x, y, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = C.white;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(x - 13, y + 1);
      ctx.lineTo(x - 3, y + 11);
      ctx.lineTo(x + 15, y - 10);
      ctx.stroke();
    });
  }

  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  cache.set(kind, tex);
  return tex;
}
