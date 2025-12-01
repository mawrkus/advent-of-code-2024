export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((line) => line.split(''));

  console.log(input);

  return input;
}

export function displayMap(map, highlights = new Set()) {
  console.log();

  for (let y = 0; y < map.length; y += 1) {
    const line = map[y].reduce((acc, symbol, x) => {
      if (highlights.has(String([x, y]))) {
        return acc + `\u001b[38;5;15m${symbol}\u001b[0m`;
      }

      return acc + '·';
    }, '');

    console.log(line);
  }

  console.log();
}
