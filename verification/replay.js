function maximumCoalitions(adjacency) {
  const n = adjacency.length;
  if (n === 1) return Infinity; // Published Observation 2.2.
  const degree = Math.max(...adjacency.map(neighbors => neighbors.length));
  for (let k = Math.min(degree, n - 1); k >= 2; --k) {
    for (let root = 0; root < n; ++root) {
      if (adjacency[root].length >= k && feasible(adjacency, root, k)) return k + 1;
    }
  }
  return 2;
}

function feasible(adjacency, root, k) {
  const positives = Array.from({length: k}, (_, i) => i + 1);
  const colors = [0, ...positives];
  const parent = Array(adjacency.length).fill(-1);
  const order = [root];
  for (const vertex of order) {
    for (const neighbor of adjacency[vertex]) {
      if (neighbor !== parent[vertex]) {
        parent[neighbor] = vertex;
        order.push(neighbor);
      }
    }
  }
  const tables = [];
  for (const vertex of order.reverse()) {
    const children = adjacency[vertex].filter(v => v !== parent[vertex]);
    const table = new Map();
    tables[vertex] = table;
    const parentColors = vertex === root ? [-1] : colors;
    for (const parentColor of parentColors) {
      const possible = [];
      table.set(parentColor, possible);
      for (const ownColor of colors) {
        const lists = children.map(child => tables[child].get(ownColor));
        if (lists.some(list => list.length === 0)) continue;
        if (vertex === root && lists.some(list => !list.some(color => color > 0))) continue;
        const cover = required => covers(
          [...new Set(required)].filter(color => color !== parentColor),
          lists
        );
        // Seeing all positive colors also supplies a same-color neighbor for a positive vertex.
        if (cover(positives)) {
          possible.push(ownColor);
          continue;
        }
        if (vertex === root) continue;
        if (ownColor === 0 ? cover([0]) : cover([0, ownColor]) ||
          positives.some((first, i) => positives.slice(i + 1)
            .some(second => cover([0, first, second])))) {
          possible.push(ownColor);
        }
      }
    }
  }
  return tables[root].get(-1).length > 0;
}

function covers(required, lists) {
  if (required.length > lists.length) return false;
  const possibleChildren = required.map(color =>
    lists.flatMap((list, child) => list.includes(color) ? [child] : [])
  );
  const assigned = Array(lists.length).fill(-1);
  function augment(colorIndex, seen) {
    for (const child of possibleChildren[colorIndex]) {
      if (seen[child]) continue;
      seen[child] = true;
      if (assigned[child] === -1 || augment(assigned[child], seen)) {
        assigned[child] = colorIndex;
        return true;
      }
    }
    return false;
  }
  return required.every((_, i) => augment(i, Array(lists.length).fill(false)));
}

function bruteForce(adjacency) {
  const n = adjacency.length;
  const full = (1 << n) - 1;
  const neighborhoods = adjacency.map(list => list.reduce((mask, v) => mask | (1 << v), 0));
  const valid = Array.from({length: full + 1}, (_, set) =>
    neighborhoods.every((neighbors, v) =>
      (neighbors & set) && ((set & (1 << v)) || (neighbors & (full ^ set)))
    )
  );
  let best = 0;
  const blocks = [];
  function enumerate(vertex) {
    if (vertex === n) {
      if (blocks.length > best &&
        blocks.every((first, i) => !valid[first] && blocks.some((second, j) => i !== j && valid[first | second]))) {
        best = blocks.length;
      }
      return;
    }
    const bit = 1 << vertex;
    for (let i = 0; i < blocks.length; ++i) {
      blocks[i] |= bit;
      enumerate(vertex + 1);
      blocks[i] ^= bit;
    }
    blocks.push(bit);
    enumerate(vertex + 1);
    blocks.pop();
  }
  enumerate(0);
  return best;
}

function treeKey(adjacency) {
  function encode(v, parent) {
    return '(' + adjacency[v].filter(w => w !== parent).map(w => encode(w, v)).sort().join('') + ')';
  }
  return adjacency.map((_, vertex) => encode(vertex, -1)).sort()[0];
}

function verify() {
  if (maximumCoalitions([[]]) !== Infinity) throw Error("singleton convention");
  const treeCounts = [1, 1, 1, 2, 3, 6, 11, 23, 47, 106];
  let trees = [[[1], [0]]];
  const results = [];
  for (let n = 2; n <= 10; ++n) {
    const histogram = {};
    if (trees.length !== treeCounts[n - 1]) throw Error('wrong distinct tree count at ' + n);
    for (const tree of trees) {
      const got = maximumCoalitions(tree);
      if (got !== bruteForce(tree)) throw Error('mismatch ' + JSON.stringify(tree));
      histogram[got] = (histogram[got] || 0) + 1;
    }
    results.push({n, trees: trees.length, histogram});
    if (n === 10) break;
    const augmented = new Map();
    for (const tree of trees) {
      for (let v = 0; v < n; ++v) {
        const next = tree.map(neighbors => [...neighbors]);
        next[v].push(n);
        next.push([v]);
        augmented.set(treeKey(next), next);
      }
    }
    trees = [...augmented.values()];
  }
  const spiders = [];
  for (const k of [2, 3, 4, 8, 12]) {
    const graph = Array.from({length: 4 * k + 1}, () => []);
    function edge(a, b) {
      graph[a].push(b);
      graph[b].push(a);
    }
    for (let arm = 0; arm < k; ++arm) {
      edge(0, 4 * arm + 1);
      for (let j = 1; j < 4; ++j) edge(4 * arm + j, 4 * arm + j + 1);
    }
    const got = maximumCoalitions(graph);
    if (got !== k + 1) throw Error('spider mismatch ' + k);
    spiders.push({k, n: graph.length, result: got});
  }
  return {results, spiders};
}

console.log(JSON.stringify(verify(), null, 2));

