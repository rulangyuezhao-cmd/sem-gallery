# CryoTrust · Discovery in Focus

Microscopy Hackathon 3 · Challenge 1.8 · Dataset 3

CryoTrust helps a microscopist select a cryo-FIB SEM mask for review. The supervised selector found the human edit in **156/169** images and assigned all four sources correctly in **128/169** images across 20 grouped folds. With three model masks only, it selected the highest-overlap mask on **108/169** images across 10 grouped folds, averaging **97.06% mIoU**. These are development results on the released images.

[Two-page report](https://rulangyuezhao-cmd.github.io/sem-gallery/cryotrust/CryoTrust.pdf) · [Watch the two-minute video](https://rulangyuezhao-cmd.github.io/sem-gallery/cryotrust/) · [Interactive results](https://rulangyuezhao-cmd.github.io/sem-gallery/gallery/results.html)

Start with [the learned selector](PROOFREAD-RANKING.md) for inference. The [offline dashboard](EVALUATION.md#inspect-the-supervised-selector) shows its grouped evaluation alongside the earlier experiments. The live viewer below runs eight image-based methods without the answer key.

## Run locally

1. Install Python 3.10+ with pip and venv. Obtain the [Dataset 3 release](https://zenodo.org/records/24786597). Place `data.csv` and the extracted `data/` directory in `dataset3/` under this folder. For example, the first TIFF should be reachable at the relative path listed in the first row of the CSV.
2. Run `python3 demo.py --research-bundle outputs/research`, then `python3 demo.py --bundle outputs/research` from this folder. Use `py demo.py` on Windows. The first launch installs the dependencies in `requirements.txt` and computes the scores. The key is unnecessary for the viewer.
3. Open [the viewer](http://127.0.0.1:8765/) for the guided tour or start directly with [independent review](http://127.0.0.1:8765/independent) before seeing rankings. See [DEMO.md](DEMO.md) and [INDEPENDENT.md](INDEPENDENT.md). Stop with Ctrl+C.

## Supervised selection

See [PROOFREAD-RANKING.md](PROOFREAD-RANKING.md) for four-candidate proofread
identification and three-candidate quality ranking. The offline dashboard
uses aggregate results only. [EVALUATION.md](EVALUATION.md) explains how to
replay grouped validation with Python 3.11, the extracted images and a
separately obtained training key. Keep the trained model and key local.

## Reproduce the report

After building the bundle above, use the complete dataset and a fresh destination.

```sh
python3 demo.py --bundle outputs/research --grouped --freeze outputs/grouped
python3 demo.py --bundle outputs/research --check-snapshot outputs/grouped
.venv-demo/bin/python evaluation_report.py outputs/grouped dataset3/key.csv outputs/grouped-report
```

Only the last command needs the reference. Open `outputs/grouped-report/dashboard.html`. The 118 development images select one of six weighting rules. The other 51 images provide a retrospective grouped check. Earlier work used the same dataset, so independent validation remains open. Follow [EVALUATION.md](EVALUATION.md) for the offline evaluator. Obtain the matching key separately and keep it outside the viewer. The experiment ID depends on source files and library versions. Compare methods on the same run. Selection agreement does not establish pixel accuracy.

Run `.venv-demo/bin/python -m unittest discover` for synthetic tests. For browser checks install `requirements-ci.txt` in the same environment, install Chromium with `python -m playwright install chromium` and run `python -m unittest viewer_smoke` with that interpreter.

## Credits

Discovery in Focus · Adesh Deshmukh, Chelsea Zhao, Aashritha Narala, Bryson Hedrick, Lilia Kukovska and Nuh Enes Sakallı.

Data by Berger & Darrow, [Dataset 3 v1](https://zenodo.org/records/24786597), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The viewer scales the grayscale display and adds crops, colored masks and disagreement overlays. This source package excludes the images, reference key and reviewer records.

Application revision `ce055f54bfd1a3fb3413a564c5501338a531a622`. See `source.json` for individual file checksums.
