# Single-Camera Tennis Computer Vision Pipeline Architecture

Building an end-to-end tennis AI video pipeline requires solving five coupled sub-problems under severe motion blur, court perspective distortion, and varying outdoor lighting.

## 1. Court Keypoint Calibration & Homography

- **Why first**: Converting pixel trajectories `(u, v)` into meter-space court coordinates `(X, Y)` requires estimating a planar homography `H` from at least four non-collinear ITF court intersections (12 standard keypoints are common).
- **Approaches**:
  - Classical edge/line clustering + RANSAC homography fitting (`gchlebus/tennis-court-detection`, `BSD-3-Clause`).
  - CNN keypoint heatmaps (e.g., ResNet50 / HRNet heads in `ameynarwadkar/Tennis-Analysis-System`).
- **Practical trap**: Camera height differences between elevated broadcast angles and tripods mounted at fence/court level dramatically amplify perspective error near the far baseline (see `arXiv:2610.38042`).

## 2. Tiny, High-Speed Ball Detection & Tracking

- **Core challenge**: At 1080p/30–60 fps, a yellow tennis ball often spans fewer than 8–12 pixels and stretches into a faint motion streak across the net or bright baseline lines.
- **Model lineage**:
  - **TrackNet (`arXiv:1907.03698`)**: Multi-frame RGB stack predicting a pixel-wise Gaussian heatmap.
  - **TrackNetV3 (`qaz812345/TrackNetV3`, `alenzenx/TrackNetV3`)**: Adds background median conditioning and trajectory rectification / inpainting for brief occlusions.
  - **WASB-SBDT (`nttcom/WASB-SBDT`, `arXiv:2311.05237`)**: High-resolution HRNet-style baseline with position-aware training across five ball sports.
  - **TrackNetV4 (`arXiv:2409.14543`) & TrackNetV5 (`arXiv:2512.02789`)**: Learnable motion attention maps and Motion Direction Decoupling (MDD) + Transformer R-STR refinement.

## 3. Bounce vs. Hit Event Spotting

- **Kinematic signal**: A ball bounce exhibits an abrupt sign flip in vertical image velocity `dy/dt` and acceleration discontinuities; a racket impact changes both horizontal velocity direction and sound envelope.
- **Hybrid detection**: Pair trajectory change-point classifiers (`kjfk/tennis-bounce-detector`, `David-dsv/tennis-bounce-hit-benchmark`) with temporal action spotters (`F3Set/F3Set`, `arXiv:2504.08222`).

## 4. Player Localization, Tracking & 2D/3D Pose

- Combine modern multi-object detectors (`YOLOv8` / RT-DETR) filtered inside the calibrated court polygon (eliminating spectators on adjacent courts) with lightweight 2D pose backbones and 3D kinematic lifters (`Vid2Player3D`, `Talking Tennis arXiv:2510.03921`).

## 5. Production Guardrails

- Run dead-time rally segmentation before expensive frame-by-frame inference: idle ball pickup between points typically accounts for more than half of casual match footage.
- Treat single-camera smartphone line calls as practice/match review assistance rather than multi-camera tour-grade officiating (Hawk-Eye / PlaySight / Zenniz).

---

Companion index: [Awesome Tennis AI Registry](../data/resources.json) · [Open Datasets & Benchmarks](open-datasets-and-evaluation-benchmarks.md) · [Interactive 3D Tactics Library](https://www.playspherely.com/tactics/)
