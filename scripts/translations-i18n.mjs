export const LOCALES = [
  { key: "en", file: "README.md", switchLabel: "English", spherelyPrefix: "" },
  { key: "zh-CN", file: "README.zh-CN.md", switchLabel: "简体中文", spherelyPrefix: "/zh-hans" },
  { key: "zh-TW", file: "README.zh-TW.md", switchLabel: "繁體中文", spherelyPrefix: "/zh-hant" },
  { key: "ja", file: "README.ja.md", switchLabel: "日本語", spherelyPrefix: "/ja" },
  { key: "es", file: "README.es.md", switchLabel: "Español", spherelyPrefix: "/es" },
  { key: "ko", file: "README.ko.md", switchLabel: "한국어", spherelyPrefix: "/ko" },
];

export const CATEGORY_COPY = {
  en: {
    "consumer-apps": {
      title: "1. Consumer AI Tennis Apps & Coaching Tools",
      intro: "Mobile, desktop, and web tools for rally auto-editing, stroke biomechanics scoring, match charting, and gear logs.",
    },
    "smart-courts": {
      title: "2. Smart Courts & Electronic Line Calling (ELC)",
      intro: "Multi-camera optical and acoustic court hardware providing automated line calls, bounce coordinates, and tactical tracking.",
    },
    "ball-machines": {
      title: "3. Smart AI Ball Machines & Connected Launchers",
      intro: "Vision-guided, adaptive, and app-programmable tennis ball machines paired seamlessly with video review apps.",
    },
    "open-source-cv": {
      title: "4. Open-Source Computer Vision Models & Pipelines",
      intro: "Public GitHub codebases for TrackNet/WASB ball detection, court keypoint calibration, pose estimation, and 3D rally physics.",
    },
    datasets: {
      title: "5. Open Datasets & Evaluation Benchmarks",
      intro: "Annotated broadcast sequences, RGB/3D skeletal stroke libraries, bounce-hit frame benchmarks, and shot-by-shot match archives.",
    },
    papers: {
      title: "6. Landmark Research Papers",
      intro: "Peer-reviewed and arXiv milestones spanning tiny-ball heatmap tracking, event spotting, biomechanical coaching LLMs, and broadcast domain transfer.",
    },
    "analytics-ecosystem": {
      title: "7. Analytics Platforms & Companion Open Resources",
      intro: "Statistical rating engines, tour match intelligence, open-weight bounce classifiers, and tactical 3D repositories.",
    },
  },
  "zh-CN": {
    "consumer-apps": {
      title: "1. 消费级网球 AI 应用与视频复盘工具",
      intro: "涵盖回合自动去无效时间剪辑、动作生物力学评分、比赛记分统计与穿线器材记录的手机及桌面工具。",
    },
    "smart-courts": {
      title: "2. 智慧球场与电子司线（ELC）硬件系统",
      intro: "结合高速光学多机位与声学阵列麦克风的场端系统，提供自动判界、落点追踪与发球速度/旋转测量。",
    },
    "ball-machines": {
      title: "3. 智能 AI 发球机与联网训练设备",
      intro: "支持视觉自适应喂球、App 多区域编程与击球节奏训练的智能发球机生态（常与手机 AI 剪辑复盘配套使用）。",
    },
    "open-source-cv": {
      title: "4. 开源计算机视觉模型与完整推理管线",
      intro: "围绕 TrackNet 系列、WASB-SBDT 小球追踪、球场关键点标定与 3D 动作模仿的 GitHub 开源项目（均已实测星标与协议）。",
    },
    datasets: {
      title: "5. 开源数据集与评测基准",
      intro: "包含职业击球逐拍库（Match Charting）、THETIS 3D 骨骼动作库、TenniSet、F3Set 时序事件与精确触地/触拍评测集。",
    },
    papers: {
      title: "6. 核心学术论文与技术里程碑",
      intro: "聚焦高速微小球体热图追踪、稠密微事件检测、3D 生物力学语言反馈及“广播视角迁移至手机场边视角”的前沿研究。",
    },
    "analytics-ecosystem": {
      title: "7. 数据分析平台与配套开源仓库",
      intro: "职业数据统计站、巡回赛 AI 分析平台、开源落点分类器及配套的网球战术库与 3D 交互演示工具。",
    },
  },
  "zh-TW": {
    "consumer-apps": {
      title: "1. 消費級網球 AI 應用與影片復盤工具",
      intro: "涵蓋回合自動剪輯、動作生物力學評分、比賽計分統計與穿線器材紀錄的行動端與桌面分析工具。",
    },
    "smart-courts": {
      title: "2. 智慧球場與電子司線（ELC）系統",
      intro: "結合高速光學多機位與聲學陣列的場端智慧系統，提供自動判界、落點追蹤與發球速度／旋轉量測。",
    },
    "ball-machines": {
      title: "3. 智慧 AI 發球機與聯網訓練硬體",
      intro: "支援視覺自適應餵球、App 多區域編程與節奏訓練的智慧發球機平台（常搭配手機 AI 剪輯軟體進行動作復盤）。",
    },
    "open-source-cv": {
      title: "4. 開源電腦視覺模型與完整追蹤管線",
      intro: "涵蓋 TrackNet 系列、WASB-SBDT 小球偵測、球場關鍵點校正與 3D 動作模仿的 GitHub 開源專案。",
    },
    datasets: {
      title: "5. 開源資料集與評測基準",
      intro: "收錄職業逐拍數據庫（Match Charting）、THETIS 3D 動作庫、TenniSet、F3Set 與單目彈跳／擊球精確評測集。",
    },
    papers: {
      title: "6. 代表性學術論文與技術里程碑",
      intro: "聚焦高速微小球體熱圖追蹤、細粒度事件定位、3D 生物力學語言回饋與跨視角網球模型研究。",
    },
    "analytics-ecosystem": {
      title: "7. 數據分析平台與配套開源生態",
      intro: "網球數據統計網站、職業巡迴賽 AI 平台、開源彈跳分類模型與配套 3D 網球戰術庫。",
    },
  },
  ja: {
    "consumer-apps": {
      title: "1. 一般プレイヤー向け AI テニスアプリ・コーチングツール",
      intro: "ラリー自動編集、スイング解析・スコアリング、試合スタッツ記録、ギア管理に対応したモバイル／デスクトップアプリ。",
    },
    "smart-courts": {
      title: "2. スマートコート・電子ライン判定（ELC）システム",
      intro: "高フレームレート光学カメラと音響マイクアレイを組み合わせ、自動イン／アウト判定と弾道計測を行うコート常設・可搬システム。",
    },
    "ball-machines": {
      title: "3. スマート AI 球出しマシン・連携トレーニング機器",
      intro: "プレイヤーの動きを認識するビジョン搭載マシンやアプリ制御ランチャー（動画自動編集アプリと併用することで復習効率を高められます）。",
    },
    "open-source-cv": {
      title: "4. オープンソース Computer Vision モデル＆パイプライン",
      intro: "TrackNet 系・WASB-SBDT ボール検出、コートキーポイント校正、3D スキル学習などの検証済み GitHub 実装。",
    },
    datasets: {
      title: "5. オープンデータセット＆ベンチマーク",
      intro: "プロ試合ショット単位データ、THETIS 3D 動作データ、TenniSet、F3Set、バウンド・インパクト瞬間ベンチマーク。",
    },
    papers: {
      title: "6. 主要研究論文（arXiv・国際会議）",
      intro: "高速微小ボール追跡、高頻度ラリーイベント検出、3D バイオメカニクス言語フィードバック、放送カメラとスマホ視点のドメインシフト研究。",
    },
    "analytics-ecosystem": {
      title: "7. データ分析プラットフォーム＆関連オープンリソース",
      intro: "Elo レーティング・統計サイト、ツアー公式 AI 基盤、公開バウンド分類器、関連するオープン戦術リポジトリ。",
    },
  },
  es: {
    "consumer-apps": {
      title: "1. Apps de Tenis con IA para Jugadores y Entrenadores",
      intro: "Herramientas móviles, web y de escritorio para edición automática de rallies, evaluación biomecánica del golpe, estadísticas y registro de material.",
    },
    "smart-courts": {
      title: "2. Pistas Inteligentes y Sistemas de Juicio Electrónico (ELC)",
      intro: "Equipos ópticos multicámara y matrices acústicas para canto automático de líneas, coordenadas de bote y analítica de pista.",
    },
    "ball-machines": {
      title: "3. Máquinas Lanzapelotas Inteligentes con IA",
      intro: "Lanzapelotas adaptativas con visión artificial y programación por app, pensadas para combinarse con apps de análisis en vídeo.",
    },
    "open-source-cv": {
      title: "4. Modelos y Pipelines Open-Source de Visión por Computador",
      intro: "Repositorios verificados en GitHub para TrackNet, WASB-SBDT, calibración de líneas de pista y simulación física en 3D.",
    },
    datasets: {
      title: "5. Datasets Abiertos y Benchmarks de Evaluación",
      intro: "Registros golpe a golpe profesionales (Match Charting), capturas 3D THETIS, TenniSet, F3Set y benchmarks exactos de bote e impacto.",
    },
    papers: {
      title: "6. Artículos Científicos de Referencia",
      intro: "Publicaciones verificadas sobre seguimiento de bolas rápidas con mapas de calor, detección temporal fina, feedback biomecánico con LLM y salto de dominio.",
    },
    "analytics-ecosystem": {
      title: "7. Plataformas Analíticas y Recursos Complementarios",
      intro: "Motores estadísticos, plataformas de datos de circuito, clasificadores abiertos de bote y repositorios tácticos hermanos.",
    },
  },
  ko: {
    "consumer-apps": {
      title: "1. 소비자용 AI 테니스 앱 및 코칭 도구",
      intro: "랠리 자동 편집, 스윙 바이오메카닉스 피드백, 경기 스탯 차팅 및 장비 기록을 지원하는 모바일·데스크톱 앱.",
    },
    "smart-courts": {
      title: "2. 스마트 코트 및 전자 라인 판정(ELC) 시스템",
      intro: "고속 다중 카메라와 음향 센서 어레이를 결합해 자동 인/아웃 판정과 바운스 궤적을 제공하는 코트 시스템.",
    },
    "ball-machines": {
      title: "3. 스마트 AI 볼 머신 및 커넥티드 트레이닝 장비",
      intro: "비전 기반 위치 추적과 앱 연동 드릴 시퀀스를 지원하는 스마트 볼 머신(모바일 영상 AI 복기 앱과 함께 활용).",
    },
    "open-source-cv": {
      title: "4. 오픈소스 컴퓨터 비전 모델 및 파이프라인",
      intro: "TrackNet 시리즈, WASB-SBDT 볼 추적, 코트 키포인트 캘리브레이션, 3D 시뮬레이션 기반 GitHub 오픈소스 저장소.",
    },
    datasets: {
      title: "5. 오픈 데이터셋 및 평가 벤치마크",
      intro: "프로 경기 샷 단위 데이터(Match Charting), THETIS 3D 동작 데이터, TenniSet, F3Set 및 바운스/임팩트 프레임 벤치마크.",
    },
    papers: {
      title: "6. 핵심 연구 논문 및 기술 마일스톤",
      intro: "고속 소형 공 히트맵 추적, 밀집 랠리 이벤트 검출, 3D 바이오메카닉스 LLM 코칭 및 방송-모바일 시점 전이 연구.",
    },
    "analytics-ecosystem": {
      title: "7. 데이터 분석 플랫폼 및 동반 오픈소스",
      intro: "독립 테니스 통계 허브, 투어 AI 플랫폼, 오픈소스 바운스 분류기 및 3D 테니스 전술 동반 저장소.",
    },
  },
};

