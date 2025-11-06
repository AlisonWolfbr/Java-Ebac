function calcularMDC(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

console.log("MDC(24, 36) =", calcularMDC(24, 36));

module.exports = calcularMDC;
