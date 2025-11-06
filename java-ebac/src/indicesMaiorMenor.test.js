const indicesMaiorMenor = require('./indicesMaiorMenor');
test('Deve retornar os índices corretos do maior e menor valor', () =
  const arr = [10, 5, 30, 2, 25];
  const resultado = indicesMaiorMenor(arr);
  expect(resultado.indiceMaior).toBe(2);
  expect(resultado.indiceMenor).toBe(3);
});
