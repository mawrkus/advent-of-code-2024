const OPS = {
  AND: (a, b) => a & b,
  OR: (a, b) => a | b,
  XOR: (a, b) => a ^ b,
};

export function parseInput(textInput) {
  const [rawWireValues, rawGates] = textInput.trim().split('\n\n');

  const inputsLookup = new Map();

  const gates = rawGates.split('\n').map((line) => {
    const [, a, rawOp, b, out] = line.match(
      /([a-z0-9]+) (AND|XOR|OR) ([a-z0-9]+) -> ([a-z0-9]+)/
    );

    const op = OPS[rawOp];

    const gate = {
      ins: [a, b],
      hasProduced: false,
      canProduce(wireValues) {
        return this.hasProduced
          ? false
          : wireValues.has(a) && wireValues.has(b);
      },
      produce(wireValues) {
        const outValue = op(wireValues.get(a), wireValues.get(b));
        wireValues.set(out, outValue);
        this.hasProduced = true;
        return out;
      },
      out,
    };

    [a, b].forEach((name) => {
      const entry = inputsLookup.get(name) || [];

      entry.push(gate);

      inputsLookup.set(name, entry);
    });

    return gate;
  });

  const wireValues = new Map();

  rawWireValues.split('\n').forEach((line) => {
    const [name, rawValue] = line.split(': ');
    wireValues.set(name, Number(rawValue));
  });

  // console.log(inputsLookup);
  // console.log(wireValues);
  // console.log(gates);

  console.log('%d wire values', wireValues.size);
  console.log('%d gates', gates.length);

  return [wireValues, gates, inputsLookup];
}
