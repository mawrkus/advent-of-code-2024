import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function solve(input) {
  let output = 0;

  const l1 = input.map((p) => p[0]);
  const l2 = input.map((p) => p[1]);

  const lookup = l2.reduce((acc, d) => {
    if (acc.has(d)) {
      acc.set(d, acc.get(d) + 1);
    } else {
      acc.set(d, 1);
    }

    return acc;
  }, new Map());

  for (let i = 0; i < l1.length; i += 1) {
    output += l1[i] * lookup.get(l1[i]) || 0;
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
