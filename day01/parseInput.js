export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((l) => l.split('   ').map(Number));

  console.log(input);

  return input;
}
