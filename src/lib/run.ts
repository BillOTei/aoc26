import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

type Answer = string | number | bigint | undefined;

interface Part {
  solve: (input: string) => Answer;
  /** Expected answer for example.txt, checked when set. */
  example?: Answer;
}

/** Runs each part against example.txt, then input.txt, from the given day's folder. */
export function run(dir: string, parts: Part[]): void {
  for (const file of ["example.txt", "input.txt"]) {
    const path = join(dir, file);
    const input = existsSync(path) ? readFileSync(path, "utf8").replace(/\n+$/, "") : "";
    console.log(`\n${file}`);
    if (input === "") {
      console.log("  (missing or empty)");
      continue;
    }

    parts.forEach(({ solve, example }, index) => {
      const start = performance.now();
      const answer = solve(input);
      const duration = (performance.now() - start).toFixed(1);
      const check = file === "example.txt" ? checkExample(answer, example) : "";
      console.log(`  Part ${index + 1}: ${answer ?? "not solved yet"}${check} (${duration} ms)`);
    });
  }
}

function checkExample(answer: Answer, expected: Answer): string {
  if (answer === undefined || expected === undefined) {
    return "";
  }

  return String(answer) === String(expected) ? " [OK]" : ` [WRONG, expected ${expected}]`;
}
