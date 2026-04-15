class Graph {
  constructor() {
    this.adjacencyList = new Map();
  }

  addNode(node) {
    if (!this.adjacencyList.has(node)) {
      this.adjacencyList.set(node, []);
    }
  }

  addEdge(node1, node2) {
    this.addNode(node1);
    this.addNode(node2);
    this.adjacencyList.get(node1).push(node2);
    this.adjacencyList.get(node2).push(node1);
  }

  // Add directed edge (one-way)
  addDirectedEdge(node1, node2) {
    this.addNode(node1);
    this.addNode(node2);
    this.adjacencyList.get(node1).push(node2);
  }

  getAdjacencyList() {
    return this.adjacencyList;
  }

  // Get all nodes reachable from a starting node (BFS traversal)
  getNodesFrom(startNode) {
    const visited = new Set();
    const result = [];
    const queue = [startNode];

    while (queue.length > 0) {
      const node = queue.shift();

      if (!visited.has(node)) {
        visited.add(node);
        result.push(node);

        const neighbors = this.adjacencyList.get(node) || [];
        neighbors.forEach(neighbor => {
          if (!visited.has(neighbor)) {
            queue.push(neighbor);
          }
        });
      }
    }

    return result;
  }

  // Get hierarchical structure from a starting node
  getHierarchy(startNode) {
    const visited = new Set();
    const hierarchy = [];
    const queue = [{ node: startNode, level: 0 }];

    while (queue.length > 0) {
      const { node, level } = queue.shift();

      if (!visited.has(node)) {
        visited.add(node);
        hierarchy.push({ node, level });

        const neighbors = this.adjacencyList.get(node) || [];
        neighbors.forEach(neighbor => {
          if (!visited.has(neighbor)) {
            queue.push({ node: neighbor, level: level + 1 });
          }
        });
      }
    }

    return hierarchy;
  }
}

export default Graph;
