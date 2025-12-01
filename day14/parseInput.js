export function parseInput(textInput) {
  const input = textInput
    .trim()
    .split('\n')
    .map((line) => {
      const [, px, py, vx, vy] = line.match(/p=(.+),(.+) v=(.+),(.+)/);

      return [
        [Number(px), Number(py)],
        [Number(vx), Number(vy)],
      ];
    });

  console.log(input);
  console.log('%d robots', input.length);

  return input;
}

// const highlightColorCode = 15; // bright white
const highlightColorCode = 196; // red

export function displayMap(map) {
  console.log();

  for (let y = 0; y < map.length; y += 1) {
    const line = map[y].reduce((acc, count) => {
      if (count > 0) {
        return acc + `\u001b[38;5;${highlightColorCode}m${count}\u001b[0m`;
      }

      return acc + count;
    }, '');

    console.log(line);
  }

  console.log();
}
