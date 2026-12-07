import { run } from '../lib/run.ts';

/**
 * Length of the shortest instruction list that, repeated, prints the barcode. A length p works
 * when each column (positions j, j + p, j + 2p, ...) holds at most one known color; '?' matches
 * anything. Every barcode fits a list as long as itself.
 */
function shortest(barcode: string): number {
    for (let p = 1; p < barcode.length; p++) {
        let fits = true;
        for (let j = 0; j < p && fits; j++) {
            let color = '';
            for (let i = j; i < barcode.length && fits; i += p) {
                if (barcode[i] === '?') {
                    continue;
                }
                if (color === '') {
                    color = barcode[i];
                } else if (barcode[i] !== color) {
                    fits = false;
                }
            }
        }
        if (fits) {
            return p;
        }
    }

    return barcode.length;
}

function part1(input: string): number {
    let total = 0;
    for (const barcode of input.split('\n')) {
        total += shortest(barcode);
    }

    return total;
}

function part2(input: string): number {
    return shortest(input.replaceAll('\n', ''));
}

run(import.meta.dirname, [
    { solve: part1, example: 16 },
    { solve: part2, example: undefined },
]);
