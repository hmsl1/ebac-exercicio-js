// Dado um array numérico qualquer sem valores repetidos, descubra qual é o índice do maior valor e o índice do menor valor.

function encontrarIndices(numeros) {
  let indiceMaior = 0;
  let indiceMenor = 0;

  for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > numeros[indiceMaior]) {
      indiceMaior = i;
    }
    if (numeros[i] < numeros[indiceMenor]) {
      indiceMenor = i;
    }
  }

  return { indiceMaior, indiceMenor };
}

module.exports = { encontrarIndices };

// Exemplos:
const lista = [45, 12, 89, 3, 27];
const lista2 = [2, 25, 95, 10, 34, 7, 18, 56, 1, 99];
console.log(encontrarIndices(lista)); 
console.log(encontrarIndices(lista2)); 