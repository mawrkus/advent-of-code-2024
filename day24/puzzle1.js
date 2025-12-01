import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

const bin2dec = (bin) => parseInt(bin, 2);

const getBinaryNumber = (prefix, wireValues) => {
  const binArray = [];

  for (const [name, value] of wireValues) {
    if (name[0] === prefix) {
      const index = Number(name.split(prefix)[1]);
      binArray[index] = String(value);
    }
  }

  const binNumber = binArray.reverse().join('');

  console.log(
    '"%s" binNumber is %s (%d)',
    prefix,
    binNumber,
    bin2dec(binNumber)
  );

  return binNumber;
};

function solve(input) {
  let output = 0;

  const [wireValues, gates, inputsLookup] = input;

  let gatesTodo = gates;

  while (gatesTodo.length) {
    gatesTodo = gatesTodo
      .filter((gate) => gate.canProduce(wireValues))
      .map((gate) => gate.produce(wireValues))
      .flatMap((out) => inputsLookup.get(out))
      .filter(Boolean);
  }

  output = bin2dec(getBinaryNumber('z', wireValues));

  return output;
}

const output = solve(parseInput(textInput));

console.log('→', output);
