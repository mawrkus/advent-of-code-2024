export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((line) => line.split(',').map(Number));

  console.log(input);

  return input;
}

const brightWhiteColor = 15;
const blueColor = 33;
const brightRedColor = 196;
const greenColor = 154;

export function displayMap(highlights, size) {
  console.log();

  for (let y = 0; y < size; y += 1) {
    let line = '';

    for (let x = 0; x < size; x += 1) {
      const highlightSymbol = highlights.get(String([x, y]));

      if (highlightSymbol === '#') {
        line += `\u001b[38;5;${brightWhiteColor}m${highlightSymbol}\u001b[0m`;
        continue;
      }

      if (highlightSymbol === 'S') {
        line += `\u001b[38;5;${brightRedColor}m${highlightSymbol}\u001b[0m`;
        continue;
      }

      if (highlightSymbol === 'E') {
        line += `\u001b[38;5;${brightRedColor}m${highlightSymbol}\u001b[0m`;
        continue;
      }

      if (highlightSymbol === 'O') {
        line += `\u001b[38;5;${blueColor}m${highlightSymbol}\u001b[0m`;
        continue;
      }

      line += '.';
    }
    console.log(line);
  }

  console.log();
}

export function displayShortestPath(start, end, path, corrupted, size) {
  const map = new Map(corrupted);

  path.forEach((pos) => {
    map.set(String(pos), 'O');
  });

  map.set(String(start), 'S');
  map.set(String(end), 'E');

  displayMap(map, size);
}
