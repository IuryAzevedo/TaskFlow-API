/**
 * Fila de prioridade implementada como um heap binário (min-heap por padrão).
 *
 * Usada pela camada de serviço para retornar as tarefas mais urgentes
 * primeiro (endpoint GET /api/tasks?sort=priority) sem precisar reordenar
 * a coleção inteira a cada inserção.
 *
 * Complexidade:
 *  - insert: O(log n)
 *  - extractTop: O(log n)
 *  - peek: O(1)
 */
class PriorityQueue {
  /**
   * @param {(a: *, b: *) => number} compareFn - retorna < 0 se `a` tem prioridade sobre `b`
   */
  constructor(compareFn = (a, b) => a - b) {
    this.heap = [];
    this.compareFn = compareFn;
  }

  get size() {
    return this.heap.length;
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  peek() {
    return this.heap[0];
  }

  insert(value) {
    this.heap.push(value);
    this._bubbleUp(this.heap.length - 1);
    return this;
  }

  extractTop() {
    if (this.isEmpty()) return undefined;

    const top = this.heap[0];
    const last = this.heap.pop();

    if (this.heap.length > 0) {
      this.heap[0] = last;
      this._bubbleDown(0);
    }

    return top;
  }

  toSortedArray() {
    const clone = new PriorityQueue(this.compareFn);
    clone.heap = [...this.heap];

    const result = [];
    while (!clone.isEmpty()) {
      result.push(clone.extractTop());
    }
    return result;
  }

  _bubbleUp(index) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.compareFn(this.heap[index], this.heap[parentIndex]) < 0) {
        this._swap(index, parentIndex);
        index = parentIndex;
      } else {
        break;
      }
    }
  }

  _bubbleDown(index) {
    const n = this.heap.length;
    let current = index;
    let shouldContinue = true;

    while (shouldContinue) {
      const left = 2 * current + 1;
      const right = 2 * current + 2;
      let smallest = current;

      if (left < n && this.compareFn(this.heap[left], this.heap[smallest]) < 0) {
        smallest = left;
      }
      if (right < n && this.compareFn(this.heap[right], this.heap[smallest]) < 0) {
        smallest = right;
      }

      if (smallest === current) {
        shouldContinue = false;
      } else {
        this._swap(current, smallest);
        current = smallest;
      }
    }
  }

  _swap(i, j) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }
}

module.exports = { PriorityQueue };
