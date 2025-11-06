const calcularMDC = require('./mdc');

test('Deve calcular corretamente o MDC entre dois números', () => {
  expect(calcularMDC(24, 36)).toBe(12);
  expect(calcularMDC(10, 5)).toBe(5);
  expect(calcularMDC(7, 13)).toBe(1);
  expect(calcularMDC(-8, 12)).toBe(4);
});