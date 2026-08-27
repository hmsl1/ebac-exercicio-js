const { calcularMDC } = require('./mdc');

describe('calcularMDC', () => {
  test('Calcula o MDC entre 18 e 12', () => {
    expect(calcularMDC(18, 12)).toBe(6);
  });

  test('Calcula o MDC entre 35 e 14', () => {
    expect(calcularMDC(35, 14)).toBe(7);
  });

  test('Funciona quando o primeiro número é menor que o segundo', () => {
    expect(calcularMDC(12, 18)).toBe(6);
  });

  test('Retorna o número quando um dos valores é 0', () => {
    expect(calcularMDC(15, 0)).toBe(15);
  });
});