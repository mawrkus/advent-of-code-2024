import { displayMap, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';
import { DIRS, wrapDir } from './helpers/dirs.js';

function findShortestPath(map, startPos, endPos) {
  let current = {
    pos: startPos,
    dir: 0,
    cost: 0,
    tentativeCost: 0,
    path: [],
    visited: new Map(),
  };

  const neighbours = new Map();
  const priorityQueue = new Map();

  while (
    current &&
    (current.pos[0] !== endPos[0] || current.pos[1] !== endPos[1])
  ) {
    current.visited.set(String([current.pos]), DIRS[current.dir][0]);

    for (const incDir of [-1, 0, +1]) {
      const nextDir = wrapDir(current.dir + incDir);
      const [, [incX, incY]] = DIRS[nextDir];
      const nextPos = [current.pos[0] + incX, current.pos[1] + incY];
      const nextKey = String(nextPos);

      if (map[nextPos[1]][nextPos[0]] === '#' || current.visited.has(nextKey)) {
        continue;
      }

      if (!neighbours.has(nextKey)) {
        neighbours.set(nextKey, {
          pos: nextPos,
          cost: 1,
          tentativeCost: Number.POSITIVE_INFINITY,
          dir: nextDir,
          path: current.path.concat([current.pos]),
          visited: new Map(current.visited),
        });
      }

      const neighbour = neighbours.get(nextKey);

      const tentativeCost =
        current.tentativeCost +
        neighbour.cost +
        (current.dir !== nextDir ? 1000 : 0);

      if (tentativeCost < neighbour.tentativeCost) {
        neighbour.tentativeCost = tentativeCost;
        priorityQueue.set(nextKey, neighbour);
      }
    }

    priorityQueue.delete(String(current.pos));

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

  if (current) {
    current.path.push(endPos);
  }

  return current;
}

function solve(input) {
  let output = 0;

  const [map, startPos, endPos] = input;

  displayMap(map);

  const endNode = findShortestPath(map, startPos, endPos);
  displayMap(map, endNode.visited);

  output = endNode.tentativeCost;

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
