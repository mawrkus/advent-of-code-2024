import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const OPERATORS_FN = [
  (a, b) => a * b,
  (a, b) => a + b,
  (a, b) => Number(`${a}${b}`),
];

function evaluate(expectedResult, values, partialResult, i = 2) {
  if (partialResult === expectedResult && i >= values.length) {
    return true;
  }

  if (partialResult > expectedResult || i > values.length - 1) {
    return false;
  }

  for (const op of OPERATORS_FN) {
    const satisfied = evaluate(
      expectedResult,
      values,
      op(partialResult, values[i]),
      i + 1
    );

    if (satisfied) {
      return satisfied;
    }
  }

  return false;
}

function solve(input) {
  let output = 0;

  for (const [expectedResult, values] of input) {
    for (const op of OPERATORS_FN) {
      if (evaluate(expectedResult, values, op(values[0], values[1]))) {
        output += expectedResult;
        break;
      }
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
