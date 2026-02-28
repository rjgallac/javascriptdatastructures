/* quicksortexample.js — simple runners to demonstrate quicksort */

'use strict';

import { QuickSort } from './quicksort.js';

function randArray(n, max = 100) {
  const a = [];
  for (let i = 0; i < n; i++) a.push(Math.floor(Math.random() * max));
  return a;
}

function show(title, arr) {
  console.log(title + ':', JSON.stringify(arr));
}

// Example 1: small array using class instance
const qs1 = new QuickSort([3, 6, 1, 8, 4, 5, 2]);
show('Original', qs1.array);
show('Sorted (non-mutating) via instance.sort()', qs1.sort());
show('After non-mutating call (original unchanged)', qs1.array);

// Example 2: in-place sort using instance
const qs2 = new QuickSort([9, 3, 7, 3, 2, 8, 1]);
show('\nOriginal (in-place)', qs2.array);
qs2.sortInPlace();
show('After sortInPlace()', qs2.array);

// Example 3: random array demonstration
const r = randArray(12, 50);
show('\nRandom Original', r);
show('Random Sorted', new QuickSort(r).sort());

// Example 4: edge cases
show('\nEmpty array', new QuickSort([]).sort());
show('Single element', new QuickSort([42]).sort());
show('All equal', new QuickSort([5,5,5,5]).sort());

console.log('\nQuicksort examples complete.');
