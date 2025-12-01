export function parseInput(textInput) {
  const nodes = new Map();

  const pairs = textInput
    .trim()
    .split('\n')
    .map((line) => {
      const pair = line.split('-').sort();

      let node = nodes.get(pair[0]) || new Set();
      node.add(pair[1]);
      nodes.set(pair[0], node);

      node = nodes.get(pair[1]) || new Set();
      node.add(pair[0]);
      nodes.set(pair[1], node);

      return pair;
    });

  console.log('%d pairs', pairs.length);
  console.log(pairs);
  console.log('%d nodes', nodes.size);
  console.log(nodes);

  return [nodes, pairs];
}
