import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function checkLine(line) {
  let index = 0;
  let isSafe = true;
  const inc = Math.sign(line[1] - line[0]);

  for (; index < line.length - 1; index += 1) {
    const diff = (line[index + 1] - line[index]) * inc;

    if (diff < 1 || diff > 3) {
      isSafe = false;
      break;
    }
  }

  return { isSafe, index };
}

function solve(input) {
  let output = 0;

  for (const line of input) {
    const { isSafe, index } = checkLine(line);

    if (isSafe || index === line.length - 2) {
      output += 1;
      continue;
    }

    const isSafeAfterRemoval = [index - 1, index, index + 1].some(
      (indexToRemove) =>
        indexToRemove >= 0 &&
        indexToRemove < line.length &&
        checkLine(line.toSpliced(indexToRemove, 1)).isSafe
    );

    if (isSafeAfterRemoval) {
      output += 1;
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
