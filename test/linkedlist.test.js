import test from 'node:test';
import assert from 'node:assert';
import { LinkedList } from '../linkedlist/linkedlist.js';

test('LinkedList', async (t) => {
    await t.test('append - adds a node to the end of an empty list', () => {
        const list = new LinkedList();
        list.append(10);
        assert.strictEqual(list.head.value, 10);
        assert.strictEqual(list.tail.value, 10);
        assert.strictEqual(list.head.next, null);
    });

    await t.test('append - adds multiple nodes to the end', () => {
        const list = new LinkedList();
        list.append(10);
        list.append(20);
        list.append(30);
        
        assert.strictEqual(list.head.value, 10);
        assert.strictEqual(list.head.next.value, 20);
        assert.strictEqual(list.tail.value, 30);
    });

    await t.test('prepend - adds a node to the beginning of an empty list', () => {
        const list = new LinkedList();
        list.prepend(10);
        assert.strictEqual(list.head.value, 10);
        assert.strictEqual(list.tail.value, 10);
    });

    await t.test('prepend - adds multiple nodes to the beginning', () => {
        const list = new LinkedList();
        list.prepend(10);
        list.prepend(20);
        list.prepend(30);
        
        assert.strictEqual(list.head.value, 30);
        assert.strictEqual(list.head.next.value, 20);
        assert.strictEqual(list.head.next.next.value, 10);
        assert.strictEqual(list.tail.value, 10);
    });

    await t.test('delete - removes a node from the beginning', () => {
        const list = new LinkedList();
        list.append(10);
        list.append(20);
        list.append(30);
        
        list.delete(10);
        assert.strictEqual(list.head.value, 20);
    });

    await t.test('delete - removes a node from the middle', () => {
        const list = new LinkedList();
        list.append(10);
        list.append(20);
        list.append(30);
        
        list.delete(20);
        assert.strictEqual(list.head.value, 10);
        assert.strictEqual(list.head.next.value, 30);
    });

    await t.test('delete - removes a node from the end', () => {
        const list = new LinkedList();
        list.append(10);
        list.append(20);
        list.append(30);
        
        list.delete(30);
        assert.strictEqual(list.tail.value, 20);
        assert.strictEqual(list.tail.next, null);
    });

    await t.test('delete - handles deleting from single-node list', () => {
        const list = new LinkedList();
        list.append(10);
        
        list.delete(10);
        assert.strictEqual(list.head, null);
        assert.strictEqual(list.tail, null);
    });

    await t.test('delete - handles deleting from empty list', () => {
        const list = new LinkedList();
        list.delete(10); // Should not throw
        assert.strictEqual(list.head, null);
        assert.strictEqual(list.tail, null);
    });

    await t.test('delete - does nothing when value not found', () => {
        const list = new LinkedList();
        list.append(10);
        list.append(20);
        
        list.delete(99);
        assert.strictEqual(list.head.value, 10);
        assert.strictEqual(list.tail.value, 20);
    });

    await t.test('mixed operations - append and prepend together', () => {
        const list = new LinkedList();
        list.append(10);
        list.prepend(5);
        list.append(20);
        
        assert.strictEqual(list.head.value, 5);
        assert.strictEqual(list.head.next.value, 10);
        assert.strictEqual(list.tail.value, 20);
    });

    await t.test('mixed operations - append, prepend, and delete', () => {
        const list = new LinkedList();
        list.append(10);
        list.prepend(5);
        list.append(20);
        list.delete(10);
        
        assert.strictEqual(list.head.value, 5);
        assert.strictEqual(list.head.next.value, 20);
        assert.strictEqual(list.tail.value, 20);
    });
});
