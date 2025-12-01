export function parseInput(textInput) {
  const [rawMap, rawMoves] = textInput.trim().split('\n\n');
  let robot;

  const map = rawMap.split('\n').map((rawLine, y) => {
    const line = rawLine.split('');

    if (!robot) {
      const x = line.findIndex((c) => c === '@');
      if (x !== -1) {
        robot = [x, y];
      }
    }

    return line;
  });

  const moves = rawMoves.replace(/\n/g, '');

  console.log(map);
  console.log(moves);
  console.log(robot);

  return [map, robot, moves];
}

export function buildWiderMap(map) {
  const walls = new Map();
  const boxes = new Map();

  for (let y = 0; y < map.length; y += 1) {
    for (let x = 0; x < map[0].length; x += 1) {
      const symbol = map[y][x];

      if (symbol === '#') {
        const lineLookup = walls.get(y) || new Map();

        lineLookup.set(x * 2, true);
        lineLookup.set(x * 2 + 1, true);

        walls.set(y, lineLookup);
        continue;
      }

      if (symbol === 'O') {
        const lineLookup = boxes.get(y) || new Map();

        lineLookup.set(x * 2, true);

        boxes.set(y, lineLookup);
      }
    }
  }

  return [walls, boxes, map[0].length * 2, map.length];
}

// DISPLAY

const boxesColor = 15; // bright white
const robotColor = 196; // red

export function displayMap(map) {
  console.log();

  for (let y = 0; y < map.length; y += 1) {
    const line = map[y].reduce((acc, symbol) => {
      if (symbol === '@') {
        return acc + `\u001b[38;5;${robotColor}m${symbol}\u001b[0m`;
      }

      if (symbol === 'O') {
        return acc + `\u001b[38;5;${boxesColor}m${symbol}\u001b[0m`;
      }

      return acc + symbol;
    }, '');

    console.log(line);
  }

  console.log();
}

export function displayWiderMap(robot, walls, boxes, width, height) {
  console.log();

  for (let y = 0; y < height; y += 1) {
    let line = '';

    for (let x = 0; x < width; x += 1) {
      if (x === robot[0] && y === robot[1]) {
        line += `\u001b[38;5;${robotColor}m@\u001b[0m`;
        continue;
      }

      if (walls.get(y)?.has(x)) {
        line += '#';
        continue;
      }

      if (boxes.get(y)?.has(x)) {
        line += '[]';
        x += 1;
        continue;
      }

      line += '.';
    }

    console.log(line);
  }

  console.log();
}
