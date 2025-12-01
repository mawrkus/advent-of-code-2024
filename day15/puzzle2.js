import { buildWiderMap, displayWiderMap, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const DIRS = new Map([
  ['>', [+1, 0]],
  ['v', [0, +1]],
  ['<', [-1, 0]],
  ['^', [0, -1]],
]);

function isHittingBox(x, y, move, boxes) {
  const boxLine = boxes.get(y);

  if (!boxLine) {
    return null;
  }

  if (move === '>') {
    return boxLine?.has(x) ? [x, y] : null;
  }

  if (boxLine?.has(x)) {
    return [x, y];
  }

  if (boxLine?.has(x - 1)) {
    return [x - 1, y];
  }

  return null;
}

function pushBoxes(box, move, boxes, walls) {
  const [incX, incY] = DIRS.get(move);
  const boxesToMove = [box];
  const todo = [box];

  if (move === '^' || move === 'v') {
    while (todo.length) {
      const [xBox, yBox] = todo.shift();
      const nextX = xBox + incX;
      const nextY = yBox + incY;

      const wallLine = walls.get(nextY);

      if (wallLine?.has(nextX) || wallLine?.has(nextX + 1)) {
        return null;
      }

      const boxLine = boxes.get(nextY);

      if (boxLine?.has(nextX)) {
        boxesToMove.push([nextX, nextY]);
        todo.push([nextX, nextY]);
        continue;
      }

      for (const inc of [-1, +1]) {
        if (boxLine?.has(nextX + inc)) {
          boxesToMove.push([nextX + inc, nextY]);
          todo.push([nextX + inc, nextY]);
        }
      }
    }

    return boxesToMove;
  }

  while (todo.length) {
    const [xBox, yBox] = todo.shift();
    const nextX = xBox + incX * 2;
    const nextY = yBox + incY;

    const boxLine = boxes.get(nextY);
    const wallLine = walls.get(nextY);

    if (boxLine?.has(nextX)) {
      boxesToMove.push([nextX, nextY]);
      todo.push([nextX, nextY]);
    }

    if (wallLine?.has(move === '>' ? nextX : nextX - incX)) {
      return null;
    }
  }

  return boxesToMove;
}

function moveBoxes(boxesToMove, boxes, incX, incY) {
  while (boxesToMove.length) {
    // order is important: the last one is at the edge so by moving it first we prevent unwanted deletion
    const [xBox, yBox] = boxesToMove.pop();

    boxes.get(yBox).delete(xBox);
    if (!boxes.get(yBox).size) {
      boxes.delete(yBox);
    }

    const boxLine = boxes.get(yBox + incY) || new Map();
    boxLine.set(xBox + incX, true);
    boxes.set(yBox + incY, boxLine);
  }
}

function solve(input) {
  let output = 0;

  const [firstMap, firstRobot, moves] = input;

  const [walls, boxes, width, height] = buildWiderMap(firstMap);
  let [x, y] = [firstRobot[0] * 2, firstRobot[1]];

  displayWiderMap([x, y], walls, boxes, width, height);

  for (let i = 0; i < moves.length; i += 1) {
    const move = moves[i];
    const [incX, incY] = DIRS.get(move);
    const [nextX, nextY] = [x + incX, y + incY];

    console.log('move %d', i + 1, [x, y], move, [nextX, nextY]);

    if (walls.get(nextY)?.has(nextX)) {
      continue;
    }

    const hit = isHittingBox(nextX, nextY, move, boxes);

    if (hit) {
      console.log('💥 %s HIT!', move, hit);

      const boxesToMove = pushBoxes(hit, move, boxes, walls);
      if (boxesToMove === null) {
        continue;
      }

      moveBoxes(boxesToMove, boxes, incX, incY);
    }

    [x, y] = [nextX, nextY];
    // displayWiderMap([x, y], walls, boxes, width, height);
  }

  for (const [y, boxLine] of boxes) {
    for (const [x] of boxLine) {
      output += 100 * y + x;
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