export const UI_COPY = {
  en: {
    title: "Awesome Tennis AI",
    subtitle: "Source-verified open registry of Tennis AI: consumer coaching apps, smart courts, AI ball machines, open-source computer vision models, datasets, and landmark papers.",
    badgeLine: "Verified Snapshot: 2026-12-04 · Primary Sources Only · CC BY 4.0 (Data & Docs) / MIT (Code, Schema & Skill)",
    tocTitle: "Quick Navigation",
    playbooksTitle: "Engineering & Selection Playbooks",
    playbooks: [
      ["Single-Camera Tennis CV Pipeline Architecture", "docs/tennis-cv-pipeline-architecture.md"],
      ["Consumer Tennis AI Selection Guide", "docs/consumer-tennis-ai-selection-guide.md"],
      ["Open Tennis Datasets & Benchmarks Guide", "docs/open-datasets-and-evaluation-benchmarks.md"],
      ["AI Agent Lookup Skill (tennis-ai-researcher)", "skills/tennis-ai-researcher/SKILL.md"],
    ],
    companionTitle: "Interactive Companions & Twin Open-Source Library",
    companionBullets: [
      ["Best AI Tennis Apps Guide (playspherely.com)", "/guides/best-tennis-ai-apps/"],
      ["Interactive 3D Tennis Tactics Library (playspherely.com)", "/tactics/"],
      ["Twin Repository: Spherely/awesome-tennis-tactics", "https://github.com/Spherely/awesome-tennis-tactics"],
      ["Sister Repository: Spherely/awesome-badminton-ai (65 Verified Resources)", "https://github.com/Spherely/awesome-badminton-ai"],
      ["Spherely Tennis AI Coach Overview", "https://www.playspherely.com/tennis/ai-coach/"],
    ],
    headers: {
      name: "Resource",
      type: "Type",
      access: "Access / License",
      meta: "Stars / ID",
      summary: "Verified Summary",
    },
    contributingTitle: "Contributing & Verification Policy",
    contributingCopy: "Every link in this repository points directly to its official website, GitHub repository, arXiv/CVF publication, or public dataset host—verified via automated HTTP checks and exact API metadata without fabricated prices or unverified accuracy claims. See [CONTRIBUTING.md](CONTRIBUTING.md) and `node scripts/validate.mjs`.",
  },
  "zh-CN": {
    title: "Awesome Tennis AI（网球 AI 全景开源索引）",
    subtitle: "经真实 HTTP 与官方元数据逐项核验的网球 AI 开源索引：覆盖消费级 AI 网球应用、智慧球场、智能发球机、开源 CV 视觉模型、公开数据集与里程碑论文。",
    badgeLine: "核验基准日：2026-12-04 · 仅收录一手官方源 · CC BY 4.0（数据与文档）/ MIT（脚本、Schema 与 Agent Skill）",
    tocTitle: "目录导航",
    playbooksTitle: "工程实践与选型指南",
    playbooks: [
      ["单目网球计算机视觉（CV）管线架构指南", "docs/tennis-cv-pipeline-architecture.md"],
      ["消费级网球 AI 应用、智能球场与发球机选型指南", "docs/consumer-tennis-ai-selection-guide.md"],
      ["网球开源数据集与统一评测基准指南", "docs/open-datasets-and-evaluation-benchmarks.md"],
      ["AI Agent 检索技能（tennis-ai-researcher）", "skills/tennis-ai-researcher/SKILL.md"],
    ],
    companionTitle: "小球圈（Spherely）互动专区与姊妹开源库",
    companionBullets: [
      ["网球 AI 应用对比指南（playspherely.com 中文版）", "/guides/best-tennis-ai-apps/"],
      ["小球圈 3D 光学动捕网球战术板（在线互动）", "/tactics/"],
      ["姊妹仓库：Spherely/awesome-tennis-tactics（20 套网球单双打战术库）", "https://github.com/Spherely/awesome-tennis-tactics"],
      ["姊妹仓库：Spherely/awesome-badminton-ai（羽毛球 AI 65 项索引）", "https://github.com/Spherely/awesome-badminton-ai"],
      ["小球圈 App 网球 AI 教练与自动回合剪辑", "https://www.playspherely.com/zh-hans/tennis/ai-coach/"],
    ],
    headers: {
      name: "项目 / 产品",
      type: "类型",
      access: "授权 / 模式",
      meta: "星标 / 编号",
      summary: "事实说明",
    },
    contributingTitle: "贡献规范与事实核验标准",
    contributingCopy: "本仓库严守一手源核验原则：所有外部链接均为官方网站、GitHub 原始仓库、arXiv / CVF 论文或公开数据集源地址，不编造准确度排名，不标注易过时的货币价格标签。提交规范见 [CONTRIBUTING.md](CONTRIBUTING.md)，本地校验可运行 `node scripts/validate.mjs` 与 `node scripts/verify-links.mjs`。",
  },
  "zh-TW": {
    title: "Awesome Tennis AI（網球 AI 技術開源索引）",
    subtitle: "逐項完成一手官網與 GitHub／arXiv 元數據核驗的網球 AI 索引庫：涵蓋消費級網球 AI App、智慧球場、AI 發球機、開源視覺模型、資料集與關鍵論文。",
    badgeLine: "核驗基準日：2026-12-04 · 僅收錄一手官方來源 · CC BY 4.0（資料與文件）／ MIT（腳本、Schema 與 Skill）",
    tocTitle: "目錄導覽",
    playbooksTitle: "工程架構與選型指南",
    playbooks: [
      ["單目網球電腦視覺（CV）系統架構指南", "docs/tennis-cv-pipeline-architecture.md"],
      ["網球 AI 應用、智慧球場與發球機選型指南", "docs/consumer-tennis-ai-selection-guide.md"],
      ["網球開源資料集與評測基準手冊", "docs/open-datasets-and-evaluation-benchmarks.md"],
      ["AI Agent 檢索技能（tennis-ai-researcher）", "skills/tennis-ai-researcher/SKILL.md"],
    ],
    companionTitle: "小球圈（Spherely）互動專區與姊妹開源庫",
    companionBullets: [
      ["網球 AI 應用對比指南（playspherely.com 繁中版）", "/guides/best-tennis-ai-apps/"],
      ["小球圈 3D 動捕網球戰術互動板", "/tactics/"],
      ["姊妹儲存庫：Spherely/awesome-tennis-tactics（網球單雙打戰術庫）", "https://github.com/Spherely/awesome-tennis-tactics"],
      ["姊妹儲存庫：Spherely/awesome-badminton-ai（羽球 AI 65 項索引）", "https://github.com/Spherely/awesome-badminton-ai"],
      ["小球圈 App 網球 AI 教練與自動回合剪輯", "https://www.playspherely.com/zh-hant/tennis/ai-coach/"],
    ],
    headers: {
      name: "資源名稱",
      type: "類型",
      access: "授權／模式",
      meta: "星標／編號",
      summary: "核心摘要",
    },
    contributingTitle: "貢獻與事實核驗原則",
    contributingCopy: "本庫所有連結皆經實測並指向官方一手頁面、GitHub 原始碼或公開論文庫，嚴禁未經證實的排名宣傳或貨幣標價。詳細貢獻方式請見 [CONTRIBUTING.md](CONTRIBUTING.md)。",
  },
  ja: {
    title: "Awesome Tennis AI（テニス AI 検証済みオープン索引）",
    subtitle: "公式一次情報・GitHub API・arXiv 実査済みのテニス AI 技術レジストリ：AI アプリ、スマートコート、AI 球出し機、オープンソース CV モデル、データセット、主要論文を収録。",
    badgeLine: "検証基準日：2026-12-04 · 一次情報リンクのみ収録 · CC BY 4.0（データ／文書）／ MIT（スクリプト・Schema・Skill）",
    tocTitle: "目次",
    playbooksTitle: "技術・選定プレイブック（英語原文）",
    playbooks: [
      ["単眼カメラ・テニス CV パイプライン設計ガイド", "docs/tennis-cv-pipeline-architecture.md"],
      ["プレイヤー・コーチ向け AI テニス選定ガイド", "docs/consumer-tennis-ai-selection-guide.md"],
      ["公開データセット＆ベンチマーク評価ガイド", "docs/open-datasets-and-evaluation-benchmarks.md"],
      ["AI エージェント検索スキル（tennis-ai-researcher）", "skills/tennis-ai-researcher/SKILL.md"],
    ],
    companionTitle: "Spherely インタラクティブ環境＆姉妹リポジトリ",
    companionBullets: [
      ["AI テニスアプリ比較ガイド（playspherely.com 日本語版）", "/guides/best-tennis-ai-apps/"],
      ["Spherely 3D モーションキャプチャ戦術ボード", "/tactics/"],
      ["姉妹リポジトリ：Spherely/awesome-tennis-tactics（テニス戦術ライブラリ）", "https://github.com/Spherely/awesome-tennis-tactics"],
      ["姉妹リポジトリ：Spherely/awesome-badminton-ai（バドミントン AI 索引）", "https://github.com/Spherely/awesome-badminton-ai"],
      ["Spherely テニスガイド＆自動ラリー編集", "https://www.playspherely.com/ja/tennis/"],
    ],
    headers: {
      name: "リソース名",
      type: "種別",
      access: "アクセス／ライセンス",
      meta: "Stars / ID",
      summary: "概要",
    },
    contributingTitle: "コントリビューション・検証基準",
    contributingCopy: "すべてのリンクは公式サイト、GitHub リポジトリ、arXiv / CVF 論文などの一次情報のみを採用しています。コントリビューション手順は [CONTRIBUTING.md](CONTRIBUTING.md) をご覧ください。",
  },
  es: {
    title: "Awesome Tennis AI (Registro Abierto Verificado)",
    subtitle: "Índice curado y verificado sobre fuentes primarias de IA en tenis: apps para jugadores y entrenadores, pistas inteligentes, lanzapelotas con IA, visión por computador open-source, datasets y papers clave.",
    badgeLine: "Fecha de verificación: 2026-12-04 · Solo fuentes primarias · CC BY 4.0 (Datos/Docs) / MIT (Código, Schema y Skill)",
    tocTitle: "Navegación rápida",
    playbooksTitle: "Guías Técnicas y de Selección",
    playbooks: [
      ["Arquitectura de Pipeline CV Monocular en Tenis", "docs/tennis-cv-pipeline-architecture.md"],
      ["Guía de Selección de Apps, Pistas y Máquinas de Tenis con IA", "docs/consumer-tennis-ai-selection-guide.md"],
      ["Guía de Datasets Abiertos y Benchmarks", "docs/open-datasets-and-evaluation-benchmarks.md"],
      ["Skill para Agentes de IA (tennis-ai-researcher)", "skills/tennis-ai-researcher/SKILL.md"],
    ],
    companionTitle: "Recursos Interactivos Spherely y Repositorio Hermano",
    companionBullets: [
      ["Comparativa de Apps de Tenis con IA (playspherely.com)", "/guides/best-tennis-ai-apps/"],
      ["Pizarra Táctica Interactiva en 3D (playspherely.com)", "/tactics/"],
      ["Repositorio hermano: Spherely/awesome-tennis-tactics", "https://github.com/Spherely/awesome-tennis-tactics"],
      ["Repositorio hermano: Spherely/awesome-badminton-ai (65 recursos)", "https://github.com/Spherely/awesome-badminton-ai"],
      ["Resumen de Tenis con IA en Spherely", "https://www.playspherely.com/es/tennis/"],
    ],
    headers: {
      name: "Recurso",
      type: "Tipo",
      access: "Acceso / Licencia",
      meta: "Stars / ID",
      summary: "Resumen verificado",
    },
    contributingTitle: "Cómo Contribuir y Política de Verificación",
    contributingCopy: "Cada enlace apunta directamente a webs oficiales, repositorios GitHub o publicaciones académicas verificadas sin precios inventados ni rankings promocionales. Consulta [CONTRIBUTING.md](CONTRIBUTING.md).",
  },
  ko: {
    title: "Awesome Tennis AI (검증된 테니스 AI 오픈 레지스트리)",
    subtitle: "공식 1차 출처·GitHub API·arXiv 검증을 거친 테니스 AI 종합 인덱스: 소비자용 AI 코칭 앱, 스마트 코트, AI 볼 머신, 오픈소스 비전 모델, 데이터셋 및 핵심 논문 수록.",
    badgeLine: "검증 기준일: 2026-12-04 · 1차 출처만 수록 · CC BY 4.0 (데이터/문서) / MIT (스크립트·Schema·Skill)",
    tocTitle: "빠른 탐색",
    playbooksTitle: "엔지니어링 및 선택 가이드",
    playbooks: [
      ["단안 카메라 테니스 컴퓨터 비전(CV) 파이프라인 아키텍처", "docs/tennis-cv-pipeline-architecture.md"],
      ["테니스 AI 앱·스마트 코트·볼 머신 선택 가이드", "docs/consumer-tennis-ai-selection-guide.md"],
      ["오픈 데이터셋 및 벤치마크 평가 가이드", "docs/open-datasets-and-evaluation-benchmarks.md"],
      ["AI 에이전트 조회 스킬 (tennis-ai-researcher)", "skills/tennis-ai-researcher/SKILL.md"],
    ],
    companionTitle: "Spherely 인터랙티브 동반 가이드 및 자매 저장소",
    companionBullets: [
      ["최고의 AI 테니스 앱 비교 가이드 (playspherely.com 한국어)", "/guides/best-tennis-ai-apps/"],
      ["Spherely 3D 모션 캡처 테니스 전술 보드", "/tactics/"],
      ["자매 저장소: Spherely/awesome-tennis-tactics", "https://github.com/Spherely/awesome-tennis-tactics"],
      ["자매 저장소: Spherely/awesome-badminton-ai (배드민턴 AI 65개)", "https://github.com/Spherely/awesome-badminton-ai"],
      ["Spherely 테니스 및 자동 랠리 편집 안내", "https://www.playspherely.com/ko/tennis/"],
    ],
    headers: {
      name: "리소스",
      type: "유형",
      access: "접근 / 라이선스",
      meta: "Stars / ID",
      summary: "검증된 요약",
    },
    contributingTitle: "기여 및 출처 검증 정책",
    contributingCopy: "본 저장소의 모든 URL은 공식 사이트, GitHub 원본 저장소, arXiv / CVF 논문 등 1차 출처만 직접 연결하며 임의 가격이나 과장된 순위를 표기하지 않습니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요.",
  },
};
