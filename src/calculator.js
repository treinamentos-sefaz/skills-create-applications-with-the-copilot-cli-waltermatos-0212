#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add | +   adição
 *   sub | -   subtração
 *   mul | x | *   multiplicação
 *   div | /   divisão (divisão por zero retorna erro)
 *   mod | %   módulo: resto da divisão (módulo por zero retorna erro)
 *   pow | ^   potência: base elevada ao expoente
 *   sqrt      raiz quadrada (um operando; negativos retornam erro)
 *
 * Uso: node src/calculator.js <operação> <número1> [número2]
 * Ex.: node src/calculator.js add 2 3
 *      node src/calculator.js sqrt 16
 */

// Módulo (modulo): resto da divisão de a por b (erro se b for zero)
function modulo(a, b) {
  if (b === 0) throw new Error('Módulo por zero não é permitido.');
  return a % b;
}

// Potência (power): base elevada a exponent
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Raiz quadrada (squareRoot): raiz de n (erro se n for negativo)
function squareRoot(n) {
  if (n < 0) throw new Error('Raiz quadrada de número negativo não é permitida.');
  return Math.sqrt(n);
}

const operations = {
  // Adição (addition): a + b
  addition: (a, b) => a + b,
  // Subtração (subtraction): a - b
  subtraction: (a, b) => a - b,
  // Multiplicação (multiplication): a * b
  multiplication: (a, b) => a * b,
  // Divisão (division): a / b (erro se b for zero)
  division: (a, b) => {
    if (b === 0) throw new Error('Divisão por zero não é permitida.');
    return a / b;
  },
  modulo,
  power,
  squareRoot: (n) => squareRoot(n),
};

const aliases = {
  add: 'addition', addition: 'addition', '+': 'addition',
  sub: 'subtraction', subtract: 'subtraction', subtraction: 'subtraction', '-': 'subtraction',
  mul: 'multiplication', multiply: 'multiplication', multiplication: 'multiplication', x: 'multiplication', '*': 'multiplication',
  div: 'division', divide: 'division', division: 'division', '/': 'division',
  mod: 'modulo', modulo: 'modulo', '%': 'modulo',
  pow: 'power', power: 'power', '^': 'power',
  sqrt: 'squareRoot', squareRoot: 'squareRoot',
};

function calculate(op, a, b) {
  const name = aliases[op];
  if (!name) throw new Error(`Operação inválida: "${op}". Use add, sub, mul, div, mod, pow ou sqrt.`);
  return operations[name](a, b);
}

function main(argv) {
  const [op, rawA, rawB] = argv;
  const expected = aliases[op] === 'squareRoot' ? 2 : 3;
  if (argv.length !== expected) {
    console.error('Uso: node src/calculator.js <add|sub|mul|div|mod|pow> <número1> <número2>');
    console.error('     node src/calculator.js sqrt <número>');
    process.exit(1);
  }
  const a = Number(rawA);
  const b = expected === 3 ? Number(rawB) : 0;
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

module.exports = { calculate, modulo, power, squareRoot };
