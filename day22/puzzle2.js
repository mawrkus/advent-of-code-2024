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

function getPrices(n) {
  let nbin = dec2bin(n);
  let price = n % 10;
  let lastPrice = price;

  const prices = [];

  for (let i = 0; i < 2000; i += 1) {
    // 1
    nbin = prune(mix(`${nbin}000000`, nbin));
    // 2
    nbin = prune(mix(nbin.slice(0, -5), nbin));
    // 3
    nbin = prune(mix(`${nbin}00000000000`, nbin));

    price = bin2dec(nbin) % 10;
    prices.push({ price, diff: price - lastPrice });
    lastPrice = price;
  }

  return prices;
}

function computeTotals(prices, totals) {
  const sequences = new Set();

  for (let i = 3; i < prices.length; i += 1) {
    const { price, diff } = prices[i];

    if (
      price >= prices[i - 1].price &&
      price >= prices[i - 2].price &&
      price >= prices[i - 3].price
    ) {
      const diffsKey = String([
        prices[i - 3].diff,
        prices[i - 2].diff,
        prices[i - 1].diff,
        diff,
      ]);

      if (!sequences.has(diffsKey)) {
        sequences.add(diffsKey);

        totals.set(diffsKey, (totals.get(diffsKey) || 0) + price);
      }
    }
  }
}

function solve(input) {
  let output = 0;

  const totals = new Map();

  input.forEach((n, i) => {
    computeTotals(getPrices(n), totals);

    console.log(
      '%d/%d → %d candidates in total',
      i + 1,
      input.length,
      totals.size
    );
  });

  let maxBananas = 0;

  for (const total of totals.values()) {
    maxBananas = Math.max(total, maxBananas);
  }

  output = maxBananas;

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
