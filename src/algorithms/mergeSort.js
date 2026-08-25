/**
 * Merge sort estável e genérico.
 *
 * Complexidade de tempo: O(n log n) em todos os casos
 * Complexidade de espaço: O(n)
 *
 * Optamos por merge sort (em vez do sort nativo) para garantir estabilidade
 * previsível e como demonstração de um algoritmo clássico de ordenação.
 *
 * @param {Array} array
 * @param {(a: *, b: *) => number} compareFn - mesma semântica de Array.prototype.sort
 * @returns {Array} novo array ordenado (não modifica o original)
 */
function mergeSort(array, compareFn = (a, b) => (a > b ? 1 : a < b ? -1 : 0)) {
  if (array.length <= 1) {
    return [...array];
  }

  const middle = Math.floor(array.length / 2);
  const left = mergeSort(array.slice(0, middle), compareFn);
  const right = mergeSort(array.slice(middle), compareFn);

  return merge(left, right, compareFn);
}

function merge(left, right, compareFn) {
  const result = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (compareFn(left[i], right[j]) <= 0) {
      result.push(left[i]);
      i += 1;
    } else {
      result.push(right[j]);
      j += 1;
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

module.exports = { mergeSort };
