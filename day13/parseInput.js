export function parseInput(textInput) {
  const blocks = textInput.trim().split('\n\n');

  const games = [];

  for (const block of blocks) {
    const [aConfig, bConfig, prize] = block.split('\n');

    const [, aX, aY] = aConfig.match(/Button A: X\+(\d+), Y\+(\d+)/);
    const [, bX, bY] = bConfig.match(/Button B: X\+(\d+), Y\+(\d+)/);
    const [, pX, pY] = prize.match(/Prize: X=(\d+), Y=(\d+)/);

    games.push([
      [Number(aX), Number(aY)],
      [Number(bX), Number(bY)],
      [Number(pX), Number(pY)],
    ]);
  }

  console.log(games);

  return games;
}
