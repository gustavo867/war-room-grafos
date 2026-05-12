class Graph {
  private vertices: number;
  private edges: Map<number, number[]>;
  private edgeList: [number, number][];

  constructor(vertices: number) {
    this.vertices = vertices;
    this.edges = new Map<number, number[]>();
    this.edgeList = [];

    for (let i = 0; i < this.vertices; i++) {
      this.edges.set(i, []);
    }
  }

  addEdge(vertexA: number, vertexB: number) {
    this.edges.get(vertexA)?.push(vertexB);
    this.edges.get(vertexB)?.push(vertexA);
    this.edgeList.push([vertexA, vertexB]);
  }

  printGraph() {
    for (const [vertex, neighbors] of this.edges) {
      console.log(vertex + " -> " + neighbors.join(" "));
    }

    console.log("edgelist", this.edgeList);
  }

  private isVertexCovered(combinations: Set<number>) {
    for (const [vertexA, vertexB] of this.edgeList) {
      const cover = combinations.has(vertexA) || combinations.has(vertexB);

      if (!cover) return false;
    }

    return true;
  }

  findMinimumVertexCover() {
    const numberOfCombinations = Math.pow(2, this.vertices);
    let bestCover: number[] | null = null;

    for (let i = 0; i < numberOfCombinations; i++) {
      const vertexCombination = new Set<number>();

      let currentNumber = i;

      for (let j = 0; j < this.vertices; j++) {
        const rest = currentNumber % 2;

        if (rest === 1) {
          vertexCombination.add(j);
        }

        currentNumber = Math.floor(currentNumber / 2);
      }

      if (this.isVertexCovered(vertexCombination)) {
        if (!bestCover || bestCover.length > vertexCombination.size) {
          bestCover = Array.from(vertexCombination);
        }
      }
    }

    return bestCover;
  }

  printComplexityAnalysis() {
    console.log("\nAnálise de complexidade:");
    console.log("Complexidade de tempo: O(2^V * E)");
    console.log("Complexidade de espaço: O(V + E)");
    console.log("");
    console.log("Justificativa:");
    console.log(
      "O algoritmo testa todas as combinações possíveis de vértices, totalizando 2^V combinações.",
    );
    console.log(
      "Para cada combinação, percorre todas as arestas para verificar se estão cobertas.",
    );
    console.log("Por isso, a complexidade de tempo é O(2^V * E).");
    console.log(
      "A complexidade de espaço é O(V + E), pois o grafo armazena vértices, lista de adjacência e lista de arestas.",
    );
  }
}

const g = new Graph(5);

g.addEdge(0, 3);
g.addEdge(0, 2);
g.addEdge(1, 3);
g.addEdge(1, 3);
g.addEdge(2, 3);
g.addEdge(4, 1);
g.addEdge(4, 3);

g.printGraph();

const minimumVertexCover = g.findMinimumVertexCover();
console.log("minimumVertexCover", minimumVertexCover);

g.printComplexityAnalysis();
