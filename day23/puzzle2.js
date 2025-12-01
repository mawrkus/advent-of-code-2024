import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function factorial(n) {
  if (n == 0 || n == 1) {
    return 1;
  }

  if (factorial.cache[n] > 0) {
    return factorial.cache[n];
  }

  factorial.cache[n] = factorial(n - 1) * n;

  return factorial.cache[n];
}

factorial.cache = [];

function solve(input) {
  let output = 0;

  const [nodes, pairs] = input;

  const sets2EdgesCount = new Map();

  for (const [a, b] of pairs) {
    const commonNodes = nodes.get(a).intersection(nodes.get(b));
    const set = [a, b, ...commonNodes].sort();

    const setKet = String(set);
    const entry = sets2EdgesCount.get(setKet) || {
      length: set.length,
      count: 0,
    };
    entry.count += 1;
    sets2EdgesCount.set(setKet, entry);
  }

  const sortedSetCounts = Array.from(sets2EdgesCount).sort(
    ([, { count: countA }], [, { count: countB }]) => countB - countA
  );

  for (const [set, { length, count }] of sortedSetCounts) {
    if (count === factorial(length) / (2 * factorial(length - 2))) {
      output = set;
      break;
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
