/*
 * Quicksort implementation (ESM)
 * Exports:
 * - `quicksort(arr)` -> returns a new sorted array (non-mutating)
 * - `quickSortInPlace(arr, left, right)` -> sorts array in-place
 */

class QuickSort {
  constructor(array = []) {
    if (!Array.isArray(array)) throw new TypeError('Expected an array');
    this.array = array.slice();
  }

  // return a new sorted array (non-mutating)
  sort() {
    const a = this.array.slice();
    QuickSort._quickSortInPlace(a, 0, a.length - 1);
    return a;
  }

  // sort the internal array in-place and return it
  sortInPlace() {
    QuickSort._quickSortInPlace(this.array, 0, this.array.length - 1);
    return this.array;
  }

  static _quickSortInPlace(arr, left = 0, right = arr.length - 1) {
    if (left >= right) return;
    const pivotIndex = QuickSort._partition(arr, left, right);
    QuickSort._quickSortInPlace(arr, left, pivotIndex - 1);
    QuickSort._quickSortInPlace(arr, pivotIndex + 1, right);
  }

  static _partition(arr, left, right) {
    const pivot = arr[right];
    let i = left;
    for (let j = left; j < right; j++) {
      if (arr[j] < pivot) {
        const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        i++;
      }
    }
    const tmp = arr[i]; arr[i] = arr[right]; arr[right] = tmp;
    return i;
  }
}

export { QuickSort };
