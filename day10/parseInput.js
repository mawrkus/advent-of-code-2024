export function parseInput(textInput) {
  const trailheads = [];

  const input = textInput
    .trim()
    .split('\n')
    .map((line, y) =>
      line.split('').map((n, x) => {
        if (n === '0') {
          trailheads.push([x, y]);
        }

        return Number(n);
      })
    );

  console.log('map', input);
  console.log('trailheads', trailheads);

  return [input, trailheads];
}
