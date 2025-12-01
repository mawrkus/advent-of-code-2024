export const DIRS = [
  ['>', [+1, 0]],
  ['v', [0, +1]],
  ['<', [-1, 0]],
  ['^', [0, -1]],
];

export const DIR_SYMBOLS_TO_DIR = {
  '>': 0,
  v: 1,
  '<': 2,
  '^': 3,
};

export const wrapDir = (n) => ((n %= 4) < 0 ? n + 4 : n);
export const oppositeDir = (dir) => wrapDir(dir + 2);
