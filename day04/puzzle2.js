import { displayMap, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function solve(input) {
  let output = 0;
  const highlights = new Map();

  for (let y = 0; y < input.length; y += 1) {
    for (let x = 0; x < input[y].length; x += 1) {
      if (input[y + 1]?.[x + 1] != 'A') {
        continue;
      }

      if (
        !(
          (input[y]?.[x] === 'M' && input[y + 2]?.[x + 2] === 'S') ||
          (input[y]?.[x] === 'S' && input[y + 2]?.[x + 2] === 'M')
        )
      ) {
        continue;
      }

      if (
        !(
          (input[y + 2]?.[x] === 'M' && input[y]?.[x + 2] === 'S') ||
          (input[y + 2]?.[x] === 'S' && input[y]?.[x + 2] === 'M')
        )
      ) {
        continue;
      }

      highlights.set(highlights.set(String([x, y]), true));
      highlights.set(highlights.set(String([x + 2, y]), true));
      highlights.set(highlights.set(String([x + 1, y + 1]), true));
      highlights.set(highlights.set(String([x, y + 2]), true));
      highlights.set(highlights.set(String([x + 2, y + 2]), true));

      output += 1;
    }
  }

  displayMap(input, highlights);

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
