import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const BUTTON_A_COST = 3;
const BUTTON_B_COST = 1;
const MAX_PUSHES = 100;

function play([[aX, aY], [bX, bY], [pX, pY]]) {
  const aMax = Math.min(MAX_PUSHES, Math.floor(Math.max(pX / aX, pY / aY)));
  const bMax = Math.min(MAX_PUSHES, Math.floor(Math.max(pX / bX, pY / bY)));

  console.log('New game:', [aX, aY], [bX, bY], [pX, pY]);
  console.log('Maxima =', [aMax, bMax]);

  let a, b;

  for (a = 0; a < aMax; a += 1) {
    for (b = 0; b < bMax; b += 1) {
      if (a * aX + b * bX === pX && a * aY + b * bY === pY) {
        return a * BUTTON_A_COST + b * BUTTON_B_COST;
      }
    }
  }

  return 0;
}

function solve(input) {
  let output = 0;

  const stats = { win: 0, noWin: 0 };

  for (const game of input) {
    const cost = play(game);

    output += cost;

    stats[cost !== 0 ? 'win' : 'noWin'] += 1;

    console.log(
      stats.win + stats.noWin,
      'games →',
      stats.win,
      'wins,',
      stats.noWin,
      'no wins\n'
    );
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
