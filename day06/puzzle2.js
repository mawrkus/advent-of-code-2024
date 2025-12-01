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
      return { hasLoop: false, visited };
    }

    if (nextSymbol === '#') {
      dirInc = (dirInc + 1) % DIRS.length;
      [dir, dirSymbol] = DIRS[dirInc];
      continue;
    }

    pos = nextPos;

    if (visited.get(String(pos)) === dirSymbol) {
      return { hasLoop: true, visited };
    }

    visited.set(String(pos), dirSymbol);
  }
}

function solve(input) {
  let output = 0;

  const [map, guardPos] = input;
  const startPos = [...guardPos];

  displayMap(map, new Map([[String([startPos]), '^']]));

  const { visited } = move(map, startPos);

  visited.delete(String(startPos));

  for (const [pos] of visited) {
    const [x, y] = pos.split(',').map(Number);

    map[y][x] = '#';
    const { hasLoop } = move(map, startPos);
    map[y][x] = '.';

    if (hasLoop) {
      output += 1;
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
