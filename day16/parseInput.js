export function parseInput(textInput) {
  let start;
  let end;

  const input = textInput
    .trim()
    .split('\n')
    .map((rawLine, y) => {
      const line = rawLine.split('');

      if (!start) {
        const x = line.findIndex((c) => c === 'S');
        if (x > -1) {
          start = [x, y];
        }
      }

      if (!end) {
        const x = line.findIndex((c) => c === 'E');
        if (x > -1) {
          end = [x, y];
        }
      }

      return line;
    });

  console.log(input);
  console.log('size = %d x %d', input[0].length, input.length);
  console.log('start =', start);
  console.log('end =', end);

  return [input, start, end];
}

const brightWhiteColor = 15;
const blueColor = 33;
const redColor = 196;
const greenColor = 154;

export function displayMap(map, highlights = new Map()) {
  console.log();

  const colorMap = {
    S: blueColor,
    E: redColor,
    '>': greenColor,
    v: greenColor,
    '<': greenColor,
    '^': greenColor,
    O: brightWhiteColor,
    '*': redColor,
  };

  for (let y = 0; y < map.length; y += 1) {
    const line = map[y].reduce((acc, symbol, x) => {
      if (['S', 'E'].includes(symbol)) {
        return acc + `\u001b[38;5;${colorMap[symbol]}m${symbol}\u001b[0m`;
      }

      const highlightSymbol = highlights.get(String([x, y]));
      if (!highlightSymbol) {
        return acc + symbol;
      }

      return (
        acc +
        `\u001b[38;5;${
          colorMap[highlightSymbol] || brightWhiteColor
        }m${highlightSymbol}\u001b[0m`
      );
    }, '');

    console.log(line);
  }

  console.log();
}
