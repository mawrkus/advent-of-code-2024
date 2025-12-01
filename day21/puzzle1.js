import { displaySequences, parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function getPossiblePaths(armPos, keyPos, dirsLookup, skipFn) {
  const [diffX, diffY] = [keyPos[0] - armPos[0], keyPos[1] - armPos[1]];
  const [incX, incY] = [Math.sign(diffX), Math.sign(diffY)];
  const [dirX, dirY] = [dirsLookup.x[incX] || '', dirsLookup.y[incY] || ''];

  const paths = [];
  const todo = [[diffX, diffY, '']];

  while (todo.length) {
    const [dX, dY, sequence] = todo.pop();

    if (!dX && !dY) {
      paths.push(sequence);
      continue;
    }

    for (const [iX, iY, d] of [
      [incX, 0, dirX],
      [0, incY, dirY],
    ]) {
      if ((!iX && !iY) || (!dX && iX) || (!dY && iY)) {
        continue;
      }

      const nextDX = dX - iX;
      const nextDY = dY - iY;

      if (!skipFn(keyPos, [nextDX, nextDY])) {
        todo.push([nextDX, nextDY, sequence + d]);
      }
    }
  }

  return paths;
}

function getPathsOnNumericKeypad(armPos, key, numericKeypad, dirsLookup) {
  // console.log('armPos =', armPos);
  // console.log('going to "%s"', key);

  return getPossiblePaths(
    armPos,
    numericKeypad.get(key),
    dirsLookup,
    (keyPos, [nextDX, nextDY]) => keyPos[0] === nextDX && keyPos[1] === nextDY
  );
}

function getPathsOnDirectionalKeypad(
  armPos,
  key,
  directionalKeypad,
  dirsLookup
) {
  // console.log('armPos =', armPos);
  // console.log('going to "%s"', key);

  return getPossiblePaths(
    armPos,
    directionalKeypad.get(key),
    dirsLookup,
    (keyPos, [nextDX, nextDY]) =>
      keyPos[0] === nextDX && keyPos[1] === nextDY + 1
  );
}

function operateKeypad(code, getPaths, keypad, dirsLookup) {
  let sequences = [''];
  let pos = keypad.get('A');

  for (const key of code) {
    const keySequences = getPaths(pos, key, keypad, dirsLookup);

    const newSequences = [];

    for (let i = 0; i < sequences.length; i += 1) {
      for (let j = 0; j < keySequences.length; j += 1) {
        newSequences.push(sequences[i] + keySequences[j] + 'A');
      }
    }

    sequences = newSequences;
    pos = keypad.get(key);
  }

  return sequences;
}

function solve(input) {
  let output = 0;

  const [codes, numericKeypad, directionalKeypad, dirsLookup] = input;
  const directionalKeypadsCount = 2;

  for (const code of codes) {
    console.log('\ncode =', code);

    let sequences = operateKeypad(
      code,
      getPathsOnNumericKeypad,
      numericKeypad,
      dirsLookup
    );
    displaySequences(sequences, 'numeric keypad');

    for (let i = 0; i < directionalKeypadsCount; i += 1) {
      sequences = sequences.flatMap((sequence) =>
        operateKeypad(
          sequence,
          getPathsOnDirectionalKeypad,
          directionalKeypad,
          dirsLookup
        )
      );

      displaySequences(
        sequences,
        `directional keypad ${i + 1}/${directionalKeypadsCount}`
      );
    }

    let shortestLength = Number.POSITIVE_INFINITY;

    for (const sequence of sequences) {
      if (sequence.length < shortestLength) {
        shortestLength = sequence.length;
      }
    }

    console.log('shortest sequence = %d', shortestLength);

    output += shortestLength * parseInt(code, 10);
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
