import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const dec2bin = (dec) => (dec >>> 0).toString(2);
const bin2dec = (bin) => parseInt(bin, 2);

const mix = (n, v) => {
  const lmax = Math.max(n.length, v.length);
  const padn = n.padStart(lmax, '0');
  const padv = v.padStart(lmax, '0');

  let xor = '';

  for (let i = 0; i < lmax; i += 1) {
    xor += padn[i] === padv[i] ? '0' : '1';
  }

  return xor;
};

const prune = (n) => n.slice(-24);

function solve(input) {
  let output = 0;

  for (const n of input) {
    let nbin = dec2bin(n);

    for (let i = 0; i < 2000; i += 1) {
      // 1
      nbin = prune(mix(`${nbin}000000`, nbin));
      // 2
      nbin = prune(mix(nbin.slice(0, -5), nbin));
      // 3
      nbin = prune(mix(`${nbin}00000000000`, nbin));
    }

    console.log(nbin);
    output += bin2dec(nbin);
  }

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
