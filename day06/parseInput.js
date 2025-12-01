export function parseInput(textInput) {
  let guardPos;

  const input = textInput
    .trim()
    .split('\n')
    .map((line) => line.split(''));

  input.some((line, y) => {
    const x = line.findIndex((chr) => chr === '^');
    if (x > -1) {
      guardPos = [x, y];
      return true;
    }

    return false;
  });

  // console.log(input);
  console.log('%d x %d map', input[0].length, input.length);
  console.log('start pos =', guardPos);

  return [input, guardPos];
}

export function displayMap(map, highlights = new Map()) {
  console.log();

  for (let y = 0; y < map.length; y += 1) {
    const line = map[y].reduce((acc, symbol, x) => {
      const highlightSymbol = highlights.get(String([x, y]));

      if (highlightSymbol) {
        return ['S', 'O'].includes(highlightSymbol)
          ? acc + `\u001b[38;5;196m${highlightSymbol}\u001b[0m`
          : acc + `\u001b[38;5;15m${highlightSymbol}\u001b[0m`;
      }

      return acc + (symbol !== '.' ? symbol : '·');
    }, '');

    console.log(line);
  }

  console.log();
}
