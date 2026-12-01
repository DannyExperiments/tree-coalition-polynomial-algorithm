# Computing total restrained coalitions on trees

The total restrained coalition number of an arbitrary tree is computable in polynomial time. A fixed leaf forces a common coalition partner, and distinct local color demands can be assigned to feasible children by a matching.

[Complete typeset proof](../paper/main.pdf) · [Source](../paper/main.tex) · [Submitted proof](SUBMITTED.md)

A tree leaf forces its own part or its neighbor's part as the common partner for all the other parts under the source conditions. For a proposed hub, the constraints can be checked on neighbor colors. Required distinct colors are assigned to different children by bipartite matching, with the parent contribution handled separately. This concerns the source's total restrained coalition parameter, including its small-tree convention.
