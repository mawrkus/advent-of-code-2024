import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const BUTTON_A_COST = 3;
const BUTTON_B_COST = 1;
const MEASUREMENT_CORRECTION = 10000000000000;

function play([[aX, aY], [bX, bY], [pX, pY]]) {
  console.log('New game:', [aX, aY], [bX, bY], [pX, pY]);

  const b = (aY * pX - aX * pY) / (aY * bX - aX * bY);

  if (Math.floor(b) !== b) {
    return 0;
  }

  const a = (pY - bY * b) / aY;

  return a * BUTTON_A_COST + b * BUTTON_B_COST;
}

function solve(input) {
  let output = 0;

  const stats = { win: 0, noWin: 0 };

  for (const game of input) {
    game[2] = [
      game[2][0] + MEASUREMENT_CORRECTION,
      game[2][1] + MEASUREMENT_CORRECTION,
    ];

    const cost = play(game);

    output += cost;

    stats[cost !== 0 ? 'win' : 'noWin'] += 1;

    console.log(
      stats.win + stats.noWin,
      'games →',
      stats.win,
      'wins,',
      stats.noWin,
      'no wins'
    );
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
