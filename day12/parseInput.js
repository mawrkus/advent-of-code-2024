export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((line) => line.split(''));

  console.log(input);

  return input;
}

// const highlightColorCode = 15; // bright white
const highlightColorCode = 196; // red

export function displayMap(map, highlights = new Map()) {
  console.log();

  for (let y = 0; y < map.length; y += 1) {
    const line = map[y].reduce((acc, symbol, x) => {
      const highlightedSymbol = highlights.get(String([x, y]));

      if (highlightedSymbol) {
        return (
          acc +
          `\u001b[38;5;${highlightColorCode}m${highlightedSymbol}\u001b[0m`
        );
      }

      return acc + symbol;
    }, '');

    console.log(line);
  }

  console.log();
}
