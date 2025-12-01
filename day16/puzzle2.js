import { displayMap, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';
import { DIR_SYMBOLS_TO_DIR, DIRS, wrapDir } from './helpers/dirs.js';

function findShortestPath(map, startPos, startDir, endPos) {
  let current = {
    pos: startPos,
    dir: startDir,
    cost: 0,
    tentativeCost: 0,
    path: [],
    visited: new Map(),
  };

  const neighbours = new Map();
  const priorityQueue = new Map();
  const graph = new Map([[String(startPos), current]]);

  while (
    current &&
    (current.pos[0] !== endPos[0] || current.pos[1] !== endPos[1])
  ) {
    current.visited.set(String([current.pos]), DIRS[current.dir][0]);

    let possibleDirsCount = 0;

    for (const incDir of [-1, 0, +1]) {
      const nextDir = wrapDir(current.dir + incDir);
      const [, [incX, incY]] = DIRS[nextDir];
      const nextPos = [current.pos[0] + incX, current.pos[1] + incY];
      const nextKey = String(nextPos);

      if (map[nextPos[1]][nextPos[0]] === '#' || current.visited.has(nextKey)) {
        continue;
      }

      possibleDirsCount += 1;

      if (!neighbours.has(nextKey)) {
        const newNeighbour = {
          pos: nextPos,
          cost: 1,
          tentativeCost: Number.POSITIVE_INFINITY,
          dir: nextDir,
          path: current.path.concat([current.pos]),
          visited: new Map(current.visited),
        };

        neighbours.set(nextKey, newNeighbour);

        graph.set(String(nextPos), newNeighbour);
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
    current.visited.set(String(endPos), DIRS[current.dir][0]);
  }

  return { endNode: current, graph };
}

function findPossiblePos(map, node, visited, subPath) {
  const { pos, tentativeCost } = node;
  const dirSymbol = visited.get(String(pos));
  const dir = DIR_SYMBOLS_TO_DIR[dirSymbol];

  const possiblePos = [];

  for (const incDir of [-1, 0, +1]) {
    const nextDir = wrapDir(dir + incDir);
    const [, [incX, incY]] = DIRS[nextDir];
    const nextPos = [pos[0] + incX, pos[1] + incY];

    if (map[nextPos[1]][nextPos[0]] !== '#' && !visited.has(String(nextPos))) {
      possiblePos.push([
        nextPos,
        nextDir,
        tentativeCost + 1 + (dir !== nextDir ? 1000 : 0),
        [...subPath, pos],
      ]);
    }
  }

  return possiblePos;
}

function findAllShortestPaths(map, shortest, graph, endPos) {
  const alternatives = [];
  const found = [{ path: shortest.path, visited: shortest.visited }];
  const subPath = [...shortest.path];

  for (const pos of [...shortest.path].reverse()) {
    const possiblePos = findPossiblePos(
      map,
      graph.get(String(pos)),
      shortest.visited,
      subPath
    );

    if (possiblePos.length) {
      alternatives.push(...possiblePos);
    }

    subPath.pop();
  }

  const aMap = new Map(shortest.visited);
  alternatives.forEach(([pos]) => aMap.set(String(pos), '*'));
  displayMap(map, new Map(aMap));
  console.log('Checking %d alternative paths...', alternatives.length);

  for (const [pos, dir, cost, path] of alternatives) {
    const { endNode } = findShortestPath(map, pos, dir, endPos);

    if (endNode) {
      const newCost = cost + endNode.tentativeCost;

      if (newCost === shortest.cost) {
        found.push({
          path: [...path, ...endNode.path],
          visited: endNode.visited,
        });
      }
    }
  }

  return found;
}

function solve(input) {
  let output = 0;

  const [map, startPos, endPos] = input;

  displayMap(map);

  const { endNode, graph } = findShortestPath(map, startPos, 0, endPos);

  const shortest = {
    path: endNode.path,
    cost: endNode.tentativeCost,
    visited: endNode.visited,
  };

  console.log(
    '✨ Found shortest path of length=%d! Cost =',
    shortest.path.length,
    shortest.cost
  );

  const found = findAllShortestPaths(map, shortest, graph, endPos);

  console.log('\n✨ Found %d shortest paths in total', found.length);

  const bestSpots = new Map();

  for (const { path, visited } of found) {
    displayMap(map, visited);
    console.log(
      '→ Adding shortest path of length=%d to best spots',
      path.length
    );

    for (const pos of path) {
      bestSpots.set(String(pos), 'O');
    }
  }

  console.log('\n✨ %d best spots found', bestSpots.size);

  displayMap(map, bestSpots);

  output = bestSpots.size;

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
