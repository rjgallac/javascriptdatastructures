import { BST } from './binarysearchtree.js';

const tree = new BST();
tree.insert(10);
tree.insert(5);
tree.insert(15);
tree.insert(3);
tree.insert(7);

console.log(tree.search(10)); // true
console.log(tree.search(7));  // true
console.log(tree.search(12)); // false
