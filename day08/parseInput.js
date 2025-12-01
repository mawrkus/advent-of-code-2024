export function parseInput(textInput) {
  const antennas = new Map();

  const input = textInput
    .trim()
    .split('\n')
    .map((line, y) => {
      const matches = Array.from(line.matchAll(/[^.]/g));

      if (matches.length) {
        for (const m of matches) {
          const lookup = antennas.get(m[0]) || [];

          lookup.push({ x: m.index, y });

          antennas.set(m[0], lookup);
        }
      }

      return line.split('');
    });

  console.log('map', input);
  console.log('antennas', antennas);

  return [input, antennas];
}

export function displayMap(map) {
  console.log();

  for (let y = 0; y < map.length; y += 1) {
    const line = map[y].reduce((acc, symbol) => {
      return symbol === '#'
        ? acc + `\u001b[38;5;196m${symbol}\u001b[0m`
        : acc + symbol;
    }, '');

    console.log(line);
  }

  console.log();
}
