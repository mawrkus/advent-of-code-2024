import { parseInput } from './parseInput.js';
// import textInput from './sample1.js';
import textInput from './input.js';

function solve(input) {
  let output = 0;

  const matches = input.matchAll(/mul\((\d+),(\d+)\)/g);

  for (const match of matches) {
    const [, n1, n2] = match;
    output += Number(n1) * Number(n2);
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
