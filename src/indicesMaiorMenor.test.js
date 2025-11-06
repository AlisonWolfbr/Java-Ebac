const indicesMaiorMenor = require('./indicesMaiorMenor');

test('Deve retornar os índices corretos do maior e menor valor', () => {
  const arr = [10, 5, 30, 2, 25];
  const resultado = indicesMaiorMenor(arr);
  expect(resultado.indiceMaior).toBe(2);
  expect(resultado.indiceMenor).toBe(3);
});

test('Deve funcionar com array crescente', () => {
  const arr = [1, 2, 3, 4, 5];
  const resultado = indicesMaiorMenor(arr);
  expect(resultado.indiceMaior).toBe(4);
  expect(resultado.indiceMenor).toBe(0);
});

test('Deve lançar erro para array vazio', () => {
  expect(() => indicesMaiorMenor([])).toThrow();
});