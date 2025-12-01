import { displayMap, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const DIRS = [
  [[0, -1], '^'],
  [[+1, 0], '>'],
  [[0, +1], 'v'],
  [[-1, 0], '<'],
];

function move(map, startPos) {
  let pos = startPos;
  let dirInc = 0;
  let [dir, dirSymbol] = DIRS[dirInc];

  const visited = new Map([[String(pos), dirSymbol]]);

  while (true) {
    const nextPos = [pos[0] + dir[0], pos[1] + dir[1]];
    const nextSymbol = map[nextPos[1]]?.[nextPos[0]];

    if (nextSymbol === undefined) {
      console.log('end pos =', pos);
      return visited;
    }

    if (nextSymbol === '#') {
      dirInc = (dirInc + 1) % DIRS.length;
      [dir, dirSymbol] = DIRS[dirInc];
      continue;
    }

    pos = nextPos;
    visited.set(String(pos), dirSymbol);
  }
}

function solve(input) {
  let output = 0;

  const [map, guardPos] = input;

  const visited = move(map, [...guardPos]);

  output = visited.size;

  visited.set(String(guardPos), 'S');
  displayMap(map, visited);

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
