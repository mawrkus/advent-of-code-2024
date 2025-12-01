import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function expand(diskMap) {
  let expanded = [];
  let id = 0;
  let index = 0;
  let lastId = 0;

  for (let i = 0; i < diskMap.length; i += 1) {
    const length = diskMap[i];
    if (!length) {
      continue;
    }

    if (i % 2) {
      // free space
      expanded[index] = { id: null, length, index };
    } else {
      // block
      expanded[index] = { id, length, index };

      lastId = id;
      id += 1;
    }

    index += length;
  }

  return { expanded, lastId };
}

function compact({ expanded, lastId }) {
  console.log('\nexpanded', expanded);
  console.log('lastId', lastId);

  let currentId = lastId + 1;
  let toMove = expanded.length - 1;

  while (--currentId >= 0) {
    while (!expanded[toMove] || expanded[toMove].id !== currentId) toMove -= 1;

    let free = 0;
    while (
      free < expanded.length &&
      (!expanded[free] ||
        expanded[free].id !== null ||
        expanded[free].length < expanded[toMove].length)
    )
      free += 1;

    if (free >= toMove || !expanded[free]) {
      continue;
    }

    const diffLength = expanded[free].length - expanded[toMove].length;

    if (diffLength > 0) {
      const newIndex = expanded[free].index + expanded[toMove].length;
      expanded[newIndex] = {
        id: null,
        length: diffLength,
        index: newIndex,
      };

      expanded[free].id = expanded[toMove].id;
      expanded[free].length = expanded[toMove].length;

      expanded[toMove].id = null;
    } else if (diffLength === 0) {
      expanded[free].id = expanded[toMove].id;

      expanded[toMove].id = null;
    }
  }

  console.log('\ncompacted', expanded);
  return expanded;
}

function checksum(compacted) {
  let checksum = 0;

  for (const e of compacted) {
    if (!e || e.id === null) {
      continue;
    }

    for (let i = e.index; i < e.index + e.length; i += 1) {
      checksum += i * e.id;
    }
  }

  return checksum;
}

function solve(input) {
  let output = 0;

  output = checksum(compact(expand(input)));

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
