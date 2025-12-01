import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function solve(input) {
  let output = 0;

  let stones = [...input];
  const TIMES = 25;

  let times = TIMES;

  while (times > 0) {
    const newStones = [];

    for (const stone of stones) {
      if (stone === '0') {
        newStones.push('1');
        continue;
      }

      if (!(stone.length % 2)) {
        const midIndex = stone.length / 2;

        const left = String(Number(stone.slice(0, midIndex)));
        const right = String(Number(stone.slice(-midIndex)));

        newStones.push(left, right);
        continue;
      }

      newStones.push(String(Number(stone) * 2024));
    }

    stones = newStones;
    times -= 1;
  }

  output = stones.length;

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
