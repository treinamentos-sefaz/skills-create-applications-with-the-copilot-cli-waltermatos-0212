const { execFileSync, spawnSync } = require('child_process');
const path = require('path');
const { calculate } = require('../calculator');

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

describe('operação inválida', () => {
  test('lança erro', () => {
    expect(() => calculate('pow', 2, 3)).toThrow('Operação inválida');
  });
});

describe('CLI', () => {
  test.each([
    [['add', '2', '3'], '5'],
    [['sub', '10', '4'], '6'],
    [['*', '45', '2'], '90'],
    [['div', '20', '5'], '4'],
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
  test('argumentos faltando mostram uso', () => {
    const r = run('add', '1');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Uso:');
  });
});
