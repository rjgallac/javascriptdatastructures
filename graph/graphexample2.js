import Graph from './graph.js';

const graph = new Graph();
graph.addEdge('CompanyA', 'SiteA');
graph.addEdge('CompanyA', 'SiteB');
graph.addEdge('CompanyA', 'SiteC');
graph.addEdge('CompanyB', 'SiteD');
graph.addEdge('CompanyB', 'SiteE');
graph.addEdge('CompanyC', 'SiteF');
graph.addEdge('CompanyC', 'SiteG');
graph.addEdge('CompanyC', 'SiteH');

graph.addEdge('SiteA','Area1');
graph.addEdge('SiteA','Area2');
graph.addEdge('SiteB','Area3');

console.log(graph.getAdjacencyList());
