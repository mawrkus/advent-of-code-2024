import { displayMap, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const DIRS = new Map([
  ['>', [+1, 0]],
  ['v', [0, +1]],
  ['<', [-1, 0]],
  ['^', [0, -1]],
]);

function moveRobot(map, symbol, x, y, nextX, nextY) {
  map[y][x] = '.';
  map[nextY][nextX] = symbol;
  // displayMap(map);
  return [nextX, nextY];
}

function solve(input) {
  let output = 0;

  const [map, robot, moves] = input;
  let [x, y] = [...robot];

  displayMap(map);

  for (const move of moves) {
    const [incX, incY] = DIRS.get(move);
    const [nextX, nextY] = [x + incX, y + incY];

    console.log('move %s', move, [x, y], '→', [nextX, nextY]);

    if (map[nextY][nextX] === '#') {
      continue;
    }

    if (map[nextY][nextX] === '.') {
      [x, y] = moveRobot(map, '@', x, y, nextX, nextY);
      continue;
    }

    let [xBox, yBox] = [nextX, nextY];

    while (map[yBox][xBox] === 'O') {
      [xBox, yBox] = [xBox + incX, yBox + incY];
    }

    if (map[yBox][xBox] === '.') {
      map[yBox][xBox] = 'O';
      [x, y] = moveRobot(map, '@', x, y, nextX, nextY);
    }
  }

  for (let y = 0; y < map.length; y += 1) {
    for (let x = 0; x < map[0].length; x += 1) {
      if (map[y][x] === 'O') {
        output += 100 * y + x;
      }
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
