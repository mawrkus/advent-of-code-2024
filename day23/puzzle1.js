import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function solve(input) {
  let output = 0;

  const [nodes, pairs] = input;

  const lan = new Set();

  for (const [a, b] of pairs) {
    const commonNodes = nodes.get(a).intersection(nodes.get(b));

    for (const common of commonNodes) {
      if (a[0] === 't' || b[0] === 't' || common[0] === 't') {
        lan.add(String([a, b, common].sort()));
      }
    }
  }

  console.log('lan =', lan);

  output = lan.size;

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
