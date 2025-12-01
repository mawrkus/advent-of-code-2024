import { displayMap, displayShortestPath, parseInput } from './parseInput.js';
// import textInput, { SIZE, END, FALLING_COUNT } from './sample.js';
import textInput, { SIZE, END, FALLING_COUNT, START } from './input.js';

const DIRS = [
  [+1, 0],
  [0, +1],
  [-1, 0],
  [0, -1],
];

function shortestPath(corrupted) {
  let current = {
    path: [[0, 0]],
    x: 0,
    y: 0,
    cost: 0,
    tentativeCost: 0,
  };

  const visited = new Set();
  const neighbours = new Map();
  const priorityQueue = new Map();

  while (current.x !== END[0] || current.y !== END[1]) {
    visited.add(String([current.x, current.y]));

    for (const [incX, incY] of DIRS) {
      const nextX = current.x + incX;
      const nextY = current.y + incY;
      const tentativePos = [nextX, nextY];
      const tentativeKey = String(tentativePos);

      if (
        nextX < 0 ||
        nextX >= SIZE ||
        nextY < 0 ||
        nextY >= SIZE ||
        corrupted.has(tentativeKey) ||
        visited.has(tentativeKey)
      ) {
        continue;
      }

      if (!neighbours.has(tentativeKey)) {
        neighbours.set(tentativeKey, {
          path: current.path.concat([tentativePos]),
          x: tentativePos[0],
          y: tentativePos[1],
          cost: 1,
          tentativeCost: Number.POSITIVE_INFINITY,
        });
      }

      const neighbour = neighbours.get(tentativeKey);
      const tentativeCost = current.tentativeCost + neighbour.cost;

      if (tentativeCost < neighbour.tentativeCost) {
        neighbour.tentativeCost = tentativeCost;
        priorityQueue.set(tentativeKey, neighbour);
      }
    }

    priorityQueue.delete(String([current.x, current.y]));

    let next;
    let smallestCost = Number.POSITIVE_INFINITY;

    for (const d of priorityQueue.values()) {
      if (d.tentativeCost < smallestCost) {
        smallestCost = d.tentativeCost;
        next = d;
      }
    }

    current = next;
  }

  console.log('Found! L=%d', current.path.length, current.path);
  displayShortestPath(START, END, current.path, corrupted, SIZE);

  return current.tentativeCost;
}

function solve(input) {
  let output = 0;

  const corrupted = new Map();

  for (let i = 0; i < FALLING_COUNT; i += 1) {
    const pos = [...input[i]];
    corrupted.set(String(pos), '#');
  }

  displayMap(corrupted, SIZE);

  output = shortestPath(corrupted);

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
