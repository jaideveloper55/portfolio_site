#!/usr/bin/env node
/**
 * Generates the portfolio's three 3D models with Meshy, optimises them for the web,
 * drops them in /public/models and switches them on in src/lib/models.ts.
 *
 *   node scripts/generate-models.mjs            # all three
 *   node scripts/generate-models.mjs blocks     # just one (workstation | blocks | paperPlane)
 *
 * Needs Node 22.12+. Uses the Meshy CLI 0.4.0 (downloaded on first run) and signs in through
 * your browser the first time. Generation spends Meshy credits; the script shows the
 * estimate and asks before it starts.
 */
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readFileSync, renameSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { createInterface } from "node:readline/promises";

const ROOT = resolve(import.meta.dirname, "..");
const WORKSPACE = ROOT;
const PROJECT_ROOT = resolve(ROOT, "meshy_output");
const MODELS_TS = resolve(ROOT, "src/lib/models.ts");
const FLAGS = ["--output-schema", "v1", "--format", "json", "--no-update-check"];

const MODELS = {
  workstation: {
    file: "workstation.glb",
    prompt:
      "Stylized minimal developer desk: white rounded desk, dark navy monitor showing a bright blue analytics dashboard, light grey keyboard, cobalt blue coffee mug, small green plant in an amber pot. Clean product-render style, smooth rounded edges, isolated object.",
  },
  blocks: {
    file: "blocks.glb",
    prompt:
      "Four chunky rounded building blocks stacked playfully: a dark navy cube, a cobalt blue block, a white rectangular block, and a small amber cube on top. Glossy plastic, soft rounded edges, minimal 3D icon style, isolated object.",
  },
  paperPlane: {
    file: "paper-plane.glb",
    prompt:
      "A crisp white folded paper airplane in flight, clean geometric folds, thin cobalt blue stripe along the wing edges, minimal 3D icon style, isolated object.",
  },
};

// ---------- helpers ----------
function meshyCmd() {
  const v = spawnSync("meshy", ["--version"], { encoding: "utf8" });
  if (v.status === 0 && v.stdout.includes("0.4.0")) return ["meshy"];
  return ["npm", "exec", "--yes", "--package=meshy-cli@0.4.0", "--", "meshy"];
}
const RUNNER = meshyCmd();

function meshy(args, { allowFail = false } = {}) {
  const [cmd, ...pre] = RUNNER;
  const r = spawnSync(cmd, [...pre, ...args], { encoding: "utf8", cwd: ROOT, shell: process.platform === "win32" });
  const out = r.stdout.trim();
  let json = null;
  try {
    json = JSON.parse(out.slice(out.indexOf("{")));
  } catch {}
  if (r.status !== 0 && !allowFail) {
    console.error(r.stderr || out);
    throw new Error(`meshy ${args.slice(0, 2).join(" ")} failed (exit ${r.status})`);
  }
  return { code: r.status, json, raw: out };
}

const pick = (obj, ...paths) => {
  for (const p of paths) {
    const v = p.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
    if (v != null) return v;
  }
  return null;
};

function runInteractive(args) {
  const [cmd, ...pre] = RUNNER;
  return new Promise((res) => {
    const child = spawn(cmd, [...pre, ...args], { stdio: "inherit", cwd: ROOT, shell: process.platform === "win32" });
    child.on("exit", (code) => res(code));
  });
}

// ---------- 1. sign in ----------
async function ensureAuth() {
  const s = meshy(["auth", "status", "--format", "json", "--no-update-check"], { allowFail: true });
  if (s.json?.authenticated && s.json?.verified) return;
  if (s.json?.authenticated && !s.json?.verified) {
    throw new Error("Meshy has a saved login but could not verify it (often a network issue). Run `meshy auth status` to see why.");
  }
  console.log("\nSign in to Meshy: open the link below, sign in, and enter the code.\n");
  const code = await runInteractive(["auth", "login", "--device", "--format", "json", "--no-update-check"]);
  const again = meshy(["auth", "status", "--format", "json", "--no-update-check"], { allowFail: true });
  if (code !== 0 || !again.json?.verified) throw new Error("Meshy sign-in did not complete. Run the script again for a fresh code.");
}

// ---------- 2. estimate and confirm ----------
async function confirmCost(keys) {
  const est = meshy(["make", MODELS[keys[0]].prompt, "--dry-run", ...FLAGS], { allowFail: true });
  const per = pick(est.json, "result.estimated_credits", "estimated_credits");
  const bal = meshy(["balance", ...FLAGS], { allowFail: true });
  const balance = pick(bal.json, "result.balance", "result.credits", "balance");
  console.log(`\nModels to generate: ${keys.join(", ")}`);
  console.log(per != null ? `Meshy's estimate: about ${per} credits each, ${per * keys.length} in total.` : "Meshy did not return an estimate; see https://docs.meshy.ai/en/api/pricing");
  if (balance != null) console.log(`Your balance: ${balance} credits.`);
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const ans = (await rl.question("Start generating? (y/N) ")).trim().toLowerCase();
  rl.close();
  if (ans !== "y" && ans !== "yes") {
    console.log("Stopped. Nothing was spent.");
    process.exit(0);
  }
}

