export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((line) => line.split(': '))
    .map(([result, values]) => [Number(result), values.split(' ').map(Number)]);

  console.log(input);

  return input;
}
