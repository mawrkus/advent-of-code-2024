import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const bin2dec = (bin) => parseInt(bin, 2);

function doFit(lock, key, width, height) {
  for (let column = 0; column < width; column += 1) {
    let lockNumber = '';
    let keyNumber = '';

    for (let row = 0; row < height; row += 1) {
      lockNumber += lock.schematics[row][column];
      keyNumber += key.schematics[row][column];
    }

    if (bin2dec(lockNumber) & bin2dec(keyNumber)) {
      return false;
    }
  }

  return true;
}

function solve(input) {
  let output = 0;

  const [locks, keys] = input;

  const width = locks[0].schematics[0].length;
  const height = locks[0].schematics.length;

  for (const lock of locks) {
    for (const key of keys) {
      if (doFit(lock, key, width, height)) {
        output += 1;
      }
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
