const { execFileSync, spawnSync } = require('child_process');
const path = require('path');
const { calculate, modulo, power, squareRoot } = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');
const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

describe('adição', () => {
  test.each(['add', '+'])('2 + 3 = 5 (%s)', (op) => {
    expect(calculate(op, 2, 3)).toBe(5);
  });
  test('negativos e zero', () => {
    expect(calculate('add', -2, -3)).toBe(-5);
    expect(calculate('add', 0, 0)).toBe(0);
    expect(calculate('add', -5, 5)).toBe(0);
  });
  test('decimais', () => {
    expect(calculate('add', 0.5, 0.25)).toBeCloseTo(0.75);
    expect(calculate('add', 0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe('subtração', () => {
  test.each(['sub', 'subtract', '-'])('10 - 4 = 6 (%s)', (op) => {
    expect(calculate(op, 10, 4)).toBe(6);
  });
  test('resultado negativo e zero', () => {
    expect(calculate('sub', 4, 10)).toBe(-6);
    expect(calculate('sub', 7, 7)).toBe(0);
  });
  test('decimais', () => {
    expect(calculate('sub', 1.5, 0.5)).toBeCloseTo(1);
  });
});

describe('multiplicação', () => {
  test.each(['mul', 'multiply', 'x', '*'])('45 * 2 = 90 (%s)', (op) => {
    expect(calculate(op, 45, 2)).toBe(90);
  });
  test('por zero e por negativo', () => {
    expect(calculate('mul', 5, 0)).toBe(0);
    expect(calculate('mul', -3, 4)).toBe(-12);
    expect(calculate('mul', -3, -4)).toBe(12);
  });
  test('decimais', () => {
    expect(calculate('mul', 4, 2.5)).toBe(10);
  });
});

describe('divisão', () => {
  test.each(['div', 'divide', '/'])('20 / 5 = 4 (%s)', (op) => {
    expect(calculate(op, 20, 5)).toBe(4);
  });
  test('resultado decimal e negativo', () => {
    expect(calculate('div', 1, 4)).toBe(0.25);
    expect(calculate('div', -10, 2)).toBe(-5);
  });
  test('zero dividido por número', () => {
    expect(calculate('div', 0, 5)).toBe(0);
  });
  test('divisão por zero lança erro', () => {
    expect(() => calculate('div', 1, 0)).toThrow('Divisão por zero');
    expect(() => calculate('/', 0, 0)).toThrow('Divisão por zero');
  });
});

describe('módulo', () => {
  test.each(['mod', 'modulo', '%'])('5 %% 2 = 1 (%s)', (op) => {
    expect(calculate(op, 5, 2)).toBe(1);
  });
  test('divisível retorna 0', () => {
    expect(modulo(10, 5)).toBe(0);
  });
  test('dividendo menor que divisor', () => {
    expect(modulo(2, 5)).toBe(2);
  });
  test('negativos seguem o sinal do dividendo', () => {
    expect(modulo(-5, 2)).toBe(-1);
    expect(modulo(5, -2)).toBe(1);
  });
  test('decimais', () => {
    expect(modulo(5.5, 2)).toBeCloseTo(1.5);
  });
  test('módulo por zero lança erro', () => {
    expect(() => modulo(5, 0)).toThrow('Módulo por zero');
    expect(() => calculate('mod', 0, 0)).toThrow('Módulo por zero');
  });
});

describe('potência', () => {
  test.each(['pow', 'power', '^'])('2 ^ 3 = 8 (%s)', (op) => {
    expect(calculate(op, 2, 3)).toBe(8);
  });
  test('expoente zero e um', () => {
    expect(power(7, 0)).toBe(1);
    expect(power(0, 0)).toBe(1);
    expect(power(7, 1)).toBe(7);
  });
  test('expoente negativo', () => {
    expect(power(2, -2)).toBe(0.25);
  });
  test('base negativa', () => {
    expect(power(-2, 3)).toBe(-8);
    expect(power(-2, 2)).toBe(4);
  });
  test('expoente fracionário', () => {
    expect(power(9, 0.5)).toBe(3);
  });
  test('base zero com expoente negativo é Infinity', () => {
    expect(power(0, -1)).toBe(Infinity);
  });
});

describe('raiz quadrada', () => {
  test.each(['sqrt', 'squareRoot'])('√16 = 4 (%s)', (op) => {
    expect(calculate(op, 16)).toBe(4);
  });
  test('zero e um', () => {
    expect(squareRoot(0)).toBe(0);
    expect(squareRoot(1)).toBe(1);
  });
  test('não quadrado perfeito', () => {
    expect(squareRoot(2)).toBeCloseTo(1.41421356);
  });
  test('decimal', () => {
    expect(squareRoot(0.25)).toBe(0.5);
  });
  test('número negativo lança erro', () => {
    expect(() => squareRoot(-4)).toThrow('número negativo');
    expect(() => calculate('sqrt', -1)).toThrow('número negativo');
  });
});

describe('operação inválida', () => {
  test('lança erro', () => {
    expect(() => calculate('foo', 2, 3)).toThrow('Operação inválida');
  });
});

describe('CLI', () => {
  test.each([
    [['add', '2', '3'], '5'],
    [['sub', '10', '4'], '6'],
    [['*', '45', '2'], '90'],
    [['div', '20', '5'], '4'],
    [['mod', '5', '2'], '1'],
    [['%', '5', '2'], '1'],
    [['pow', '2', '3'], '8'],
    [['^', '2', '3'], '8'],
    [['sqrt', '16'], '4'],
  ])('%j imprime %s', (args, expected) => {
    expect(execFileSync('node', [CLI, ...args], { encoding: 'utf8' }).trim()).toBe(expected);
  });

  test('divisão por zero sai com código 1', () => {
    const r = run('div', '1', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Divisão por zero');
  });
  test('operando inválido sai com código 1', () => {
    const r = run('add', 'a', '1');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('números válidos');
  });
  test('módulo por zero sai com código 1', () => {
    const r = run('mod', '5', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Módulo por zero');
  });
  test('raiz quadrada de negativo sai com código 1', () => {
    const r = run('sqrt', '-4');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('número negativo');
  });
  test('sqrt com operando extra mostra uso', () => {
    const r = run('sqrt', '4', '2');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Uso:');
  });
  test('argumentos faltando mostram uso', () => {
    const r = run('add', '1');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Uso:');
  });
});
