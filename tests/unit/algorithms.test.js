const { binarySearch } = require('../../src/algorithms/binarySearch');
const { mergeSort } = require('../../src/algorithms/mergeSort');
const { PriorityQueue } = require('../../src/algorithms/priorityQueue');
const { LinkedList } = require('../../src/algorithms/linkedList');

describe('binarySearch', () => {
  it('encontra um elemento existente em um array ordenado', () => {
    const array = [1, 3, 5, 7, 9, 11];
    expect(binarySearch(array, 7)).toBe(3);
  });

  it('retorna -1 quando o elemento não existe', () => {
    const array = [1, 3, 5, 7, 9, 11];
    expect(binarySearch(array, 4)).toBe(-1);
  });

  it('funciona com um keyExtractor customizado', () => {
    const array = [{ name: 'ana' }, { name: 'bruno' }, { name: 'carlos' }];
    expect(binarySearch(array, 'bruno', (item) => item.name)).toBe(1);
  });

  it('lida corretamente com array vazio', () => {
    expect(binarySearch([], 1)).toBe(-1);
  });
});

describe('mergeSort', () => {
  it('ordena números em ordem crescente', () => {
    const input = [5, 3, 8, 1, 9, 2];
    expect(mergeSort(input)).toEqual([1, 2, 3, 5, 8, 9]);
  });

  it('não modifica o array original (imutabilidade)', () => {
    const input = [3, 1, 2];
    mergeSort(input);
    expect(input).toEqual([3, 1, 2]);
  });

  it('ordena objetos com uma função de comparação customizada', () => {
    const input = [{ age: 30 }, { age: 20 }, { age: 25 }];
    const sorted = mergeSort(input, (a, b) => a.age - b.age);
    expect(sorted.map((p) => p.age)).toEqual([20, 25, 30]);
  });

  it('lida com arrays de 0 e 1 elemento', () => {
    expect(mergeSort([])).toEqual([]);
    expect(mergeSort([42])).toEqual([42]);
  });
});

describe('PriorityQueue', () => {
  it('extrai elementos em ordem de prioridade (menor primeiro)', () => {
    const pq = new PriorityQueue();
    [5, 1, 4, 2, 3].forEach((n) => pq.insert(n));

    const result = [];
    while (!pq.isEmpty()) {
      result.push(pq.extractTop());
    }

    expect(result).toEqual([1, 2, 3, 4, 5]);
  });

  it('toSortedArray retorna elementos ordenados sem esvaziar o heap original', () => {
    const pq = new PriorityQueue();
    [3, 1, 2].forEach((n) => pq.insert(n));

    const sorted = pq.toSortedArray();

    expect(sorted).toEqual([1, 2, 3]);
    expect(pq.size).toBe(3);
  });
});

describe('LinkedList', () => {
  it('adiciona elementos e preserva a ordem de inserção', () => {
    const list = new LinkedList();
    list.append('a').append('b').append('c');

    expect(list.toArray()).toEqual(['a', 'b', 'c']);
    expect(list.length).toBe(3);
  });
});
