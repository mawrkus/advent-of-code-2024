import { displayMap, parseInput } from './parseInput.js';
// import textInput, { SIZE, END, FALLING_COUNT } from './sample.js';
import textInput, { SIZE, END, FALLING_COUNT } from './input.js';

const DIRS = [
  [+1, 0],
  [0, +1],
  [-1, 0],
  [0, -1],
];

function findCutoffLine(corrupted, pos) {
  let found = null;

  const edges = { right: false, bottom: false, left: false, top: false };
  const visited = new Map();
  const todo = [pos];

  while (!found && todo.length) {
    const pos = todo.pop();
    visited.set(String(pos), 'x');

    if (pos[0] === 0) {
      edges.left = true;

      if (edges.right || edges.top) {
        found = pos;
        break;
      }
    } else if (pos[0] === SIZE - 1) {
      edges.right = true;

      if (edges.left || edges.bottom) {
        found = pos;
        break;
      }
    }

    if (pos[1] === 0) {
      edges.top = true;

      if (edges.bottom || edges.left) {
        found = pos;
        break;
      }
    } else if (pos[1] === SIZE - 1) {
      edges.bottom = true;

      if (edges.top || edges.right) {
        found = pos;
        break;
      }
    }

    for (const [incX, incY] of DIRS) {
      const nextPos = [pos[0] + incX, pos[1] + incY];

      if (!visited.has(String(nextPos)) && corrupted.has(String(nextPos))) {
        todo.push(nextPos);
      }
    }
  }

  return found;
}

function solve(input) {
  let output = 0;

  const corrupted = new Map();
  let i = 0;

  for (; i < FALLING_COUNT; i += 1) {
    const pos = [...input[i]];
    corrupted.set(String(pos), '#');
  }

  for (; i < input.length; i += 1) {
    const pos = [...input[i]];
    corrupted.set(String(pos), '#');

    const found = findCutoffLine(corrupted, pos);

    if (found) {
      console.log('Found byte at i=%d!', i);

      output = pos;
      break;
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
