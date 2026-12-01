# Computing total restrained coalitions on trees

[![Exact diagnostic](https://github.com/DannyExperiments/tree-coalition-polynomial-algorithm/actions/workflows/diagnostics.yml/badge.svg)](https://github.com/DannyExperiments/tree-coalition-polynomial-algorithm/actions/workflows/diagnostics.yml) [![Partial Lean verification](https://github.com/DannyExperiments/tree-coalition-polynomial-algorithm/actions/workflows/lean.yml/badge.svg)](https://github.com/DannyExperiments/tree-coalition-polynomial-algorithm/actions/workflows/lean.yml) [![PDF build](https://github.com/DannyExperiments/tree-coalition-polynomial-algorithm/actions/workflows/pdf.yml/badge.svg)](https://github.com/DannyExperiments/tree-coalition-polynomial-algorithm/actions/workflows/pdf.yml) [![Repository verification](https://github.com/DannyExperiments/tree-coalition-polynomial-algorithm/actions/workflows/verify.yml/badge.svg)](https://github.com/DannyExperiments/tree-coalition-polynomial-algorithm/actions/workflows/verify.yml) [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24721902-blue)](https://doi.org/10.5281/zenodo.24721902)

The total restrained coalition number of an arbitrary tree is computable in polynomial time. A fixed leaf forces a common coalition partner, and distinct local color demands can be assigned to feasible children by a matching.

[Paper](paper/main.pdf) · [Proof](proof/PROOF.md) · [Original question](https://link.springer.com/article/10.1007/s40314-025-03439-w#Sec5) · [Literature review](audits/LITERATURE.md)

## Illustrated example

![Animated mathematical illustration](figures/guide.gif)

[Interactive guide](figures/guide.html)

The left row lists three distinct required colors. The right row lists three children. Dull edges indicate feasible assignments and green edges show a full matching. A child cannot satisfy two required colors at once.

## Verification

Lean checks the local restraint equivalence for children with positive colors and at least two available colors. [Reproducibility](REPRODUCIBILITY.md) · [Evidence](CLAIMS_EVIDENCE_MATRIX.md) · [Status](STATUS.md)
