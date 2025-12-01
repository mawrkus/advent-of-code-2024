import { displayMap, parseInput } from './parseInput.js';
// import textInput, { WIDTH, HEIGHT } from './sample.js';
import textInput, { WIDTH, HEIGHT } from './input.js';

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

function isSymmetric(robots, map, width) {
  const qWidth = (width - 1) / 2;

  let iden = 0;
  let diff = 0;

  for (const [p] of robots) {
    if (p[0] === qWidth) {
      continue;
    }

    const mirrorX = width - 1 - p[0];

    if (!map[p[1]][mirrorX]) {
      diff += 1;
    } else {
      iden += 1;
    }
  }

  const percentage = iden / (diff + iden);

  return percentage > 0.374; // ;)
}

function solve(input) {
  let output = 0;

  const map = buildMap(input, WIDTH, HEIGHT);
  displayMap(map);

  let s = 0;

  do {
    for (const [p, v] of input) {
      map[p[1]][p[0]] -= 1;

      p[0] = wrap(p[0] + v[0], WIDTH);
      p[1] = wrap(p[1] + v[1], HEIGHT);

      map[p[1]][p[0]] += 1;
    }

    s += 1;
  } while (!isSymmetric(input, map, WIDTH));

  displayMap(map);

  output = s;

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
