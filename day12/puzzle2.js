import { displayMap, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const H_DIRS = [
  ['>', [+1, 0]],
  ['v', [0, +1]],
  ['<', [-1, 0]],
  ['^', [0, -1]],
];

function countSides(lines) {
  let sidesCount = 0;

  for (const [, line] of lines) {
    for (const [, set] of line) {
      sidesCount += 1;

      const values = Array.from(set).sort((a, b) => a - b);
      let prev = values[0];

      for (let i = 1; i < values.length; i += 1) {
        if (values[i] !== prev + 1) {
          sidesCount += 1;
        }

        prev = values[i];
      }
    }
  }

  return sidesCount;
}

function explore(map, startPos, visited) {
  const todos = [startPos];
  const symbol = map[startPos[1]][startPos[0]];
  const marked = new Map([[String(startPos), symbol]]);
  const sides = {
    h: new Map(),
    v: new Map(),
  };

  let area = 0;

  while (todos.length) {
    const pos = todos.shift();

    visited.set(String(pos), symbol);
    area += 1;

    for (const [dirSymbol, [incX, incY]] of H_DIRS) {
      const nextPos = [pos[0] + incX, pos[1] + incY];
      const nextSymbol = map[nextPos[1]]?.[nextPos[0]];

      if (nextSymbol !== symbol) {
        const whichSide = dirSymbol === '^' || dirSymbol === 'v' ? 'h' : 'v';
        const lineIndex = whichSide === 'h' ? 1 : 0;
        const edgeIndex = lineIndex === 1 ? 0 : 1;

        const line = sides[whichSide].get(pos[lineIndex]) || new Map();
        const edges = line.get(nextPos[lineIndex]) || new Set();

        line.set(nextPos[lineIndex], edges.add(nextPos[edgeIndex]));

        sides[whichSide].set(pos[lineIndex], line);

        continue;
      }

      if (visited.has(String(nextPos)) || marked.has(String(nextPos))) {
        continue;
      }

      todos.push(nextPos);
      marked.set(String(nextPos), symbol);
    }
  }

  const sidesCount = countSides(sides.h) + countSides(sides.v);

  return [area, sidesCount, marked];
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

      const [area, sidesCount, marked] = explore(map, pos, visited);

      output += area * sidesCount;

      // displayMap(map, marked);

      console.log(
        '%s => area=%d x sides=%d =',
        map[y][x],
        area,
        sidesCount,
        area * sidesCount
      );
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
