<p align="center"><img src="assets/banner.png" alt="Awesome Tennis AI Banner" width="100%"/></p>

# Awesome Tennis AI (Registro Abierto Verificado)

> Índice curado y verificado sobre fuentes primarias de IA en tenis: apps para jugadores y entrenadores, pistas inteligentes, lanzapelotas con IA, visión por computador open-source, datasets y papers clave.

**Fecha de verificación: 2026-12-30 · Solo fuentes primarias · CC BY 4.0 (Datos/Docs) / MIT (Código, Schema y Skill)**

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **Español** · [한국어](README.ko.md)

## Navegación rápida

- [1. Apps de Tenis con IA para Jugadores y Entrenadores](#consumer-apps) (18)
- [2. Pistas Inteligentes y Sistemas de Juicio Electrónico (ELC)](#smart-courts) (5)
- [3. Máquinas Lanzapelotas Inteligentes con IA](#ball-machines) (7)
- [4. Modelos y Pipelines Open-Source de Visión por Computador](#open-source-cv) (13)
- [5. Datasets Abiertos y Benchmarks de Evaluación](#datasets) (7)
- [6. Artículos Científicos de Referencia](#papers) (14)
- [7. Plataformas Analíticas y Recursos Complementarios](#analytics-ecosystem) (6)

## Guías Técnicas y de Selección

- [Arquitectura de Pipeline CV Monocular en Tenis](docs/tennis-cv-pipeline-architecture.md)
- [Guía de Selección de Apps, Pistas y Máquinas de Tenis con IA](docs/consumer-tennis-ai-selection-guide.md)
- [Guía de Datasets Abiertos y Benchmarks](docs/open-datasets-and-evaluation-benchmarks.md)
- [Skill para Agentes de IA (tennis-ai-researcher)](skills/tennis-ai-researcher/SKILL.md)

## Herramientas Web Gratuitas, Estudio 2026 y Repositorios Hermanos

- [Comparativa de Apps de Tenis con IA (playspherely.com)](https://www.playspherely.com/es/guides/best-tennis-ai-apps/)
- [Pizarra Táctica Interactiva en 3D (playspherely.com)](https://www.playspherely.com/es/tactics/)
- [Suite Gratuita de Herramientas Web (35+ calculadoras y marcadores)](https://www.playspherely.com/tools/)
- [Estudio de Datos de Material 2026 (757 modelos: 319 raquetas de tenis)](https://www.playspherely.com/research/racket-specs-2026/)
- [Calculadora de Cinta de Plomo y Swingweight](https://www.playspherely.com/tools/tennis-lead-tape-calculator/)
- [Calculadora de Posición de Cámara en Pista](https://www.playspherely.com/tools/court-camera-calculator/)
- [Repositorio hermano: Spherely/awesome-tennis-tactics](https://github.com/Spherely/awesome-tennis-tactics)
- [Repositorio hermano: Spherely/awesome-badminton-ai (66 recursos)](https://github.com/Spherely/awesome-badminton-ai)
- [Motor Táctico 2D/3D (4 Deportes): YoungGer/racket-sports-tactics-library](https://github.com/YoungGer/racket-sports-tactics-library)
- [Resumen de Tenis con IA en Spherely (iOS / Android / HarmonyOS · 34 idiomas)](https://www.playspherely.com/es/tennis/)

---

<a id="consumer-apps"></a>

## 1. Apps de Tenis con IA para Jugadores y Entrenadores

Herramientas móviles, web y de escritorio para edición automática de rallies, evaluación biomecánica del golpe, estadísticas y registro de material.

| Recurso | Tipo | Acceso / Licencia | Stars / ID | Resumen verificado |
| :--- | :--- | :--- | :--- | :--- |
| [Spherely](https://www.playspherely.com/tennis/ai-coach/) | `mobile-app` | freemium · Proprietary | — | Cross-platform iOS, Android, and HarmonyOS app (34 languages) for AI rally auto-editing, stroke coaching, 3D tactics, and free web gear calculators. |
| [SwingVision](https://swing.vision/) | `mobile-app` | freemium · Proprietary | — | Single-camera mobile AI match tracker providing real-time line challenges, automated video highlights, shot speed estimation, and bounce heatmaps. |
| [AceCue](https://acecue.app/) | `mobile-app` | freemium · Proprietary | — | Mobile AI tennis coaching app focusing on 10-point stroke scoring, swing checkpoint diagnostics, and corrective practice drills from short clips. |
| [FormCourt](https://formcourt.com/) | `mobile-app` | freemium · Proprietary | — | On-device iPhone biomechanical stroke analyzer evaluating 31 technique checkpoints across serves and groundstrokes without uploading raw video. |
| [OnForm](https://onform.com/) | `mobile-app` | freemium · Proprietary | — | Video coaching platform with AI auto-detect clip trimming, skeleton overlays, side-by-side frame review, and coach-to-player messaging. |
| [ShadowSwing](https://shadowswing.app/) | `mobile-app` | freemium · Proprietary | — | Off-court sensor and motion-assisted shadow swing training app for practicing swing rhythm, preparation cues, and timing patterns. |
| [TennisCaddy](https://tenniscaddy.app/) | `mobile-app` | freemium · Proprietary | — | Player utility app centered on stringing history, racket setup logs, match result tracking, and equipment lifecycle management. |
| [TennisKeeper](https://www.tenniskeeperapp.com/) | `mobile-app` | freemium · Proprietary | — | Match scoring, Apple Watch stroke and heart-rate tracking, gear tension reminders, and seasonal opponent history analytics. |
| [SpinTip](https://spintip.com/) | `mobile-app` | freemium · Proprietary | — | Automated match video breakdown and analytics tool generating rally cuts, ball placement charts, and match statistics. |
| [Ten-Fifty5](https://www.ten-fifty5.com/) | `mobile-app` | freemium · Proprietary | — | Tennis video and analytics platform built around point tagging, highlight reel generation, and tactical match statistics. |
| [TennisCut](https://www.tenniscut.com/) | `web-platform` | commercial · Proprietary | — | Automated dead-time removal tool focused on trimming idle periods between points out of full match recordings. |
| [Velox](https://velox.daocongthanh.com/) | `mobile-app` | freemium · Proprietary | — | Apple-ecosystem tennis video utility for automatic dead-time trimming and streamlined court recording review. |
| [Courtix AI](https://courtix.ai/) | `web-platform` | commercial · Proprietary | — | AI stroke and tactical video analysis platform offering automated shot breakdown and biomechanics metrics for players and coaches. |
| [SaveMyPlay](https://savemyplay.com/) | `web-platform` | commercial · Proprietary | — | Automated multi-camera court recording, live streaming, and highlight compilation platform adopted by clubs and college programs. |
| [Dartfish](https://www.dartfish.com/) | `desktop-tool` | commercial · Proprietary | — | Pro video analysis and live match-tagging suite used by academies and federations for synchronized stroke comparison and tactical playlists. |
| [Kinovea](https://www.kinovea.org/) | `desktop-tool` | open-source · GPL-2.0 | — | Free open-source 2D sports motion-analysis application featuring frame-by-frame playback, angle protractors, chronometers, and trajectory tracking. |
| [Tennis Analytics (VS Sports)](https://www.vssports.us/tennis/) | `web-platform` | commercial · Proprietary | — | Tournament and collegiate match video charting and tactical intelligence platform delivering point-by-point playlists and opponent tendencies. |
| [Tennisytics](https://www.tennisytics.com/) | `mobile-app` | freemium · Proprietary | — | Match statistics and charting application helping competitive players and junior parents track unforced errors, serve percentages, and momentum. |

<a id="smart-courts"></a>

## 2. Pistas Inteligentes y Sistemas de Juicio Electrónico (ELC)

Equipos ópticos multicámara y matrices acústicas para canto automático de líneas, coordenadas de bote y analítica de pista.

| Recurso | Tipo | Acceso / Licencia | Stars / ID | Resumen verificado |
| :--- | :--- | :--- | :--- | :--- |
| [Hawk-Eye Innovations](https://www.hawkeyeinnovations.com/) | `smart-court` | commercial · Proprietary | — | Multi-camera high-frame-rate optical triangulation system serving as the global tour standard for electronic line calling (ELC Live) and ball tracking. |
| [PlaySight SmartCourt](https://playsight.com/) | `smart-court` | commercial · Proprietary | — | Fixed multi-camera connected court system providing automated line challenges (PlayFair), multi-angle match capture, streaming, and tactical analytics. |
| [Wingfield](https://www.wingfield.io/) | `smart-court` | commercial · Proprietary | — | Net-post optical smart-court terminal delivering speed, spin, placement analytics, automated VAR line checks, and verified rating match validation. |
| [Baseline Vision](https://www.baselinevision.com/) | `smart-court` | commercial · Proprietary | — | Portable and fixed computer-vision court unit offering real-time audio/LED line calls, target drills, and instant mobile match stats. |
| [Zenniz](https://zenniz.com/) | `smart-court` | commercial · Proprietary | — | Interactive smart court combining high-speed optical cameras with acoustic microphone arrays for line calling, bounce velocity, and on-court display drills. |

<a id="ball-machines"></a>

## 3. Máquinas Lanzapelotas Inteligentes con IA

Lanzapelotas adaptativas con visión artificial y programación por app, pensadas para combinarse con apps de análisis en vídeo.

| Recurso | Tipo | Acceso / Licencia | Stars / ID | Resumen verificado |
| :--- | :--- | :--- | :--- | :--- |
| [PongBot](https://store.pongbotsports.com/) | `ball-machine` | hardware · Proprietary | — | App-connected robotic tennis ball machine line (Pace / Omni series) supporting multi-zone sequences, radar sensing, and programmable drill plans. |
| [LumiStar](https://lumistar.ai/) | `ball-machine` | hardware · Proprietary | — | Vision-equipped AI tennis robot capable of tracking player court positioning to feed adaptive rally patterns rather than fixed intervals. |
| [Tenniix](https://tenniix.ai/) | `ball-machine` | hardware · Proprietary | — | Portable AI-guided tennis ball launcher using camera-based tracking and smart wristband controls for dynamic player-responsive drills. |
| [Acemate](https://www.acematetennis.com/) | `ball-machine` | hardware · Proprietary | — | Autonomous wheeled tennis rally robot designed to detect incoming ball trajectories, move into position, catch, and return live rally shots. |
| [Aceii](https://aceiilab.com/) | `ball-machine` | hardware · Proprietary | — | Smart tennis training launcher featuring modular feed presets, spin variation, and mobile companion drill scheduling. |
| [Hydrogen Sports Proton](https://www.hydrogensports.com/) | `ball-machine` | hardware · Proprietary | — | Lightweight compact ball machine controlled via mobile app with target-court grid programming for speed, topspin/backspin, and placement. |
| [Slinger](https://slingerbag.com/) | `ball-machine` | hardware · Proprietary | — | Portable wheel-mounted tennis ball launcher and equipment bag widely paired with external mobile video coaching and auto-editing apps. |

<a id="open-source-cv"></a>

## 4. Modelos y Pipelines Open-Source de Visión por Computador

Repositorios verificados en GitHub para TrackNet, WASB-SBDT, calibración de líneas de pista y simulación física en 3D.

| Recurso | Tipo | Acceso / Licencia | Stars / ID | Resumen verificado |
| :--- | :--- | :--- | :--- | :--- |
| [ArtLabss/tennis-tracking](https://github.com/ArtLabss/tennis-tracking) | `cv-pipeline` | open-source · Unlicense | 731★ | Popular open-source monocular Python pipeline combining court keypoint estimation, player detection, TrackNet ball tracking, and bounce logic. |
| [nv-tlabs/vid2player3d](https://github.com/nv-tlabs/vid2player3d) | `cv-pipeline` | open-source · Custom / Research | 350★ | NVIDIA and Stanford official implementation learning physically simulated 3D tennis skills and rally policies from broadcast match videos. |
| [qaz812345/TrackNetV3](https://github.com/qaz812345/TrackNetV3) | `cv-model` | open-source · MIT-style / Custom | 350★ | Official TrackNetV3 implementation adding estimated background frames, mixup augmentations, and trajectory rectification for occluded sports balls. |
| [yastrebksv/TrackNet](https://github.com/yastrebksv/TrackNet) | `cv-model` | open-source · Unspecified | 263★ | Clean PyTorch TrackNet implementation and bounce classifier training setup tailored for monocular tennis broadcast footage. |
| [nttcom/WASB-SBDT](https://github.com/nttcom/WASB-SBDT) | `cv-model` | open-source · MIT | 222★ | Official BMVC 2023 Widely Applicable Strong Baseline for Sports Ball Detection and Tracking, benchmarked across tennis and four additional sports. |
| [alenzenx/TrackNetV3](https://github.com/alenzenx/TrackNetV3) | `cv-model` | open-source · MIT | 165★ | Attention-augmented TrackNet architecture exploring CBAM attention blocks and multi-frame fusion on high-speed ball tracking benchmarks. |
| [TrackNetV4/TrackNetV4](https://github.com/TrackNetV4/TrackNetV4) | `cv-model` | open-source · MIT | 123★ | Official TrackNetV4 codebase introducing learnable motion attention maps fusion to improve tiny fast-moving ball localization under motion blur. |
| [MaximeBataille/tennis_tracking](https://github.com/MaximeBataille/tennis_tracking) | `cv-pipeline` | open-source · Unspecified | 119★ | Modular computer-vision tennis pipeline combining player detection, court line fitting, TrackNet ball heatmaps, and minimap projection. |
| [ameynarwadkar/Tennis-Analysis-System](https://github.com/ameynarwadkar/Tennis-Analysis-System) | `cv-pipeline` | open-source · Apache-2.0 | 96★ | End-to-end YOLOv8 player tracker, fine-tuned ball detector, and ResNet50 court keypoint regressor computing speeds and mini-court maps. |
| [HarshTomar1234/Tennis-Vision](https://github.com/HarshTomar1234/Tennis-Vision) | `cv-pipeline` | open-source · MIT | 96★ | MIT-licensed computer-vision match analyzer detecting court boundaries, player motion, ball speed, and annotated broadcast overlays. |
| [gchlebus/tennis-court-detection](https://github.com/gchlebus/tennis-court-detection) | `cv-model` | open-source · BSD-3-Clause | 65★ | Classical geometric computer-vision algorithm for fully automatic tennis court line segmentation, Hough candidates, and homography fitting. |
| [AnInsomniacy/tracknet-series-pytorch](https://github.com/AnInsomniacy/tracknet-series-pytorch) | `cv-model` | open-source · Unspecified | 45★ | Unified PyTorch repository packaging multiple TrackNet family variants and pretrained weights for small fast sports object inference. |
| [philippdubach/tennis-vision](https://github.com/philippdubach/tennis-vision) | `cv-pipeline` | open-source · MIT | 14★ | Broadcast tennis pipeline pairing F3ED shot event detection with scoreboard OCR and score-delta reconciliation to recover aces and faults. |

<a id="datasets"></a>

## 5. Datasets Abiertos y Benchmarks de Evaluación

Registros golpe a golpe profesionales (Match Charting), capturas 3D THETIS, TenniSet, F3Set y benchmarks exactos de bote e impacto.

| Recurso | Tipo | Acceso / Licencia | Stars / ID | Resumen verificado |
| :--- | :--- | :--- | :--- | :--- |
| [JeffSackmann/tennis_MatchChartingProject](https://github.com/JeffSackmann/tennis_MatchChartingProject) | `dataset` | open-source · CC-BY-NC-SA / Community | 473★ | Largest crowdsourced pro tennis shot-by-shot dataset detailing serve placement, shot types, court direction, net approaches, and error coding. |
| [serve-and-volley/atp-world-tour-tennis-data](https://github.com/serve-and-volley/atp-world-tour-tennis-data) | `dataset` | open-source · Unspecified | 221★ | Historical Python collection scripts and structured CSV statistics scraped across ATP World Tour tournaments, rankings, and match stats. |
| [TenniSet (HaydenFaulkner/Tennis)](https://github.com/HaydenFaulkner/Tennis) | `dataset` | open-source · MIT | 146★ | Annotated Olympic broadcast tennis video dataset featuring fine-grained temporal event tags, action labels, and player spatial benchmarks. |
| [THETIS-dataset/dataset](https://github.com/THETIS-dataset/dataset) | `dataset` | open-source · Academic Research | 68★ | Three-dimensional Tennis Shots benchmark offering RGB, depth, silhouette masks, and 2D/3D skeletons across 12 shot classes and 55 players. |
| [F3Set/F3Set](https://github.com/F3Set/F3Set) | `benchmark` | open-source · Academic Research | 24★ | ICLR 2025 fine-grained video event detection benchmark and F3ED baseline centered on fast, frequent rally action sequences including f3set-tennis. |
| [jdpulgarin/Tennis-MoCap](https://github.com/jdpulgarin/Tennis-MoCap) | `dataset` | open-source · Custom Research | 14★ | 3D optical motion-capture stroke dataset collected from 17 competitive tennis players for kinematic comparison and stroke modeling. |
| [David-dsv/tennis-bounce-hit-benchmark](https://github.com/David-dsv/tennis-bounce-hit-benchmark) | `benchmark` | open-source · CC-BY-4.0 / MIT | 2★ | Frame-exact monocular joint bounce and hit benchmark covering 345 labeled events across 8 tennis clips for strict contact-frame evaluation. |

<a id="papers"></a>

## 6. Artículos Científicos de Referencia

Publicaciones verificadas sobre seguimiento de bolas rápidas con mapas de calor, detección temporal fina, feedback biomecánico con LLM y salto de dominio.

| Recurso | Tipo | Acceso / Licencia | Stars / ID | Resumen verificado |
| :--- | :--- | :--- | :--- | :--- |
| [TrackNet: A Deep Learning Network for Tracking High-speed and Tiny Objects in Sports Applications](https://arxiv.org/abs/1907.03698) | `paper` | open-source · Open-Access Paper | arXiv:1907.03698 | Foundational VGG/deconv multi-frame Gaussian heatmap network and labeled broadcast tennis dataset enabling single-camera tiny-ball tracking. |
| [RGB Video Based Tennis Action Recognition Using a Deep Historical Long Short-Term Memory](https://arxiv.org/abs/1808.00845) | `paper` | open-source · Open-Access Paper | arXiv:1808.00845 | Early RGB stroke classification study introducing historical-state LSTM modeling evaluated on fine-grained THETIS tennis shot classes. |
| [Vid2Player: Controllable Video Sprites that Behave and Appear like Professional Tennis Players](https://arxiv.org/abs/2008.04524) | `paper` | open-source · Open-Access Paper | arXiv:2008.04524 | SIGGRAPH paper synthesizing controllable pro tennis video sprites from broadcast footage to replay user-directed rallies and tactical matchups. |
| [MonoTrack: Shuttle Trajectory Reconstruction from Monocular Badminton Video](https://arxiv.org/abs/2204.01899) | `paper` | open-source · Open-Access Paper | arXiv:2204.01899 | CVPRW architecture reconstructing 3D physics-informed ball/shuttle trajectories from a single uncalibrated camera; widely adapted to tennis. |
| [TrackNetV3: Enhancing ShuttleCock Tracking with Augmentations and Trajectory Rectification](https://people.cs.nycu.edu.tw/~yushuen/data/TrackNetV3.pdf) | `paper` | open-source · Open-Access Paper | 2023 | ACM Multimedia Asia paper introducing background-frame conditioning, mixup augmentations, and masked inpainting rectification for occluded paths. |
| [Widely Applicable Strong Baseline for Sports Ball Detection and Tracking (WASB-SBDT)](https://arxiv.org/abs/2311.05237) | `paper` | open-source · Open-Access Paper | arXiv:2311.05237 | BMVC 2023 high-resolution HRNet-style sports ball detection baseline setting competitive cross-sport benchmarks including tennis broadcast video. |
| [Learning Physically Simulated Tennis Skills from Broadcast Videos (Vid2Player3D)](https://research.nvidia.com/labs/toronto-ai/vid2player3d/) | `paper` | open-source · Open-Access Paper | 2023 | SIGGRAPH 2023 hybrid low-level imitation and high-level control framework training 3D simulated players directly from noisy broadcast video. |
| [Classification of Tennis Actions Using Deep Learning](https://arxiv.org/abs/2402.02545) | `paper` | open-source · Open-Access Paper | arXiv:2402.02545 | Systematic SlowFast and spatiotemporal deep-learning benchmark across 12 fine-grained stroke classes on the THETIS RGB/3D dataset. |
| [TrackNetV4: Enhancing Fast Sports Object Tracking with Motion Attention Maps](https://arxiv.org/abs/2409.14543) | `paper` | open-source · Open-Access Paper | arXiv:2409.14543 | Fuses frame-difference cues via learnable motion attention maps on top of TrackNetV2/V3 backbones to recover fast blurry balls in tennis and badminton. |
| [F3Set: Towards Analyzing Fast, Frequent, and Fine-grained Events from Videos](https://arxiv.org/abs/2504.08222) | `paper` | open-source · Open-Access Paper | arXiv:2504.08222 | ICLR 2025 formulation for sub-second frame-exact action spotting during fast rallies, introducing F3ED alongside the f3set-tennis benchmark. |
| [Talking Tennis: Language Feedback from 3D Biomechanical Action Recognition](https://arxiv.org/abs/2510.03921) | `paper` | open-source · Open-Access Paper | arXiv:2510.03921 | Bridges 3D skeletal stroke recognition with LLM-generated coaching critiques, demonstrating structured biomechanical cues paired with natural language. |
| [RacketVision: A Multiple Racket Sports Benchmark for Unified Ball and Racket Analysis](https://arxiv.org/abs/2511.17045) | `paper` | open-source · Open-Access Paper | arXiv:2511.17045 | Multi-sport unified benchmark evaluating joint ball tracking, racket localization, and multi-frame trackers (MS-TrackNetV3) across tennis and peers. |
| [TrackNetV5: Residual-Driven Spatio-Temporal Refinement and Motion Direction Decoupling for Fast Object Tracking](https://arxiv.org/abs/2512.02789) | `paper` | open-source · Open-Access Paper | arXiv:2512.02789 | Introduces Motion Direction Decoupling (MDD) and a Transformer R-STR refinement head, advancing TrackNetV2 tennis F1 accuracy to 0.9859. |
| [Can Event Detectors Leave the Broadcast Camera? Evidence from Tennis](https://arxiv.org/abs/2610.38042) | `paper` | open-source · Open-Access Paper | arXiv:2610.38042 | Studies domain-shift robustness when porting bounce and hit detectors trained on elevated TV broadcast angles down to amateur court-level phone cameras. |

<a id="analytics-ecosystem"></a>

## 7. Plataformas Analíticas y Recursos Complementarios

Motores estadísticos, plataformas de datos de circuito, clasificadores abiertos de bote y repositorios tácticos hermanos.

| Recurso | Tipo | Acceso / Licencia | Stars / ID | Resumen verificado |
| :--- | :--- | :--- | :--- | :--- |
| [Tennis Abstract](https://www.tennisabstract.com/) | `analytics-tool` | free · Public Research Portal | — | Independent tennis statistics hub by Jeff Sackmann hosting ATP/WTA Elo ratings, shot-pattern splits, and Match Charting Project leaderboards. |
| [Infosys ATP Tennis AI Platform](https://aws.amazon.com/blogs/media/how-infosys-reimagines-the-game-of-tennis-using-aws/) | `analytics-tool` | commercial · Proprietary | — | Enterprise tour intelligence architecture powering ATP PlayerZone tactical querying, MatchBeats win-momentum timelines, and AI commentary tools. |
| [hikmatazimzade/tennis-ai](https://github.com/hikmatazimzade/tennis-ai) | `analytics-tool` | open-source · MIT | 69★ | Open-source ML ATP match outcome prediction toolkit benchmarking gradient boosting and neural models with an interactive prediction web interface. |
| [glad94/infotennis](https://github.com/glad94/infotennis) | `analytics-tool` | open-source · MIT | 46★ | Python library and CLI utilities for acquiring and normalizing structured ATP Tour match statistics and player metadata. |
| [kjfk/tennis-bounce-detector](https://huggingface.co/kjfk/tennis-bounce-detector) | `cv-model` | open-source · MIT | — | Scale-free HistGradientBoosting bounce classifier trained over TrackNet ball coordinate sequences hosted on Hugging Face. |
| [Spherely/awesome-tennis-tactics](https://github.com/Spherely/awesome-tennis-tactics) | `open-companion` | open-source · CC-BY-4.0 / MIT | — | Twin open-source repository cataloging 20 tennis singles & doubles patterns, 2D SVG court diagrams, coaching playbooks, and interactive 3D replay. |

## Cómo Contribuir y Política de Verificación

Cada enlace apunta directamente a webs oficiales, repositorios GitHub o publicaciones académicas verificadas sin precios inventados ni rankings promocionales. Consulta [CONTRIBUTING.md](CONTRIBUTING.md).
