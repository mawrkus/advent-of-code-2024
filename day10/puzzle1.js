import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const DIRS = [
  [0, +1],
  [-1, 0],
  [+1, 0],
  [0, -1],
];

function findHighestPositions(map, trailhead) {
  const positions = new Set();
  const candidates = [{ pos: [...trailhead], height: 0 }];

  do {
    const { pos, height } = candidates.shift();

    for (const [incX, incY] of DIRS) {
      const nextPos = [pos[0] + incX, pos[1] + incY];
      const nextHeight = map[nextPos[1]]?.[nextPos[0]];

      if (nextHeight === height + 1) {
        if (nextHeight < 9) {
          candidates.push({ pos: nextPos, height: nextHeight });
        } else {
          positions.add(String(nextPos));
        }
      }
    }
  } while (candidates.length > 0);

  return positions;
}

function score(map, trailhead) {
  console.log('trailhead', trailhead);

  const positions = findHighestPositions(map, trailhead);

  // console.log('highest positions', positions);
  console.log('score =', positions.size);

  return positions.size;
}

function solve(input) {
  let output = 0;

  const [map, trailheads] = input;

  for (const trailhead of trailheads) {
    output += score(map, trailhead);
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
