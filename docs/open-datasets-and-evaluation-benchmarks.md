# Open Tennis Datasets & Evaluation Benchmarks

Reproducible evaluation in tennis AI requires distinguishing between **ball tracking**, **shot/action recognition**, **contact/bounce event spotting**, and **statistical match charting**. Mixing metrics across datasets creates misleading comparisons.

## Summary of Verified Open Benchmarks

| Dataset / Benchmark | Primary Task | Modalities & Annotations | Repository / Paper |
| :--- | :--- | :--- | :--- |
| **Match Charting Project** | Shot-by-shot pro match tactics & outcomes | Crowdsourced CSV sequences (serve placement, shot types, court direction, errors) | [`JeffSackmann/tennis_MatchChartingProject`](https://github.com/JeffSackmann/tennis_MatchChartingProject) |
| **THETIS** | 12-class fine-grained tennis stroke classification | Kinect RGB, depth, silhouettes, 2D & 3D skeletons across 55 beginners/experts | [`THETIS-dataset/dataset`](https://github.com/THETIS-dataset/dataset) |
| **TenniSet** | Temporal match events & court spatial understanding | Annotated Olympic broadcast tennis video, event tags, player positions | [`HaydenFaulkner/Tennis`](https://github.com/HaydenFaulkner/Tennis) |
| **F3Set (`f3set-tennis`)** | Fast, frequent, fine-grained rally action spotting | Frame-exact shot timestamps & multi-level shot/outcome attributes | [`F3Set/F3Set`](https://github.com/F3Set/F3Set) · [`arXiv:2504.08222`](https://arxiv.org/abs/2504.08222) |
| **RacketVision** | Unified multi-racket ball & racket localization | Cross-sport trajectories & racket boxes benchmarking MS-TrackNetV3 | [`arXiv:2511.17045`](https://arxiv.org/abs/2511.17045) |
| **Tennis Bounce-Hit Benchmark** | Joint monocular ball bounce + racket impact spotting | 345 frame-exact events across 8 clips (CC BY 4.0 data / MIT code) | [`David-dsv/tennis-bounce-hit-benchmark`](https://github.com/David-dsv/tennis-bounce-hit-benchmark) |
| **Tennis-MoCap** | Kinematic biomechanics modeling | 3D optical motion capture across 17 competitive tennis players | [`jdpulgarin/Tennis-MoCap`](https://github.com/jdpulgarin/Tennis-MoCap) |

## Evaluation Best Practices

1. **Always measure camera domain shift**: Models hitting `> 0.98 F1` on elevated TV broadcast frames frequently degrade when tested on low tripod smartphone footage (`arXiv:2610.38042`).
2. **Evaluate bounce detectors with strict frame tolerance (`±1` to `±2` frames)**: At `60 fps` and `120 km/h` ball speed, a 3-frame timestamp drift translates to roughly `1.67 m` of horizontal court displacement.
3. **Respect data licenses**: Verify academic-only restrictions (e.g., THETIS, Vid2Player3D) vs. permissive code/data licenses (`MIT`, `CC-BY-4.0`, `Unlicense`) before fine-tuning production commercial weights.

---

Back to [Awesome Tennis AI Registry](../README.md) · [Technical Pipeline Architecture](tennis-cv-pipeline-architecture.md)
