const calcularMDC = require('./src/mdc');
const indicesMaiorMenor = require('./src/indicesMaiorMenor');
const somaMultiplos = require('./src/somaMultiplos');

console.log("\n=== DESAFIOS EBAC ===");

// 1. MDC
console.log("\n1️⃣  Máximo Divisor Comum (MDC):");
console.log("MDC(24, 36) =", calcularMDC(24, 36));

// 2. Índices Maior/Menor
console.log("\n2️⃣  Índices do Maior e Menor valor:");
const array = [10, 5, 30, 2, 25];
console.log("Array:", array);
console.log("Resultado:", indicesMaiorMenor(array));

// 3. Soma dos múltiplos
console.log("\n3️⃣  Soma dos múltiplos de 5 ou 7 abaixo de 1000:");
console.log("Resultado =", somaMultiplos());
