export function parseInput(textInput) {
  const [rawRules, rawUpdates] = textInput.trim().split('\n\n');

  const rules = rawRules.split('\n').map((line) => line.split('|').map(Number));

  const updates = rawUpdates
    .split('\n')
    .map((line) => line.split(',').map(Number));

  console.log('rules (%d)', rules.length, rules);
  console.log('updates (%d)', updates.length, updates);

  return [rules, updates];
}
