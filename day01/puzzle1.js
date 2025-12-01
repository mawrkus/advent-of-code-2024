import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function solve(input) {
  let output = 0;

  const l1 = input.map((p) => p[0]).sort();
  const l2 = input.map((p) => p[1]).sort();

  for (let i = 0; i < l1.length; i += 1) {
    output += Math.abs(l2[i] - l1[i]);
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
