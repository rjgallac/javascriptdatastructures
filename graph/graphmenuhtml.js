import Graph from './graph.js';
import fs from 'fs';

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


// Convert menu object to HTML (handles arrays for areas)
function menuToHTMLWithArrays(menu, level = 0) {
  let html = '<ul>';

  for (const [label, children] of Object.entries(menu)) {
    // Check if children is an array (areas)
    if (Array.isArray(children)) {
      // This is a site with areas
      html += `
        <li>
          <details>
            <summary>${label}</summary>
            <ul>
              ${children.map(area => `
                <li>
                  <details>
                    <summary>${Object.keys(area)[0]}</summary>
                    test
                  </details>
                </li>
              `).join('')}
            </ul>
          </details>
        </li>
      `;
    } else {
      // This is a company with sites
      const hasChildren = Object.keys(children).length > 0;

      if (hasChildren) {
        html += `
          <li>
            <details>
              <summary>${label}</summary>
              ${menuToHTMLWithArrays(children, level + 1)}
            </details>
          </li>
        `;
      } else {
        html += `
          <li>
           <details>
            <summary>${label}</summary>
              test
            </details>
          </li>
        `;
      }
    }
  }

  html += '</ul>';
  return html;
}

// Generate and display menus
const companyAMenu = generateMenu(graph, 'CompanyA');
const companyBMenu = generateMenu(graph, 'CompanyB');
const companyCMenu = generateMenu(graph, 'CompanyC');

console.log('Company A Menu (HTML):');
console.log(menuToHTMLWithArrays(companyAMenu));

console.log('\nCompany B Menu (HTML):');
console.log(menuToHTMLWithArrays(companyBMenu));

console.log('\nCompany C Menu (HTML):');
console.log(menuToHTMLWithArrays(companyCMenu));

// Save to file for preview
const fullHTML = `
<!DOCTYPE html>
<html>
<head>
  <title>Company Menu Structure</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      padding: 20px;
      background-color: #f5f5f5;
    }
    .menu-container {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 20px;
    }
    details {
      margin: 10px 0;
    }
    summary {
      cursor: pointer;
      padding: 8px 12px;
      background: #e3f2fd;
      border-radius: 4px;
      font-weight: bold;
    }
    a {
      display: block;
      padding: 8px 12px;
      color: #1976d2;
      text-decoration: none;
    }
    a:hover {
      background: #e3f2fd;
    }
    ul {
      list-style: none;
      padding-left: 20px;
    }
  </style>
</head>
<body>
  <h1>Company Menu Structure</h1>

  <div class="menu-container">
    <h2>Company A</h2>
    ${menuToHTMLWithArrays(companyAMenu)}
  </div>

  <div class="menu-container">
    <h2>Company B</h2>
    ${menuToHTMLWithArrays(companyBMenu)}
  </div>

  <div class="menu-container">
    <h2>Company C</h2>
    ${menuToHTMLWithArrays(companyCMenu)}
  </div>
</body>
</html>
`;

fs.writeFileSync('menu.html', fullHTML);
console.log('\nFull HTML menu saved to menu.html');