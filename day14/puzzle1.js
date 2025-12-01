import { displayMap, parseInput } from './parseInput.js';
// import textInput, { WIDTH, HEIGHT, SECONDS } from './sample.js';
import textInput, { WIDTH, HEIGHT, SECONDS } from './input.js';

function buildMap(robots, width, height) {
  const map = [];

  for (let y = 0; y < height; y += 1) {
    map[y] = Array(width)
      .fill('')
      .map(() => 0);
  }

  for (const [p] of robots) {
    map[p[1]][p[0]] += +1;
  }

  return map;
}

const wrap = (n, max) => ((n %= max) < 0 ? n + max : n);

function solve(input) {
  let output = 0;

  const map = buildMap(input, WIDTH, HEIGHT);
  displayMap(map);

  let s = 0;

  while (s++ < SECONDS) {
    for (const [p, v] of input) {
      map[p[1]][p[0]] -= 1;

      p[0] = wrap(p[0] + v[0], WIDTH);
      p[1] = wrap(p[1] + v[1], HEIGHT);

      map[p[1]][p[0]] += 1;
    }

    // console.log('after %d seconds', s);
    // displayMap(map);
  }

  output = 1;

  const qWidth = (WIDTH - 1) / 2;
  const qHeight = (HEIGHT - 1) / 2;

  for (const [startX, startY] of [
    [0, 0],
    [qWidth + 1, 0],
    [0, qHeight + 1],
    [qWidth + 1, qHeight + 1],
  ]) {
    let sum = 0;

    for (let y = 0; y < qHeight; y += 1) {
      for (let x = 0; x < qWidth; x += 1) {
        sum += map[startY + y][startX + x];
      }
    }

    output *= sum;
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
