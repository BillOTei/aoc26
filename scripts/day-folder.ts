import { join } from "node:path";

export const srcDir = join(import.meta.dirname, "..", "src");

/** Resolves the day number given on the command line to its folder, e.g. 1 -> src/day01. */
export function dayFolder(): string {
  const day = process.argv[2] ?? "";
  if (!/^\d{1,2}$/.test(day) || Number(day) < 1 || Number(day) > 25) {
    console.error("Give a day number from 1 to 25, e.g. 1");
    process.exit(1);
  }

  return join(srcDir, `day${day.padStart(2, "0")}`);
}
