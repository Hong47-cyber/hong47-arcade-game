// NOVA DRIFT — hand-in helper.
//
// Node 22, standard library only. It gathers the finished game and the
// screenshots into the hand-in folder, then asks the kit's vendored
// dossier builder to describe them for the judge.

import { cp, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const folder = dirname(fileURLToPath(import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const caps = { game_path_max_bytes: 1000, game_max_bytes: 50331648, game_max_files: 993, screenshots: { max_bytes: 262144, max: 4 }, text_max_bytes: 163840 };

async function gather(): Promise<void> {
  await mkdir(target, { recursive: true });
  await cp(join(folder, "game"), join(target, "game"), { recursive: true });
  const shots = join(folder, "screenshots");
  if (existsSync(shots)) {
    await cp(shots, join(target, "screenshots"), { recursive: true });
  }
}

try {
  await gather();
  const text = buildDossier(target, caps);
  await writeFile(join(target, "dossier.json"), text);
  console.log("NOVA DRIFT handed in.");
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}
