class Node {
  constructor(value) {
    this.value = value;       // Menu item name (e.g., "Home", "About")
    this.children = [];       // List of child nodes
  }
}

class MenuTree {
  constructor() {
    this.root = null;         // Root node of the menu
  }

  // Add a new node as a child to a specified parent
  insert(parentNode, value) {
    const newNode = new Node(value);
    if (!parentNode) {
      if (!this.root) this.root = newNode; // Set as root if no parent
      return;
    }
    parentNode.children.push(newNode);
  }

  // Traverse the tree and print the hierarchy (for debugging/demo)
  traverse(node, indent = '') {
    if (node) {
      console.log(indent + '• ' + node.value);
      for (const child of node.children) {
        this.traverse(child, indent + '  ');
      }
    }
  }
}

export { MenuTree };