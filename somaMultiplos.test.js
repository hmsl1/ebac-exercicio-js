const { somarMultiplos } = require('./somaMultiplos');

describe('somarMultiplos', () => {
  test('Retorna a soma de todos os múltiplos de 5 ou 7 abaixo de 1000', () => {
    const resultado = somarMultiplos();

    expect(resultado).toBe(156361);
  });

});