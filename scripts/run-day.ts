import { existsSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { dayFolder } from "./day-folder.ts";

const solution = join(dayFolder(), "solution.ts");
if (!existsSync(solution)) {
  console.error(`${solution} does not exist, create it with: pnpm new <day>`);
  process.exit(1);
}

await import(pathToFileURL(solution).href);
