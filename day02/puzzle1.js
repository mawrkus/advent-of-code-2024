import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function solve(input) {
  let output = 0;

  for (const line of input) {
    let last = line[0];
    let safe = true;
    const inc = Math.sign(line[1] - line[0]);

    for (let i = 1; i < line.length; i += 1) {
      const diff = (line[i] - last) * inc;

      if (diff < 1 || diff > 3) {
        safe = false;
        break;
      }

      last = line[i];
    }

    if (safe) {
      output += 1;
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
