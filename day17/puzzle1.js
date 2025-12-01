import { parseInput } from './parseInput.js';
// import textInput from './sample.js';
import textInput from './input.js';

function buildInstructions(registers, output) {
  function combo(operand) {
    if (operand >= 0 && operand <= 3) {
      return operand;
    }
    if (operand >= 4 && operand <= 6) {
      return registers[operand - 4];
    }
    throw `Invalid operand ${operand}!`;
  }

  return [
    // 0
    function adv(operand) {
      const result = Math.trunc(registers[0] / 2 ** combo(operand));
      registers[0] = result;
    },
    // 1
    function bxl(operand) {
      const result = registers[1] ^ operand;
      registers[1] = result;
    },
    // 2
    function bst(operand) {
      const result = combo(operand) % 8;
      registers[1] = result;
    },
    // 3
    function jnz(operand) {
      if (registers[0] === 0) {
        return;
      }
      return operand;
    },
    // 4
    function bxc() {
      const result = registers[1] ^ registers[2];
      registers[1] = result;
    },
    // 5
    function out(operand) {
      const result = combo(operand) % 8;
      output.push(result);
    },
    // 6
    function bdv(operand) {
      const result = Math.trunc(registers[0] / 2 ** combo(operand));
      registers[1] = result;
    },
    // 7
    function cdv(operand) {
      const result = Math.trunc(registers[0] / 2 ** combo(operand));
      registers[2] = result;
    },
  ];
}

function solve(input) {
  const output = [];
  const [registers, program] = input;
  const instructions = buildInstructions(registers, output);

  let pointer = 0;

  while (pointer < program.length) {
    const nextPointer = instructions[program[pointer]](program[pointer + 1]);
    pointer = nextPointer ?? pointer + 2;
  }

  return output.join(',');
}

const output = solve(parseInput(textInput));

console.log('→', output);
