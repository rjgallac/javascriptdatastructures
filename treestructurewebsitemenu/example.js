import { MenuTree } from './menutree.js';

const menu = new MenuTree();

// Create root node ("Home")
menu.insert(null, 'Home');

// Add top-level menu items under "Home"
const homeNode = menu.root;
menu.insert(homeNode, 'About');
menu.insert(homeNode, 'Contact');
menu.insert(homeNode, 'Services');

// Add sub-items under "Services"
const servicesNode = homeNode.children[2];
menu.insert(servicesNode, 'Web Design');
menu.insert(servicesNode, 'Hosting');

// Display the menu structure
menu.traverse(menu.root);
