# When good lamella masks miss defects

**SEM Challenge 1.8** · [Compare four anonymous masks on img_0127](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0127) · [Browse the gallery](gallery/)

Across 30 frames with annotated defects, the three models averaged **96.5% lamella overlap** but only **67.8% defect overlap**. A small disagreement near an edge can disappear in a whole-lamella score.

| img_0067 · thin edge mark | img_0127 · wide opening | img_0054 · clear interior feature |
|---|---|---|
| [![Small specimen](stretch/img_0067.png)](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0067) | [![Opening](stretch/img_0127.png)](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0127) | [![Dark triangular feature](stretch/img_0054.png)](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0054) |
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

## All 30 frames in montage order

Select a frame to compare candidates. Preview images use contrast stretching.

[img_0002](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0002) · [img_0012](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0012) · [img_0015](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0015) · [img_0023](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0023) · [img_0037](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0037) · [img_0040](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0040)

[img_0048](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0048) · [img_0054](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0054) · [img_0066](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0066) · [img_0067](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0067) · [img_0069](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0069) · [img_0077](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0077)

[img_0084](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0084) · [img_0086](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0086) · [img_0096](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0096) · [img_0100](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0100) · [img_0101](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0101) · [img_0102](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0102)

[img_0108](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0108) · [img_0112](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0112) · [img_0120](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0120) · [img_0127](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0127) · [img_0130](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0130) · [img_0132](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0132)

[img_0140](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0140) · [img_0152](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0152) · [img_0155](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0155) · [img_0157](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0157) · [img_0162](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0162) · [img_0166](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/evaluation.html#img_0166)

[Source data](https://zenodo.org/records/21804785) · Glen et al. · [Preprint](https://doi.org/10.64898/2026.09.20.752565) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
