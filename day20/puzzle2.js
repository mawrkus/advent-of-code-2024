import { displayMap, displayShortestPath, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';
import { DIRS, wrapDir } from '../helpers/dirs.js';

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

function findPassthroughs(
  map,
  shortestPos,
  pathLookup,
  cheats,
  maxCheatLength = 20
) {
  const shortestPosKey = new String(shortestPos);
  let cheatLength = 1;

  let passthroughs = DIRS.map(([, [incX, incY]], dir) => ({
    pos: [shortestPos[0] + incX, shortestPos[1] + incY],
    dir,
    cheatLength,
    visited: new Set([
      shortestPosKey,
      String([shortestPos[0] + incX, shortestPos[1] + incY]),
    ]),
  }));

  let prevCandidates = passthroughs;
  let newCandidates = [];

  do {
    cheatLength += 1;

    for (const { pos, dir, visited } of prevCandidates) {
      for (const incDir of [-1, 0, +1]) {
        const newDir = wrapDir(dir + incDir);
        const [incX, incY] = DIRS[newDir][1];
        const newPos = [pos[0] + incX, pos[1] + incY];
        const newPosKey = String(newPos);

        if (
          map[newPos[1]]?.[newPos[0]] === undefined ||
          visited.has(newPosKey)
        ) {
          continue;
        }

        const cheatKey = `${shortestPosKey}-${newPosKey}`;
        if (cheats.has(cheatKey)) {
          continue;
        }

        cheats.add(cheatKey);

        newCandidates.push({
          pos: newPos,
          dir: newDir,
          cheatLength,
          visited: new Set(visited).add(newPosKey),
        });
      }
    }

    passthroughs = passthroughs.concat(newCandidates);

    prevCandidates = newCandidates;
    newCandidates = [];
  } while (cheatLength < maxCheatLength);

  return passthroughs.filter(({ pos }) => pathLookup.has(String(pos)));
}

async function solve(input) {
  let output = 0;

  const [map, startPos, endPos] = input;

  displayMap(map);

  const shortest = findShortestPath(map, startPos, endPos);

  console.log('shortest path =', shortest.length);
  displayShortestPath(map, shortest.path);

  const pathLookup = new Map(shortest.path.map((pos, n) => [String(pos), n]));
  const cheats = new Set();
  const stats = new Map();

  for (let index = 0; index < shortest.length; index += 1) {
    const shortestPos = shortest.path[index];

    for (const { pos: newPos, cheatLength } of findPassthroughs(
      map,
      shortestPos,
      pathLookup,
      cheats
    )) {
      const diff = pathLookup.get(String(newPos)) - index - cheatLength;

      if (diff > 0) {
        stats.set(diff, (stats.get(diff) || 0) + 1);
      }
    }
  }

  for (const [diff, count] of Array.from(stats).sort((a, b) => a[0] - b[0])) {
    console.log('There are %d cheats that save %d picoseconds', count, diff);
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
