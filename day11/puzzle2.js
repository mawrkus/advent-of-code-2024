import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function addStone(stonesLookup, stone, count) {
  const existingCount = stonesLookup.get(stone) || 0;
  stonesLookup.set(stone, existingCount + count);
}

function solve(input) {
  let output = 0;

  let stones = [...input];
  const TIMES = 75;

  let times = TIMES;
  let stonesLookup = new Map(stones.map((stone) => [stone, 1]));

  while (times > 0) {
    const newStones = [];

    for (const [stone, count] of stonesLookup) {
      if (stone === '0') {
        newStones.push(['1', count]);
        continue;
      }

      if (!(stone.length % 2)) {
        const midIndex = stone.length / 2;

        const left = String(Number(stone.slice(0, midIndex)));
        const right = String(Number(stone.slice(-midIndex)));

        newStones.push([left, count], [right, count]);
        continue;
      }

      newStones.push([String(Number(stone) * 2024), count]);
    }

    stonesLookup = new Map();

    for (const [stone, count] of newStones) {
      addStone(stonesLookup, stone, count);
    }

    console.log('%d) stonesLookup', TIMES - times + 1, stonesLookup);
    times -= 1;
  }

  for (const count of stonesLookup.values()) {
    output += count;
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
