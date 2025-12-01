export function parseInput(textInput) {
  const [rawPatterns, rawDesigns] = textInput.trim().split('\n\n');

  const designs = rawDesigns.split('\n');
  const patterns = rawPatterns.split(', ');

  const partsLookup = new Map();

  // for (let i = 0; i < patterns.length; i += 1) {
  //   const source = patterns[i];
  //   const parts = new Set();

  //   if (source.length === 1) {
  //     parts.add({ 0: source });
  //     partsLookup.set(source, parts);
  //     continue;
  //   }

  //   for (let j = i + 1; j < patterns.length; j += 1) {
  //     const target = patterns[j];
  //     const matches = source.matchAll(new RegExp(target, 'g'));

  //     for (const { index } of matches) {
  //       parts.add({ [index]: target });
  //     }
  //   }

  //   partsLookup.set(source, parts);
  // }

  console.log('designs', designs);
  console.log('patterns', patterns);
  // console.log('partsLookup', partsLookup);

  return [designs, patterns, partsLookup];
}
