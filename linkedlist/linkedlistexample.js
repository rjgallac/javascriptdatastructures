import { LinkedList } from './linkedlist.js';

const list = new LinkedList();
list.append(10);
list.prepend(5);
list.append(20);
list.print(); // 5\n10\n20
list.delete(10);
list.print(); // 5\n20
