import { run } from '../lib/run.ts';

/** Presses each button in order, starting with `input` on the display, and returns the display. */
function process(input: number, buttons: string[], capped: boolean = false): number {
    let display = input;
    for (const button of buttons) {
        const buffer = display;
        const label = button.slice(1, -1);
        if (label === 'oct') {
            display = Number(display.toString(8));
        } else if (label === 'bksp') {
            display = Math.trunc(display / 10);
        } else if (label.startsWith('*')) {
            display *= Number(label.slice(1));
        } else if (label.startsWith('/')) {
            display = Math.floor(display / Number(label.slice(1)));
        } else if (label.includes('->')) {
            const [from, to] = label.split('->');
            display = Number(String(display).replaceAll(from, to));
        } else {
            display = display === 0 ? Number(label) : Number(`${display}${label}`);
        }

        if (display.toString().length > 4 && capped) {
            return buffer;
        }
    }

    return display;
}

function* sequences<T>(items: T[], maxLength: number): Generator<T[]> {
    yield [];
    if (maxLength === 0) {
        return;
    }
    for (const item of items) {
        for (const rest of sequences(items, maxLength - 1)) {
            yield [item, ...rest];
        }
    }
}

function part1(input: string): number | undefined {
    const buttons = input.split(' ');
    const counts = new Set<number>();
    for (const presses of sequences(buttons, 3)) {
        counts.add(process(0, presses));
    }

    return [...counts].reduce((acc, v) => acc + v, 0);
}

function part2(input: string): number | undefined {
    const buttons = input.split(' ');
    const counts = new Set<number>([0]);
    let currVals = [0];
    while (currVals.length) {
        const list: number[] = [];
        for (const currVal of currVals) {
            for (const button of buttons) {
                const res = process(currVal, [button], true);
                if (!counts.has(res)) {
                    counts.add(res);
                    list.push(res);
                }
            }
        }
        currVals = list;
    }

    return [...counts].reduce((acc, v) => acc + v, 0);
}

run(import.meta.dirname, [
    { solve: part1, example: 4268 },
    { solve: part2, example: 35332647 },
]);
