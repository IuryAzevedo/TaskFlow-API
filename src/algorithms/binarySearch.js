/**
 * Busca binária genérica em um array ordenado.
 *
 * Complexidade de tempo: O(log n)
 * Complexidade de espaço: O(1)
 *
 * @param {Array} sortedArray - array já ordenado pela chave de comparação
 * @param {*} target - valor procurado
 * @param {(item: *) => number|string} keyExtractor - extrai a chave comparável de cada item
 * @returns {number} índice do item encontrado, ou -1 se não existir
 */
function binarySearch(sortedArray, target, keyExtractor = (item) => item) {
  let low = 0;
  let high = sortedArray.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const midValue = keyExtractor(sortedArray[mid]);

    if (midValue === target) {
      return mid;
    }

    if (midValue < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1;
}

module.exports = { binarySearch };
