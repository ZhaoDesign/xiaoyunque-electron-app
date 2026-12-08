"use strict";

const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "assets", "pixverse-capabilities");
fs.mkdirSync(outDir, { recursive: true });

for (const mode of ["video", "image"]) {
  const result = spawnSync("pixverse", ["capabilities", "create", mode, "--json"], {
    encoding: "utf8",
    timeout: 60_000,
    maxBuffer: 10 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`pixverse capabilities create ${mode} failed: ${(result.stderr || "").trim() || result.status}`);
  }
  const data = JSON.parse(result.stdout);
  if (!data.capability || !data.capability.models || !data.capability.default_model) {
    throw new Error(`pixverse ${mode} capabilities JSON is missing capability.models/default_model`);
  }
  fs.writeFileSync(path.join(outDir, `${mode}.json`), JSON.stringify(data, null, 2) + "\n");
  console.log(`${mode}: saved ${Object.keys(data.capability.models).length} CLI models`);
}
