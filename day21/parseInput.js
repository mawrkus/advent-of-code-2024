/*
+---+---+---+
| 7 | 8 | 9 |
+---+---+---+
| 4 | 5 | 6 |
+---+---+---+
| 1 | 2 | 3 |
+---+---+---+
    | 0 | A |
    +---+---+
*/
const numericKeypad = new Map([
  ['0', [1, 0]],
  ['A', [2, 0]],
  ['1', [0, 1]],
  ['2', [1, 1]],
  ['3', [2, 1]],
  ['4', [0, 2]],
  ['5', [1, 2]],
  ['6', [2, 2]],
  ['7', [0, 3]],
  ['8', [1, 3]],
  ['9', [2, 3]],
]);

/*
    +---+---+
    | ^ | A |
+---+---+---+
| < | v | > |
+---+---+---+
 */
const directionalKeypad = new Map([
  ['<', [0, 0]],
  ['v', [1, 0]],
  ['>', [2, 0]],
  ['^', [1, 1]],
  ['A', [2, 1]],
]);

const dirsLookup = {
  x: { '-1': '<', 1: '>' },
  y: { '-1': 'v', 1: '^' },
};

export function parseInput(textInput) {
  const codes = textInput.trim().split('\n');

  console.log('%d codes:', codes.length, codes);

  return [codes, numericKeypad, directionalKeypad, dirsLookup];
}

export function displaySequences(sequences, keyPadInfo) {
  console.log('%d sequences after %s', sequences.length, keyPadInfo);

  // for (const sequence of sequences) {
  //   console.log('%s (l=%d)', sequence, sequence.length);
  // }
}
