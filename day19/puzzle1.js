// import textInput from './sample.js';
import textInput from './input.js';
import { parseInput } from './parseInput.js';

function match(design, patterns, index = 0) {
  if (index === design.length) {
    return true;
  }

  for (const pattern of patterns) {
    if (design.substring(index, index + pattern.length) === pattern) {
      if (match(design, patterns, index + pattern.length)) {
        return true;
      }
    }
  }

  return false;
}

function solve(input) {
  let output = 0;

  const [designs, patterns] = input;

  for (const design of designs) {
    if (match(design, patterns)) {
      output += 1;
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
