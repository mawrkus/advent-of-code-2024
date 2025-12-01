import { parseInput } from './parseInput.js';
// import textInput from './sample2.js';
import textInput from './input.js';

function solve(input) {
  let output = 0;

  const matches = input.matchAll(/(mul\((\d+),(\d+)\)|do\(\)|don't\(\))/g);
  let enabled = true;

  for (const match of matches) {
    const [_, instruction, n1, n2] = match;

    if (instruction === 'do()') {
      enabled = true;
      continue;
    }

    if (instruction === "don't()") {
      enabled = false;
      continue;
    }

    if (enabled) {
      output += Number(n1) * Number(n2);
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