// ---------- 3. generate one model ----------
async function generate(key) {
  const m = MODELS[key];
  console.log(`\n[${key}] Submitting preview (geometry)…`);
  const pv = meshy(["text-to-3d", "create", "--mode", "preview", "--prompt", m.prompt, "--target-formats", "glb", "--async", ...FLAGS]);
  const previewId = pick(pv.json, "result.submission.task_id", "result.task_id");
  if (!previewId) throw new Error(`[${key}] no task id returned:\n${pv.raw}`);

  const init = meshy([
    "project", "init", "--root", PROJECT_ROOT, "--name", key, "--task-id", previewId, "--task-type", "text-to-3d",
    "--workspace", WORKSPACE, ...FLAGS,
  ]);
  const projectDir = pick(init.json, "result.project_dir");
  console.log(`[${key}] Preview ${previewId} running. This usually takes a few minutes…`);
  meshy(["text-to-3d", "wait", previewId, "--timeout", "900", "--project", projectDir, "--stage", "preview", "--workspace", WORKSPACE, ...FLAGS]);

  console.log(`[${key}] Submitting refine (textures)…`);
  const rf = meshy([
    "text-to-3d", "create", "--mode", "refine", "--preview-task-id", previewId, "--enable-pbr", "true",
    "--target-formats", "glb", "--async", "--project", projectDir, "--stage", "refine", "--workspace", WORKSPACE, ...FLAGS,
  ]);
  const refineId = pick(rf.json, "result.submission.task_id", "result.task_id");
  console.log(`[${key}] Refine ${refineId} running…`);
  const done = meshy(["text-to-3d", "wait", refineId, "--timeout", "900", "--project", projectDir, "--stage", "refine", "--workspace", WORKSPACE, ...FLAGS]);
  const spent = pick(done.json, "result.task.consumed_credits", "result.consumed_credits");

  const raw = resolve(PROJECT_ROOT, `${key}-raw.glb`);
  meshy([
    "download", "--task-json", resolve(projectDir, `task_${refineId}.json`), "--model-format", "glb", "--output", raw,
    "--overwrite", "--project", projectDir, "--stage", "delivered", "--workspace", WORKSPACE, ...FLAGS,
  ]);
  meshy([
    "download", "--task-json", resolve(projectDir, `task_${refineId}.json`), "--asset", "thumbnail.primary",
    "--output", resolve(PROJECT_ROOT, `${key}-preview.png`), "--overwrite", "--project", projectDir, "--stage", "delivered",
    "--workspace", WORKSPACE, ...FLAGS,
  ], { allowFail: true });

  // Web-optimise: meshopt geometry + webp textures at 1024px (often 10x smaller). Free and local.
  const out = resolve(ROOT, "public/models", m.file);
  mkdirSync(resolve(ROOT, "public/models"), { recursive: true });
  console.log(`[${key}] Optimising for the web…`);
  const opt = spawnSync(
    "npx",
    ["--yes", "@gltf-transform/cli@4", "optimize", raw, out, "--compress", "meshopt", "--texture-compress", "webp", "--texture-size", "1024"],
    { stdio: "inherit", cwd: ROOT, shell: process.platform === "win32" },
  );
  if (opt.status !== 0) {
    console.warn(`[${key}] Optimisation failed; using the original file.`);
    renameSync(raw, out);
  }
  console.log(`[${key}] Saved public/models/${m.file}${spent != null ? ` (${spent} credits)` : ""}. Preview image: meshy_output/${key}-preview.png`);
  return key;
}

function markReady(keys) {
  let src = readFileSync(MODELS_TS, "utf8");
  for (const k of keys) {
    src = src.replace(new RegExp(`(${k}: \\{[^}]*ready: )false`), "$1true");
  }
  writeFileSync(MODELS_TS, src);
}

// ---------- run ----------
const wanted = process.argv.slice(2).filter((a) => a in MODELS);
const keys = wanted.length ? wanted : Object.keys(MODELS);
if (!existsSync(MODELS_TS)) throw new Error("Run this from the portfolio project.");

await ensureAuth();
await confirmCost(keys);
const ok = [];
for (const k of keys) {
  try {
    ok.push(await generate(k));
  } catch (e) {
    console.error(`\n[${k}] ${e.message}\nTasks keep running on Meshy's side; run \`meshy project show --project meshy_output/${k}\` to recover.`);
  }
}
if (ok.length) {
  markReady(ok);
  console.log(`\nDone: ${ok.join(", ")} switched on in src/lib/models.ts. Run \`npm run dev\` to see them.`);
}
