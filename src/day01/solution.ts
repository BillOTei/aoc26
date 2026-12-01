import { run } from "../lib/run.ts";

const THRESHOLD = 3;

function solve(input: string, compareSizes: (a: number, b: number) => number): number {
  const nums = input.split("\n").map(Number);
  const groups = Map.groupBy(nums, (n) => n);

  return [...groups]
    .sort(([, a], [, b]) => compareSizes(a.length, b.length))
    .slice(0, THRESHOLD)
    .reduce((acc, [id]) => acc * id, 1);
}

function part1(input: string): number {
  return solve(input, (a, b) => b - a); // most frequent first
}

function part2(input: string): number {
  return solve(input, (a, b) => a - b); // least frequent first
}

run(import.meta.dirname, [
  { solve: part1, example: 186276 },
  { solve: part2, example: 193050 },
]);
