import { displayMap, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function mark(map, antinodes, [x, y]) {
  if (map[y]?.[x]) {
    map[y][x] = '#';
    antinodes.add(String([x, y]));
  }
}

function solve(input) {
  let output = 0;

  const [map, antennas] = input;

  displayMap(map);

  const antinodes = new Set();

  for (const [, positions] of antennas) {
    for (let i = 0; i < positions.length - 1; i += 1) {
      for (let j = i + 1; j < positions.length; j += 1) {
        const current = positions[i];
        const neighbour = positions[j];

        const [diffX, diffY] = [
          neighbour.x - current.x,
          neighbour.y - current.y,
        ];

        let [anx, any] = [current.x, current.y];

        while (map[any]?.[anx]) {
          mark(map, antinodes, [anx, any]);

          anx -= diffX;
          any -= diffY;
        }

        [anx, any] = [neighbour.x, neighbour.y];

        while (map[any]?.[anx]) {
          mark(map, antinodes, [anx, any]);

          anx += diffX;
          any += diffY;
        }
      }
    }
  }

  displayMap(map);

  output += antinodes.size;

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
