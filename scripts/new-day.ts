import { cpSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { dayFolder, srcDir } from "./day-folder.ts";

const target = dayFolder();
if (existsSync(target)) {
  console.error(`${target} already exists`);
  process.exit(1);
}

cpSync(join(srcDir, "template"), target, { recursive: true });
writeFileSync(join(target, "input.txt"), "");
console.log(`Created ${target}`);
