import { run } from '../lib/run.ts';

/**
 * Counts squares whose four corners are trees. Each square is counted once, from the
 * corner where its side (dx, dy) has dx >= 1 and dy >= 0; the next side is that side
 * turned 90 degrees, (-dy, dx). Grid-aligned squares are the ones with dy = 0.
 */
function countSquares(input: string, rotated: boolean): number {
    const map = input.split('\n');
    const height = map.length;
    const width = map[0].length;
    const isTree = (x: number, y: number) => map[y]?.[x] === '#';
    let count = 0;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            if (!isTree(x, y)) {
                continue;
            }

            const maxDx = Math.min(width - 1 - x, height - 1 - y);
            for (let dx = 1; dx <= maxDx; dx++) {
                const maxDy = rotated ? Math.min(x, height - 1 - y - dx) : 0;
                for (let dy = 0; dy <= maxDy; dy++) {
                    if (
                        isTree(x + dx, y + dy) &&
                        isTree(x + dx - dy, y + dy + dx) &&
                        isTree(x - dy, y + dx)
                    ) {
                        count++;
                    }
                }
            }
        }
    }

    return count;
}

function part1(input: string): number {
    return countSquares(input, false);
}

function part2(input: string): number {
    return countSquares(input, true);
}

run(import.meta.dirname, [
    { solve: part1, example: 30 },
    { solve: part2, example: 50 },
]);
