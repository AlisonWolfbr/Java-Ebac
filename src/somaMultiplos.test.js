const somaMultiplos = require('./somaMultiplos');

test('Deve retornar a soma correta dos múltiplos de 5 ou 7 abaixo de 1000', () => {
  const resultado = somaMultiplos();
  expect(resultado).toBe(156361);
});