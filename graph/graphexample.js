import Graph from './graph.js';

const graph = new Graph();
graph.addEdge('A', 'B');
graph.addEdge('B', 'C');
graph.addEdge('A', 'C');

console.log(graph.getAdjacencyList());
