export function parseInput(textInput) {
  const [rawRgisters, rawProgram] = textInput.trim().split('\n\n');

  const registers = rawRgisters
    .split('\n')
    .map((l) => Number(l.match(/Register [A-C]: (.+)/)[1]));

  const program = rawProgram
    .match(/Program: (.+)/)[1]
    .split(',')
    .map(Number);

  console.log('registers', registers);
  console.log('program', program);

  return [registers, program];
}
