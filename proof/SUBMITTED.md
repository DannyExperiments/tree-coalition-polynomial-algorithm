# Q4411 — Computing total restrained coalitions on trees

**Answer.** Yes. A matching-based dynamic program computes the total restrained coalition number of every tree in polynomial time, including the one-vertex tree under the paper's convention.

**Exact source.** M. Chellali, H. Golmohammadi, N. A. Matrokhin, I. I. Takhonov and J. C. Valenzuela-Tripodoro, “Total restrained coalitions in graphs,” Computational and Applied Mathematics 45, article 50. Section 5, direction 4, p. 13 of 14, asks “Does there exist a polynomial algorithm for computing C_tr(T) for any tree?” [Publisher’s final version](https://link.springer.com/article/10.1007/s40314-025-03439-w#Sec5) · [Final PDF, p. 13](https://rodin.uca.es/bitstream/handle/10498/37615/Chellali_et_al-2025-Computational_and_Applied_Mathematics.pdf?isAllowed=y&sequence=1#page=13) · [Catalog entry](https://github.com/10m-u/open-problems-catalog/blob/ca8d4d44ba3db527f19f28928c240168f545ecfe/problems/mathematics/combinatorics-graph-theory-part-3.md#q4411).

A set S is a total restrained dominating set if each vertex has a neighbor in S and each vertex outside S has a neighbor outside S. A coalition partition has no such set as a part, and each part can be united with another part to form such a set.

## Reduction to local color conditions

Fix a tree T with n ≥ 2. A leaf and its unique neighbor belong to every total restrained dominating set. The leaf cannot be outside such a set, since its sole neighbor cannot be both inside and outside. The unique neighbor must be inside to dominate the leaf. Thus in any coalition partition the part H containing a fixed leaf belongs to every coalition, as observed in the proof of the paper’s Theorem 2.12. If there are k+1 parts with k ≥ 2, write the remaining parts as P_1,…,P_k. The union H ∪ P_i is a total restrained dominating set for each i. Intersecting these unions places every leaf and every support vertex in H.

Use color 0 for H and color i for P_i. Let C(v) be the set of colors among the neighbors of v. The total-domination requirement for all the unions says that 0 belongs to C(v) or every positive color belongs to C(v). If v has positive color j, then for each i ≠ j it must have a neighbor colored outside {0,i}. This is equivalent to having a neighbor of color j or having neighbors of two distinct positive colors. To see necessity, when color j is absent, an empty set of positive neighbor colors fails for every i ≠ j, and a single positive neighbor color h fails for i=h. Sufficiency is immediate from the stated choices. For color 0 the second requirement is vacuous.

For k ≥ 2 these conditions give every positive-colored vertex a positive-colored neighbor. Thus H itself is invalid precisely when there is a vertex w with no 0-colored neighbor. Conversely a coloring satisfying the two local conditions and such a witness w produces a valid partition. Each positive color occurs at w’s neighbors, so all P_i are nonempty. The local conditions imply that every H ∪ P_i is total restrained dominating. A fixed leaf and its neighbor therefore belong to every H ∪ P_i. Since the intersection of these unions is H, H is nonempty and every P_i misses the fixed leaf. Each P_i is invalid on its own, and w ensures H is invalid.

For the baseline two parts, take a leaf singleton and its complement. The singleton fails to dominate itself, the complement leaves an isolated outside vertex, and their union is V(T).

## Dynamic program

Enumerate k=2,…,n−1 and a candidate witness w. Root T at w. At each vertex v keep a Boolean table indexed by the color a of v and the color b of its parent, with a sentinel for the absent parent at w. An entry records whether the subtree can be colored so that all its local conditions hold with the specified labels, including the witness requirement at w. Compute the entries bottom-up.

Once a and b are fixed, the feasible colors of a child u are its table entries whose parent color is a. At w remove color 0 from every child's list. If any list is empty, reject the entry. Form a collection of candidate sets of required neighbor colors:

- At w require all positive colors.
- At any other vertex, one option is to require all positive colors. This also supplies a same-color neighbor whenever a is positive.
- At a non-root vertex of color 0 the other option requires {0}.
- At a non-root vertex of positive color a the remaining options require {0,a}, or {0,i,j} for some 1 ≤ i < j ≤ k.

For each candidate set remove b if present. Construct a bipartite graph between its remaining distinct colors and the children, with an edge when the child allows the color. Accept the entry if a matching saturates all required colors for at least one candidate set. Every feasible coloring yields such a matching, since different required colors must be supplied by different children except for the parent’s already supplied color. Conversely, assign matched children their matched colors and fill unmatched children from their nonempty lists. Their certified subtree colorings combine independently because the graph is a tree. By induction the table has the claimed meaning. At the root test whether some color gives an accepted entry. The largest successful k gives k+1, with fallback 2.

There are O(n²) pairs (k,w). Each uses n vertices, O(n²) states per vertex, O(n²) options per state, and matching takes O(n³) via augmenting paths on an O(n)-vertex bipartite graph. This gives a conservative O(n^10) time bound. Backtracking the accepting choices also recovers an optimal partition.

## Verification and prior art

The JavaScript replay compares the algorithm with exhaustive set-partition search on all 200 nonisomorphic trees with 2–10 vertices, with no disagreements. Unlabeled trees are generated by all leaf attachments and deduplicated using unordered rooted-tree encodings minimized over all roots. Every tree arises by this construction because deleting a leaf gives a smaller tree. It tests five additional larger examples formed by joining k paths of length four at an endpoint, for k=2,3,4,8,12. Color the junction and the two terminal vertices in each arm 0. Color the remaining two vertices on arm i with i. The junction witnesses invalidity of color 0 and the source’s maximum-degree bound gives equality C_tr=k+1.

The published paper already uses the fixed-leaf argument and proves the maximum-degree bound, path formula, and classifications at n−1 and n−2. Its final §5 still asks for the algorithm. Targeted searches for the exact problem, polynomial tree algorithms, and matching found the source and related coalition variants but no prior algorithm covering this parameter. The new step is the matching subproblem that resolves each unbounded-degree tree transition without enumerating the children’s color assignments.

## Independent checks, November 30, 2026

The publisher's version of record (October 15, 2025; 2026 volume) supersedes the January 2025 arXiv v2. The quoted wording and PDF p. 13 were checked against the version of record. For the one-vertex tree return ∞ in constant time by the paper's Observation 2.2: the isolated vertex prevents any total restrained dominating set. All remaining trees are isolate-free. The complexity claim is for adjacency-list input and does not require bounded degree. Fixed-number-of-parts algorithms on bounded treewidth, such as [Telle–Proskurowski](https://doi.org/10.1137/S0895480194275825), do not directly give uniform polynomial time for this unbounded number of parts. The related [restrained-coalition tree paper](https://arxiv.org/abs/2512.11440) omits the total-domination requirement and addresses a different parameter. The searches located no earlier full algorithm for the exact parameter. This is not a priority certification.

I independently checked necessity and sufficiency of the root witness and matching transition. In particular a positive root color still requires a same-color child; the all-positive root condition supplies one. Unmatched children at the root must have nonzero feasible choices even when they have no role in the matching. The separate Python check compares the matching criterion against direct domination and restraint tests for all 2,469,022 child-list instances with two or three positive colors and at most four children, or four positive colors and at most three children. These checks supplement, not replace, the proof.

