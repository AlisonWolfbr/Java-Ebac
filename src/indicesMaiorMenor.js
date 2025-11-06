function indicesMaiorMenor(array) {
  let indiceMaior = 0;
  let indiceMenor = 0;

  for (let i = 1; i < array.length; i++) {
    if (array[i] > array[indiceMaior]) indiceMaior = i;
    if (array[i] < array[indiceMenor]) indiceMenor = i;
  }

  return { indiceMaior, indiceMenor };
}

const exemplo = [10, 5, 30, 2, 25];
console.log("Array:", exemplo);
console.log("Índices:", indicesMaiorMenor(exemplo));

module.exports = indicesMaiorMenor;
