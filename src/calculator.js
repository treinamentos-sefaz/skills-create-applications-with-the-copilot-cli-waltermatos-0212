#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add | +   adição
 *   sub | -   subtração
 *   mul | x | *   multiplicação
 *   div | /   divisão (divisão por zero retorna erro)
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Ex.: node src/calculator.js add 2 3
 */

const operations = {
  // Adição: a + b
  add: (a, b) => a + b,
  // Subtração: a - b
  subtract: (a, b) => a - b,
  // Multiplicação: a * b
  multiply: (a, b) => a * b,
  // Divisão: a / b (erro se b for zero)
  divide: (a, b) => {
    if (b === 0) throw new Error('Divisão por zero não é permitida.');
    return a / b;
  },
};

const aliases = {
  add: 'add', '+': 'add',
  sub: 'subtract', subtract: 'subtract', '-': 'subtract',
  mul: 'multiply', multiply: 'multiply', x: 'multiply', '*': 'multiply',
  div: 'divide', divide: 'divide', '/': 'divide',
};

function calculate(op, a, b) {
  const name = aliases[op];
  if (!name) throw new Error(`Operação inválida: "${op}". Use add, sub, mul ou div.`);
  return operations[name](a, b);
}

function main(argv) {
  const [op, rawA, rawB] = argv;
  if (argv.length !== 3) {
    console.error('Uso: node src/calculator.js <add|sub|mul|div> <número1> <número2>');
    process.exit(1);
  }
  const a = Number(rawA);
  const b = Number(rawB);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    console.error('Erro: os operandos devem ser números válidos.');
    process.exit(1);
  }
  try {
    console.log(calculate(op, a, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) main(process.argv.slice(2));

module.exports = { calculate };
