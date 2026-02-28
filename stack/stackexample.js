import { Stack } from './stack.js';

const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);

console.log('Top:', stack.peek()); // 30
console.log('Pop:', stack.pop()); // 30
console.log('Top after pop:', stack.peek()); // 20
console.log('Is empty?', stack.isEmpty()); // false
console.log('Size:', stack.size()); // 2)