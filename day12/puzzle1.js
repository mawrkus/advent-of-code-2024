import { displayMap, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const H_DIRS = [
  [+1, 0],
  [0, +1],
  [-1, 0],
  [0, -1],
];

function explore(map, startPos, visited) {
  const todos = [startPos];
  const symbol = map[startPos[1]][startPos[0]];
  const marked = new Map([[String(startPos), symbol]]);

  let area = 0;
  let perimeter = 0;

  while (todos.length) {
    const pos = todos.shift();

    visited.set(String(pos), symbol);
    area += 1;

    for (const [incX, incY] of H_DIRS) {
      const nextPos = [pos[0] + incX, pos[1] + incY];
      const nextSymbol = map[nextPos[1]]?.[nextPos[0]];

      if (nextSymbol !== symbol) {
        perimeter += 1;
        continue;
      }

      if (visited.has(String(nextPos)) || marked.has(String(nextPos))) {
        continue;
      }

      todos.push(nextPos);
      marked.set(String(nextPos), symbol);
    }
  }

  return [area, perimeter, marked];
}

function solve(input) {
  let output = 0;

  const map = input;
  const visited = new Map();

  for (let y = 0; y < map.length; y += 1) {
    for (let x = 0; x < map[0].length; x += 1) {
      const pos = [x, y];

      if (visited.has(String(pos))) {
        continue;
      }

      const [area, perimeter, marked] = explore(map, pos, visited);

      output += area * perimeter;

      // displayMap(map, marked);
      console.log('%s => %d x %d', map[y][x], area, perimeter);
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
