# Advent of Code 2026

Solutions in TypeScript, run directly by Node with no build step.

## Setup

Requires Node 26 or later and pnpm.

```sh
nvm use
pnpm install
```

## Solving a day

1. Create the day's folder (skip this if it already exists):

   ```sh
   pnpm new 2
   ```

2. In `src/day02`, paste the puzzle's example into `example.txt` and your puzzle input into `input.txt`.
3. In `solution.ts`, write `part1` and `part2`, and set each part's `example` to the answer the puzzle gives for its example.
4. Run it:

   ```sh
   pnpm day 2
   ```

Each part runs on `example.txt`, then on `input.txt`. Empty or missing files are skipped. Example answers are marked `[OK]` or `[WRONG, expected …]` when `example` is set and the part returns an answer.

Both parts share the same `example.txt`.

To rerun when the code changes:

```sh
node --watch scripts/run-day.ts 2
```

This doesn't watch the `.txt` files.

## Type checking

Node doesn't check types when it runs the code, so check them separately:

```sh
pnpm typecheck
```

## Puzzle inputs

`input.txt` files are ignored by Git because Advent of Code asks people not to share their inputs. After a fresh clone, add your own to each day's folder.
