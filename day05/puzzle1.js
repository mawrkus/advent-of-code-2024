import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function buildRulesLookup(rules) {
  const rulesLookup = new Map();

  for (const [n1, n2] of rules) {
    if (!rulesLookup.has(n1)) {
      rulesLookup.set(n1, new Set());
    }

    rulesLookup.get(n1).add(n2);
  }

  return rulesLookup;
}

function checkUpdate(rulesLookup, update) {
  for (let i = 0; i < update.length - 1; i += 1) {
    const allowedSet = rulesLookup.get(update[i]);

    if (!allowedSet || !allowedSet.has(update[i + 1])) {
      return false;
    }
  }

  return true;
}

function solve(input) {
  let output = 0;

  const [rules, updates] = input;

  const rulesLookup = buildRulesLookup(rules);
  console.log(rulesLookup);

  for (const update of updates) {
    if (checkUpdate(rulesLookup, update)) {
      output += update[Math.floor(update.length / 2)];
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
