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

function buildSequence(rulesLookup, current, next, ordered = [current]) {
  const currentLookup = rulesLookup.get(current);

  for (const n of next) {
    if (!currentLookup?.has(n)) {
      continue;
    }

    if (next.size === 1) {
      return [...ordered, n];
    }

    const newNext = new Set(next);
    newNext.delete(n);

    const maybe = buildSequence(rulesLookup, n, newNext, [...ordered, n]);

    if (maybe) {
      return maybe;
    }
  }

  return null;
}

function buildOrdered(rulesLookup, update) {
  console.log('\nincorrect', JSON.stringify(update));

  const candidates = new Set();

  for (const n of update) {
    if (!rulesLookup.has(n)) {
      continue;
    }

    for (const lookup of rulesLookup.values()) {
      if (!lookup.has(n)) {
        candidates.add(n);
      }
    }
  }

  for (const c of candidates) {
    const next = new Set(update);
    next.delete(c);

    const ordered = buildSequence(rulesLookup, c, next);

    if (ordered?.length === update.length) {
      console.log('ordered  ', JSON.stringify(ordered));
      return ordered;
    }
  }
}

function solve(input) {
  let output = 0;

  const [rules, updates] = input;

  const rulesLookup = buildRulesLookup(rules);
  console.log(rulesLookup);

  for (const update of updates) {
    const isCorrect = checkUpdate(rulesLookup, update);

    if (!isCorrect) {
      const ordered = buildOrdered(rulesLookup, update);
      output += ordered[Math.floor(ordered.length / 2)];
    }
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
