import { run } from '../lib/run.ts';

type Color = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';
const POSITIONS: Record<Color, number> = { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6 };
const MAX_DISTANCE = Object.keys(POSITIONS).length;

function getRelativeDistance(from: Color, to: Color): number {
    const diff = POSITIONS[to] - POSITIONS[from];

    return diff ? (diff + MAX_DISTANCE) % MAX_DISTANCE : MAX_DISTANCE;
}

function part1(input: string): number {
    let distance = 0;
    let currColor: Color = 'r';
    for (const color of [...input.trim()] as Color[]) {
        distance += getRelativeDistance(currColor, color);
        currColor = color;
    }

    return distance;
}

function getNextColor(from: Color, counts: Record<Color, number>): Color {
    let next: Color | undefined;
    for (const color of Object.keys(counts) as Color[]) {
        if (counts[color] === 0) continue;
        if (!next || getRelativeDistance(from, color) > getRelativeDistance(from, next)) {
            next = color;
        }
    }
    if (!next) throw new Error('No colors left');

    return next;
}

function part2(input: string): number {
    let rearranged = '';
    const colors = [...input.trim()] as Color[];
    let currColor: Color = 'r';
    const counts: Record<Color, number> = { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 };
    for (const color of colors) {
        counts[color]++;
    }

    for (const _ of colors) {
        const next = getNextColor(currColor, counts);
        counts[next]--;
        rearranged += next;
        currColor = next;
    }

    return part1(rearranged);
}

run(import.meta.dirname, [
    { solve: part1, example: 23 },
    { solve: part2, example: 103 },
]);
