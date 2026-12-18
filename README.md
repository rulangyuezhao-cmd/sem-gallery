# CryoTrust · Discovery in Focus

**Microscopy Hackathon 3 · Challenge 1.8 · 2D FIB-SEM**

[Two-minute film and results](https://rulangyuezhao-cmd.github.io/sem-gallery/cryotrust/) · [Two-page report](https://rulangyuezhao-cmd.github.io/sem-gallery/cryotrust/CryoTrust.pdf) · [Code and README](https://github.com/rulangyuezhao-cmd/sem-gallery/tree/7e4b4490c43f097257964dcf43cb6f7a2c06a169) · [Source ZIP](https://github.com/rulangyuezhao-cmd/sem-gallery/archive/7e4b4490c43f097257964dcf43cb6f7a2c06a169.zip)

We identified the human edit in 156/169 images with four masks. Given three model masks alone, we picked the highest-overlap prediction in 108/169 images. These grouped validation results cover the released data.

## When good lamella masks miss defects

[Image library](https://rulangyuezhao-cmd.github.io/sem-gallery/reports/library.html) · [VLM review](https://rulangyuezhao-cmd.github.io/sem-gallery/reports/vlm.html) · [Mask leakage](https://rulangyuezhao-cmd.github.io/sem-gallery/reports/leakage.html)

Across 30 frames with annotated defects, the three models averaged **96.5% lamella overlap** but only **67.8% defect overlap**. A small disagreement near an edge can disappear in a whole-lamella score.

| img_0067 · thin edge mark | img_0127 · wide opening | img_0054 · clear interior feature |
|---|---|---|
| ![Small specimen](stretch/img_0067.png) | ![Opening](stretch/img_0127.png) | ![Dark triangular feature](stretch/img_0054.png) |
| Compare how far the mark extends up the right edge. | Check where the opening meets the sloping surface. | Compare the outline of the dark feature above the lower band. |

## Are these the hardest images?

It depends on the task. The fixed ranking uses 50% boundary evidence, 40% vacuum evidence and 10% peer agreement. It picked the proofread mask first in **22/30** marked frames versus **87/139** others. In the top two the counts were **26/30** and **119/139** respectively. These are retrospective counts on the development data. An unmarked frame may still be damaged.

Defect segmentation is more sensitive to size. Mean intersection over union (IoU) was **41.4%** for six frames with at most 0.1 µm² marked and **74.4%** for the other 24. Two annotations contain just one pixel each. Review those separately before interpreting low overlap as severe damage. Each model–frame pair contributes equally. The defect class includes holes and cracks.

## Which checks are active?

The condition columns describe **proposed review guidance**. The current ranker has no automatic raw-image condition switch.

| Criterion | Current evidence | Intact | Damaged | Partially visible |
|---|---|---|---|---|
| Lamella symmetry | No dedicated score found | Supporting | Weak | Skip |
| Rectangularity | No dedicated score found | Supporting | Weak | Skip |
| Connectivity | Largest component fraction tested | Useful | Check breaks | Check visible region |
| GIS continuity | Protective film coverage tested. Coverage can hide gaps | If visible | Inspect gaps | Visible film only |
| Centering | Centroid measured offline | Supporting | Supporting | Weak |
| Boundary alignment | Active | High | High | Visible edges only |
| Image intensity | Active through boundary and vacuum terms | High | High | High |
| Crack identification | Defect masks and shape analysis offline | Inspect | Prioritize | Visible region only |

For manual review, inspect the SEM first. Record framing and damage separately because both can occur together. Apply the same criteria to all four masks. Flag uncertain regions when a feature reaches the frame edge or the masks disagree locally. The subset below was selected from annotations, so it cannot validate a raw-image detector.

## Marked frames in montage order

Search by number in the image library.

0002, 0012, 0015, 0023, 0037, 0040, 0048, 0054, 0066, 0067, 0069, 0077, 0084, 0086, 0096, 0100, 0101, 0102, 0108, 0112, 0120, 0127, 0130, 0132, 0140, 0152, 0155, 0157, 0162, 0166

Glen et al. · DOI 10.64898/2026.09.20.752565 · Archive 10.5281/zenodo.21804785 · CC BY 4.0
