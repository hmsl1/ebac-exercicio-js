const { encontrarIndices } = require('./maiorMenor');
 
describe('encontrarIndices', () => {
  test('Encontra o índice do maior e do menor valor em uma lista simples', () => {
    const lista = [45, 12, 89, 3, 27];
    const resultado = encontrarIndices(lista);
 
    expect(resultado).toEqual({ indiceMaior: 2, indiceMenor: 3 });
  });

  test('Retorna índice 0 para ambos quando há um único elemento', () => {
    const lista = [42];
    const resultado = encontrarIndices(lista);
 
    expect(resultado).toEqual({ indiceMaior: 0, indiceMenor: 0 });
  });

  test('Funciona corretamente com valores negativos', () => {
    const lista = [-5, -20, -1, -30, 10];
    const resultado = encontrarIndices(lista);
 
    expect(resultado).toEqual({ indiceMaior: 4, indiceMenor: 3 });
  });
});
 