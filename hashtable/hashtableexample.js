import { Hashtable } from './hashtable.js';

const table = new Hashtable();

table.set('name', 'Alice');
table.set('age', 30);
table.set('city', 'Wonderland');

console.log('Get name:', table.get('name')); // Alice
console.log('Has age:', table.has('age')); // true
console.log('Get missing key:', table.get('occupation')); // undefined
