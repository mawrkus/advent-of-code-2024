import { displayMap, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const DIRS = [
  [-1, -1],
  [-1, +1],
  [-1, 0],
  [0, +1],
  [0, -1],
  [+1, +1],
  [+1, 0],
  [+1, -1],
];

const STRING = 'XMAS';

function solve(input) {
  let output = 0;
  const highlights = new Map();

  for (let y = 0; y < input.length; y += 1) {
    for (let x = 0; x < input[y].length; x += 1) {
      if (input[y][x] != 'X') {
        continue;
      }

      for (const [incX, incY] of DIRS) {
        let p = 0;
        let newX = x;
        let newY = y;
        const h = [[x, y]];

        do {
          p += 1;
          newX += incY;
          newY += incX;
          h.push([newX, newY]);
        } while (p < STRING.length && input[newY]?.[newX] === STRING[p]);

        if (p === STRING.length) {
          h.pop();

          for (const pos of h) {
            highlights.set(String(pos), true);
          }

          output += 1;
        }
      }
    }
  }

  // displayMap(input, highlights);

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
