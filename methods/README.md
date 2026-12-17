# SEM development benchmark

Run python benchmark.py development-private.npz with NumPy and scikit-learn 1.6.1. The script prints the aggregate results in results.json. The feature archive contains verified source assignments and remains private. This is a benchmark replay from frozen features. It does not extract features from raw data or call a VLM. No external holdout was used.

The archive contains 169 unique ids, 67 groups, fold10 and fold20 split vectors, four-candidate features [frame, slot, feature] for the selected vacuum-profile ridge classifier and identity labels [frame, slot]. Source codes 0 through 3 correspond to Human Proofread and Models 1 through 3. Each matrix uses true rows and predicted columns. Errors count frames with zero through four mistakes. Persistent swaps require exactly the same two labels exchanged and both other labels correct in both runs.

Quality uses three model candidates, ordered by model number. The quality feature tensor holds image, morphology, agreement and within-frame relative features. The training target stores reference IoU rounded as in the original study. The iou array stores full precision for evaluation. quality_fold is the original grouped ten-fold split. expected contains the saved reference predictions checked on replay. vlm and rule are frozen zero-based model picks from masked visual review and the missing-region rule. The agreement override is an exploratory comparison only. It is disabled for the recommended method.

The two tasks have different targets. Source identification does not measure mask accuracy. The selector estimates mean IoU for three predictions with the human withheld. The official four-candidate proofread objective is measured by the human diagonal in the source matrix. Existing legacy figures on the gallery pages describe the earlier classifier.

For strict quality order the archive adds x4 (anonymous four-candidate features), t4 (rounded reference targets) and y4 (full-precision evaluation IoU). Sort by predicted IoU and require the entire order to equal descending true IoU. No ties occurred in the fitted rankings.
