import { FifoQueue } from './fifoqueue.js'; // Fix import syntax

const queue = new FifoQueue();
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log('Front:', queue.front()); // 10
console.log('Dequeue:', queue.dequeue()); // 10
console.log('Front after dequeue:', queue.front()); // 20
console.log('Is empty?', queue.isEmpty()); // false
console.log('Size:', queue.size()); // 2