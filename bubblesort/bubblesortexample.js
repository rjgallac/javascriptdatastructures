import { BubbleSort } from './bubblesort.js';

const bubbleSort = new BubbleSort([64, 34, 25, 12, 22, 11, 90]);
console.log('Unsorted array:');
bubbleSort.print(); // [64, 34, 25, 12, 22, 11, 90]

bubbleSort.sort();
console.log('Sorted array:');
bubbleSort.print(); // [11, 12, 22, 25, 34, 64, 90]
