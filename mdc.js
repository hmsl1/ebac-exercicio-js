// Calcule o MDC (máximo divisor comum) entre dois números.

function calcularMDC(a, b) {
  while (b !== 0) {
    let resto = a % b;
    a = b;
    b = resto;
  }
  return a;
}

module.exports = { calcularMDC };

// Exemplos:
console.log(calcularMDC(18, 12)); // Resultado: 6
console.log(calcularMDC(20, 10)); // Resultado: 10
console.log(calcularMDC(35, 14)); // Resultado: 7