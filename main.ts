// Entry program for the "Send X to @hammsyyh_" bounty.
//
// The whole job of this program is to hand the house the post file:
// it copies POST.json out of the repository directory and into the
// output directory, unchanged. The house then reads the post itself
// from X and scores it on its public view count.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoDir, "POST.json"), join(outDir, "POST.json"));
console.log(`POST.json copied from ${repoDir} to ${outDir}`);
