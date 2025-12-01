export function parseInput(textInput) {
  const schematics = textInput
    .trim()
    .split('\n\n')
    .map((schematics) =>
      schematics
        .split('\n')
        .map((line) => line.split('').map((c) => (c === '#' ? '1' : '0')))
    )
    .map((schematics) => {
      if (
        schematics[0].every((c) => c === '1') &&
        schematics.at(-1).every((c) => c === '0')
      ) {
        schematics.shift();
        schematics.pop();
        return {
          type: 'lock',
          schematics,
        };
      } else if (
        schematics[0].every((c) => c === '0') &&
        schematics.at(-1).every((c) => c === '1')
      ) {
        schematics.shift();
        schematics.pop();
        return {
          type: 'key',
          schematics,
        };
      }
    });

  const locks = [];
  const keys = [];

  for (const schematic of schematics) {
    if (schematic.type === 'lock') {
      locks.push(schematic);
    } else if (schematic.type === 'key') {
      keys.push(schematic);
    } else {
      throw 'Unknown schematic!';
    }
  }

  console.log('🔒 %d locks', locks.length);

  for (const lock of locks) {
    console.log(lock);
  }

  console.log('\n🔑 %d keys', keys.length);

  for (const key of keys) {
    console.log(key);
  }

  return [locks, keys];
}
