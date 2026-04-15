import Graph from './graph.js';

const graph = new Graph();

// Add company nodes and their sites (directed edges)
graph.addDirectedEdge('CompanyA', 'SiteA');
graph.addDirectedEdge('CompanyA', 'SiteB');
graph.addDirectedEdge('CompanyA', 'SiteC');
graph.addDirectedEdge('CompanyB', 'SiteD');
graph.addDirectedEdge('CompanyB', 'SiteE');
graph.addDirectedEdge('CompanyC', 'SiteF');
graph.addDirectedEdge('CompanyC', 'SiteG');
graph.addDirectedEdge('CompanyC', 'SiteH');

// Add site nodes and their areas (directed edges)
graph.addDirectedEdge('SiteA', 'Area1');
graph.addDirectedEdge('SiteA', 'Area2');
graph.addDirectedEdge('SiteB', 'Area3');

// Generate hierarchical menu structure
function generateMenu(graph, startNode) {
  const menu = {};
  const adjacencyList = graph.getAdjacencyList();

  // Get immediate children (level 1)
  const immediateChildren = adjacencyList.get(startNode) || [];

  immediateChildren.forEach(child => {
    menu[startNode] = menu[startNode] || {};

    // Check if child has grandchildren (areas)
    const grandchildren = adjacencyList.get(child) || [];

    if (grandchildren.length > 0) {
      // Create array for areas
      menu[startNode][child] = grandchildren.map(area => ({ [area]: {} }));
    } else {
      // No areas, just empty object
      menu[startNode][child] = {};
    }
  });

  return menu;
}

// Generate menu from CompanyA
const companyAMenu = generateMenu(graph, 'CompanyA');
console.log('Company A Menu Structure:');
console.log(JSON.stringify(companyAMenu, null, 2));

// Generate menu from CompanyB
const companyBMenu = generateMenu(graph, 'CompanyB');
console.log('\nCompany B Menu Structure:');
console.log(JSON.stringify(companyBMenu, null, 2));

// Generate menu from CompanyC
const companyCMenu = generateMenu(graph, 'CompanyC');
console.log('\nCompany C Menu Structure:');
console.log(JSON.stringify(companyCMenu, null, 2));