import { displayMap, displayShortestPath, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';
import { DIRS } from '../helpers/dirs.js';

function findShortestPath(map, startPos, endPos) {
  let current = {
    pos: [...startPos],
    path: [[...startPos]],
    cost: 0,
    tentativeCost: 0,
  };

  const visited = new Map();
  const neighbours = new Map();
  const priorityQueue = new Map();

  while (current.pos[0] !== endPos[0] || current.pos[1] !== endPos[1]) {
    visited.set(String(current.pos), 'x');

    for (let nextDir = 0; nextDir < 4; nextDir += 1) {
      const [incX, incY] = DIRS[nextDir][1];
      const nextPos = [current.pos[0] + incX, current.pos[1] + incY];
      const nextKey = String(nextPos);

      if (map[nextPos[1]][nextPos[0]] === '#' || visited.has(nextKey)) {
        continue;
      }

      if (!neighbours.has(nextKey)) {
        neighbours.set(nextKey, {
          path: current.path.concat([nextPos]),
          pos: nextPos,
          cost: 1,
          tentativeCost: Number.POSITIVE_INFINITY,
        });
      }

      const neighbour = neighbours.get(nextKey);
      const tentativeCost = current.tentativeCost + neighbour.cost;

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

  return {
    length: current.tentativeCost,
    path: current.path,
    visited,
  };
}

function findPassthroughs(map, shortestPos) {
  const passthroughs = [];
  const [x, y] = shortestPos;

  for (const [, [incX, incY]] of DIRS) {
    let newPos = [x + incX, y + incY];

    if (map[newPos[1]]?.[newPos[0]] === '#') {
      newPos = [x + incX + incX, y + incY + incY];

      if (['.', 'E'].includes(map[newPos[1]]?.[newPos[0]])) {
        passthroughs.push(newPos);
      }
    }
  }

  return passthroughs;
}

async function solve(input) {
  let output = 0;

  const [map, startPos, endPos] = input;

  displayMap(map);

  const shortest = findShortestPath(map, startPos, endPos);

  console.log('shortest path =', shortest.length);
  displayShortestPath(map, shortest.path);

  const pathLookup = new Map(shortest.path.map((pos, n) => [String(pos), n]));
  const stats = new Map();

  for (let index = 0; index < shortest.length; index += 1) {
    const shortestPos = shortest.path[index];

    for (const newPos of findPassthroughs(map, shortestPos)) {
      const diff = pathLookup.get(String(newPos)) - index - 2; // removing 2 cheat steps ;)

      if (diff > 0) {
        stats.set(diff, (stats.get(diff) || 0) + 1);
      }
    }
  }

  for (const [diff, count] of Array.from(stats).sort((a, b) => a[0] - b[0])) {
    console.log('%d cheats save %d picoseconds', count, diff);
  }

  console.log();

  for (const [diff, count] of Array.from(stats).sort((a, b) => b[0] - a[0])) {
    if (diff >= 100) {
      output += count;
    } else {
      break;
    }
  }

  return output;
}

const output = await solve(parseInput(textInput));

console.log('→', output);
