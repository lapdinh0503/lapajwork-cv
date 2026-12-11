export const locales = ["en", "vi", "fr", "ja", "ko", "zh"] as const;

export type Locale = (typeof locales)[number];

export type SocialKey =
  | "facebook"
  | "instagram"
  | "tiktok"
  | "gmail"
  | "linkedin"
  | "github";

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  location: string;
  points: string[];
};

export type ProjectItem = {
  name: string;
  summary: string;
  tags: string[];
  href: string;
};

export type SkillGroup = {
  group: string;
  items: string[];
};

export type EducationItem = {
  school: string;
  credential: string;
  period: string;
};

export type CvContent = {
  metaTitle: string;
  metaDescription: string;
  nav: {
    home: string;
    cv: string;
    contact: string;
    menu: string;
    language: string;
    skip: string;
  };
  hero: {
    kicker: string;
    name: string;
    role: string;
    summary: string;
    status: string;
    ctaCv: string;
    ctaContact: string;
  };
  cv: {
    label: string;
    print: string;
    experience: string;
    projects: string;
    skills: string;
    education: string;
  };
  contact: {
    title: string;
    lead: string;
    copyEmail: string;
    copied: string;
    close: string;
    empty: string;
    newTab: string;
  };
  theme: {
    toLight: string;
    toDark: string;
  };
  chat: {
    title: string;
    open: string;
    close: string;
    name: string;
    contact: string;
    message: string;
    send: string;
    sending: string;
    sent: string;
    unavailable: string;
    cooldown: string;
    required: string;
    invalid: string;
    failed: string;
    summary: string;
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
};

const en: CvContent = {
  metaTitle: "DINH QUOC LAP — AI-IoT Engineer | Portfolio & CV",
  metaDescription:
    "Portfolio and curriculum vitae of Dinh Quoc Lap, AI-IoT Engineer specializing in Full-Stack AI applications, Computer Vision, and embedded systems.",
  nav: {
    home: "Home",
    cv: "CV",
    contact: "Contact",
    menu: "Menu",
    language: "Language",
    skip: "Skip to content",
  },
  hero: {
    kicker: "Portfolio & curriculum vitae",
    name: "DINH QUOC LAP",
    role: "AI-IoT Engineer",
    summary:
      "Highly motivated IoT and AI Engineer with a strong track record of applying academic knowledge to real-world applications. Proven ability to develop full-stack applications with integrated AI features, build computer vision systems, and deploy multimodal machine learning models.",
    status: "Open to AI & Full-Stack opportunities",
    ctaCv: "Read the CV",
    ctaContact: "Contact",
  },
  cv: {
    label: "Curriculum vitae",
    print: "Print / Save PDF",
    experience: "Work Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
  },
  contact: {
    title: "Contact",
    lead: "Ho Chi Minh City, Vietnam · +84 387 242 470",
    copyEmail: "Copy email",
    copied: "Copied",
    close: "Close",
    empty: "No public channels are listed yet. Use chat to write directly.",
    newTab: "Opens in a new tab",
  },
  theme: {
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
  chat: {
    title: "Chat for Work",
    open: "Open chat for work",
    close: "Close chat",
    name: "Name",
    contact: "Email or contact",
    message: "Message",
    send: "Send message",
    sending: "Sending",
    sent: "Message received. I will reply when I can.",
    unavailable: "Message checked. Delivery is temporarily unavailable.",
    cooldown: "Please wait {seconds}s before another message.",
    required: "This field is required.",
    invalid: "Enter a valid contact.",
    failed: "Could not send. Try again.",
    summary: "Check the form",
  },
  experience: [
    {
      role: "Full-Stack AI Engineer",
      org: "MILO TECHNOLOGY CO., LTD.",
      period: "March 2026 — Present",
      location: "Ho Chi Minh City, Vietnam",
      points: [
        "Develop comprehensive full-stack applications, engineering both frontend interfaces and backend architectures with integrated Artificial Intelligence capabilities.",
        "Implement computer vision models and utilize TensorFlow frameworks to build and deploy intelligent features within the applications.",
        "Train and optimize system data to continuously enhance the accuracy, performance, and reliability of the integrated machine learning models.",
      ],
    },
  ],
  projects: [
    {
      name: "Employee Behavior Classification Model (Multimodal Analysis)",
      summary:
        "Fine-tuned YOLOv8 for real-time human detection and enhanced YuNet/sFace for employee facial recognition alongside body gesture detection (arm crossing, hand clasping, bowing). Synchronized gestures with speech via late fusion in a deployed Windows desktop app.",
      tags: ["YOLOv8", "YuNet / sFace", "Multimodal AI", "Late Fusion", "Windows App"],
      href: "https://github.com/lapdinh0503/multimodal-behavior-classifier",
    },
    {
      name: "Smart OCR Translator (Chrome Extension)",
      summary:
        "Multilingual translation extension with advanced OCR featuring highlight-to-translate for raw text and screen capture translation for image text. Architected a hybrid translation engine merging external APIs with fine-tuned local models for low latency.",
      tags: ["Chrome Extension", "OCR", "Hybrid LLM", "Local AI"],
      href: "https://chromewebstore.google.com/detail/smart-ocrtranslator/dpnijadghhbjjenpjnejhaalijeplokl",
    },
    {
      name: "Autonomous Traffic Sign Recognition Vehicle",
      summary:
        "Assembled a custom four-wheel omnidirectional robot platform powered by Raspberry Pi 4, trained a custom traffic sign recognition model, and integrated LiDAR sensors with ROS2 for autonomous navigation.",
      tags: ["Raspberry Pi 4", "ROS2", "LiDAR", "Computer Vision"],
      href: "",
    },
  ],
  skills: [
    {
      group: "AI & Machine Learning",
      items: [
        "Computer Vision",
        "TensorFlow",
        "YOLO",
        "RAG",
        "Data Training",
        "Multimodal Analysis",
        "OCR",
      ],
    },
    {
      group: "Software & Hardware",
      items: [
        "Full-Stack Development (Frontend / Backend)",
        "Application Deployment",
        "ROS2",
        "Desktop App Development",
        "IoT Systems & PCB Design",
        "Data Acquisition (Web Scraping)",
        "Raspberry Pi · Jetson · STM32 · Arduino · ESP32",
      ],
    },
    {
      group: "Soft Skills & Languages",
      items: [
        "Strategic Planning",
        "Project Management",
        "Analytical Problem Solving",
        "Vietnamese (Native)",
        "English (Basic)",
      ],
    },
  ],
  education: [
    {
      school: "Industrial University of Ho Chi Minh City (IUH)",
      credential:
        "Engineer's Degree in Internet of Things (IoT) and Applied Artificial Intelligence — Thesis: Building an Employee Behavior Classification Model Based on Speech and Non-verbal Signals",
      period: "2021 — 2026",
    },
  ],
};

const vi: CvContent = {
  metaTitle: "ĐINH QUỐC LẬP — Kỹ sư AI-IoT | Hồ sơ và CV",
  metaDescription:
    "Hồ sơ và sơ yếu lý lịch của ĐINH QUỐC LẬP, Kỹ sư AI-IoT chuyên phát triển ứng dụng Full-Stack tích hợp AI, Thị giác máy tính và hệ thống nhúng.",
  nav: {
    home: "Trang chủ",
    cv: "CV",
    contact: "Liên hệ",
    menu: "Menu",
    language: "Ngôn ngữ",
    skip: "Chuyển tới nội dung",
  },
  hero: {
    kicker: "Hồ sơ & Sơ yếu lý lịch",
    name: "ĐINH QUỐC LẬP",
    role: "Kỹ sư AI-IoT",
    summary:
      "Kỹ sư IoT và Trí tuệ nhân tạo ứng dụng với nền tảng vững chắc trong việc đưa công nghệ vào bài toán thực tế. Có kinh nghiệm phát triển ứng dụng Full-Stack tích hợp AI, xây dựng hệ thống thị giác máy tính (Computer Vision) và triển khai các mô hình học máy đa phương thức.",
    status: "Sẵn sàng hợp tác dự án AI & Full-Stack",
    ctaCv: "Xem CV",
    ctaContact: "Liên hệ",
  },
  cv: {
    label: "Sơ yếu lý lịch",
    print: "In / Lưu PDF",
    experience: "Kinh nghiệm làm việc",
    projects: "Dự án tiêu biểu",
    skills: "Kỹ năng chuyên môn",
    education: "Học vấn",
  },
  contact: {
    title: "Liên hệ",
    lead: "TP. Hồ Chí Minh, Việt Nam · +84 387 242 470",
    copyEmail: "Sao chép email",
    copied: "Đã sao chép",
    close: "Đóng",
    empty: "Chưa có kênh công khai. Hãy dùng khung chat để nhắn trực tiếp.",
    newTab: "Mở trong tab mới",
  },
  theme: {
    toLight: "Chuyển sang chế độ sáng",
    toDark: "Chuyển sang chế độ tối",
  },
  chat: {
    title: "Chat công việc",
    open: "Mở chat công việc",
    close: "Đóng chat",
    name: "Họ và tên",
    contact: "Email hoặc SĐT / Zalo",
    message: "Nội dung tin nhắn",
    send: "Gửi tin nhắn",
    sending: "Đang gửi",
    sent: "Đã nhận tin nhắn. Tôi sẽ phản hồi sớm nhất có thể.",
    unavailable: "Tin đã được kiểm tra. Kênh gửi tạm thời chưa sẵn sàng.",
    cooldown: "Vui lòng đợi {seconds} giây trước khi gửi tin tiếp theo.",
    required: "Trường này là bắt buộc.",
    invalid: "Vui lòng nhập thông tin liên hệ hợp lệ.",
    failed: "Không gửi được. Hãy thử lại.",
    summary: "Kiểm tra biểu mẫu",
  },
  experience: [
    {
      role: "Kỹ sư AI Full-Stack",
      org: "CÔNG TY TNHH CÔNG NGHỆ MILO",
      period: "Tháng 3/2026 — Hiện tại",
      location: "TP. Hồ Chí Minh, Việt Nam",
      points: [
        "Phát triển trọn gói ứng dụng Full-Stack, thiết kế cả giao diện Frontend và kiến trúc Backend tích hợp tính năng Trí tuệ nhân tạo.",
        "Triển khai các mô hình Thị giác máy tính (Computer Vision) và sử dụng framework TensorFlow để xây dựng tính năng thông minh cho hệ thống.",
        "Huấn luyện và tối ưu hóa dữ liệu hệ thống nhằm liên tục nâng cao độ chính xác, hiệu năng và độ tin cậy của mô hình học máy.",
      ],
    },
  ],
  projects: [
    {
      name: "Mô hình phân loại hành vi nhân viên (Phân tích đa phương thức)",
      summary:
        "Tinh chỉnh mô hình YOLOv8 nhận diện người thời gian thực, nâng cấp YuNet và sFace đạt độ chính xác cao trong nhận diện khuôn mặt. Xây dựng bộ nhận diện cử chỉ cơ thể (khoanh tay, chắp tay, cúi chào) kết hợp giọng nói bằng kỹ thuật Late Fusion và đóng gói thành ứng dụng tối ưu trên Windows.",
      tags: ["YOLOv8", "YuNet / sFace", "Multimodal AI", "Late Fusion", "Windows App"],
      href: "https://github.com/lapdinh0503/multimodal-behavior-classifier",
    },
    {
      name: "Smart OCR Translator (Tiện ích mở rộng Chrome)",
      summary:
        "Phát triển tiện ích dịch đa ngôn ngữ tích hợp nhận dạng ký tự quang học (OCR) nâng cao với tính năng bôi đen dịch nhanh văn bản và chụp vùng màn hình để dịch chữ trong ảnh. Thiết kế kiến trúc dịch lai kết hợp API ngoài với mô hình AI cục bộ tinh chỉnh giúp phản hồi độ trễ thấp.",
      tags: ["Chrome Extension", "OCR", "Hybrid AI", "Local LLM"],
      href: "https://chromewebstore.google.com/detail/smart-ocrtranslator/dpnijadghhbjjenpjnejhaalijeplokl",
    },
    {
      name: "Xe tự hành nhận diện biển báo giao thông",
      summary:
        "Lắp ráp nền tảng robot đa hướng 4 bánh điều khiển bởi Raspberry Pi 4, tự thu thập và tổng hợp bộ dữ liệu huấn luyện mô hình nhận diện biển báo giao thông độ chính xác cao, tích hợp cảm biến LiDAR và ROS2 để điều hướng tự động.",
      tags: ["Raspberry Pi 4", "ROS2", "LiDAR", "Computer Vision"],
      href: "",
    },
  ],
  skills: [
    {
      group: "AI & Học máy",
      items: [
        "Computer Vision",
        "TensorFlow",
        "YOLO",
        "RAG",
        "Huấn luyện dữ liệu",
        "Phân tích đa phương thức",
        "OCR",
      ],
    },
    {
      group: "Phần mềm & Phần cứng",
      items: [
        "Lập trình Full-Stack (Frontend / Backend)",
        "Triển khai ứng dụng",
        "ROS2",
        "Phát triển Desktop App",
        "Hệ thống IoT & Thiết kế PCB",
        "Thu thập dữ liệu (Crawl data)",
        "Raspberry Pi · Jetson · STM32 · Arduino · ESP32",
      ],
    },
    {
      group: "Kỹ năng mềm & Ngoại ngữ",
      items: [
        "Lập kế hoạch chiến lược",
        "Quản lý dự án",
        "Giải quyết vấn đề phân tích",
        "Tiếng Việt (Bản ngữ)",
        "Tiếng Anh (Cơ bản)",
      ],
    },
  ],
  education: [
    {
      school: "Trường Đại học Công nghiệp TP.HCM (IUH)",
      credential:
        "Bằng Kỹ sư chuyên ngành Internet vạn vật (IoT) và Trí tuệ nhân tạo ứng dụng — Đồ án tốt nghiệp: Xây dựng mô hình phân loại hành vi của nhân viên dựa trên lời nói và các tín hiệu phi ngôn ngữ",
      period: "2021 — 2026",
    },
  ],
};

const fr: CvContent = {
  metaTitle: "DINH QUOC LAP — Ingénieur IA-IoT | Portfolio et CV",
  metaDescription:
    "Portfolio et curriculum vitae de DINH QUOC LAP, Ingénieur IA-IoT spécialisé dans les applications Full-Stack IA et la vision par ordinateur.",
  nav: {
    home: "Accueil",
    cv: "CV",
    contact: "Contact",
    menu: "Menu",
    language: "Langue",
    skip: "Aller au contenu",
  },
  hero: {
    kicker: "Portfolio et curriculum vitae",
    name: "DINH QUOC LAP",
    role: "Ingénieur IA-IoT",
    summary:
      "Ingénieur IoT et IA motivé avec une solide expérience dans l'application des connaissances académiques à des projets concrets. Compétences éprouvées en développement d'applications Full-Stack intégrant l'IA, en vision par ordinateur et en modèles multimodaux.",
    status: "Ouvert aux opportunités IA & Full-Stack",
    ctaCv: "Lire le CV",
    ctaContact: "Contact",
  },
  cv: {
    label: "Curriculum vitae",
    print: "Imprimer / Enregistrer en PDF",
    experience: "Expérience professionnelle",
    projects: "Projets",
    skills: "Compétences",
    education: "Formation",
  },
  contact: {
    title: "Contact",
    lead: "Hô Chi Minh-Ville, Vietnam · +84 387 242 470",
    copyEmail: "Copier l’e-mail",
    copied: "Copié",
    close: "Fermer",
    empty: "Aucun canal public pour le moment. Écrivez directement par le chat.",
    newTab: "S’ouvre dans un nouvel onglet",
  },
  theme: {
    toLight: "Passer en mode clair",
    toDark: "Passer en mode sombre",
  },
  chat: {
    title: "Discussion professionnelle",
    open: "Ouvrir la discussion",
    close: "Fermer la discussion",
    name: "Nom",
    contact: "E-mail ou contact",
    message: "Message",
    send: "Envoyer",
    sending: "Envoi",
    sent: "Message reçu. Je répondrai dès que possible.",
    unavailable: "Message vérifié. L’envoi est temporairement indisponible.",
    cooldown: "Veuillez patienter {seconds} s avant un autre message.",
    required: "Ce champ est obligatoire.",
    invalid: "Saisissez un contact valide.",
    failed: "Envoi impossible. Réessayez.",
    summary: "Vérifier le formulaire",
  },
  experience: [
    {
      role: "Ingénieur IA Full-Stack",
      org: "MILO TECHNOLOGY CO., LTD.",
      period: "Mars 2026 — Présent",
      location: "Hô Chi Minh-Ville, Vietnam",
      points: [
        "Développement d'applications Full-Stack complètes (interfaces frontend et architectures backend) intégrant l'Intelligence Artificielle.",
        "Implémentation de modèles de vision par ordinateur et utilisation de TensorFlow pour déployer des fonctionnalités intelligentes.",
        "Entraînement et optimisation des données système pour améliorer la précision, la performance et la fiabilité des modèles.",
      ],
    },
  ],
  projects: [
    {
      name: "Modèle de classification du comportement des employés (Analyse multimodale)",
      summary:
        "Affinage de YOLOv8 pour la détection humaine en temps réel et amélioration de YuNet/sFace pour la reconnaissance faciale et gestuelle, synchronisées avec la parole via fusion tardive dans une application Windows.",
      tags: ["YOLOv8", "YuNet / sFace", "IA Multimodale", "Late Fusion", "Windows App"],
      href: "https://github.com/lapdinh0503/multimodal-behavior-classifier",
    },
    {
      name: "Smart OCR Translator (Extension Chrome)",
      summary:
        "Extension de traduction multilingue avec OCR avancé (traduction par surlignage et capture d'écran) reposant sur un moteur hybride combinant API externes et modèles locaux affinés.",
      tags: ["Extension Chrome", "OCR", "IA Hybride", "Modèles Locaux"],
      href: "https://chromewebstore.google.com/detail/smart-ocrtranslator/dpnijadghhbjjenpjnejhaalijeplokl",
    },
    {
      name: "Véhicule autonome de reconnaissance des panneaux de signalisation",
      summary:
        "Assemblage d'un robot omnidirectionnel à quatre roues propulsé par Raspberry Pi 4, entraînement d'un modèle de reconnaissance des panneaux et intégration LiDAR avec ROS2.",
      tags: ["Raspberry Pi 4", "ROS2", "LiDAR", "Vision par ordinateur"],
      href: "",
    },
  ],
  skills: [
    {
      group: "IA & Machine Learning",
      items: [
        "Vision par ordinateur",
        "TensorFlow",
        "YOLO",
        "RAG",
        "Entraînement de données",
        "Analyse multimodale",
        "OCR",
      ],
    },
    {
      group: "Logiciel & Matériel",
      items: [
        "Développement Full-Stack (Frontend / Backend)",
        "Déploiement d'applications",
        "ROS2",
        "Applications Desktop",
        "Systèmes IoT & Conception PCB",
        "Collecte de données (Web Scraping)",
        "Raspberry Pi · Jetson · STM32 · Arduino · ESP32",
      ],
    },
    {
      group: "Compétences transversales & Langues",
      items: [
        "Planification stratégique",
        "Gestion de projet",
        "Résolution analytique de problèmes",
        "Vietnamien (Langue maternelle)",
        "Anglais (Notions)",
      ],
    },
  ],
  education: [
    {
      school: "Université d'Industrie de Hô Chi Minh-Ville (IUH)",
      credential:
        "Diplôme d'Ingénieur en Internet des Objets (IoT) et Intelligence Artificielle Appliquée — Mémoire : Modèle de classification du comportement des employés basé sur la parole et les signaux non verbaux",
      period: "2021 — 2026",
    },
  ],
};

const ja: CvContent = {
  metaTitle: "DINH QUOC LAP — AI-IoTエンジニア | ポートフォリオと履歴書",
  metaDescription:
    "AI-IoTエンジニア DINH QUOC LAP のポートフォリオと履歴書。フルスタックAI開発、コンピュータビジョン、組込みシステムの経歴と実績。",
  nav: {
    home: "ホーム",
    cv: "履歴書",
    contact: "連絡",
    menu: "メニュー",
    language: "言語",
    skip: "本文へ移動",
  },
  hero: {
    kicker: "ポートフォリオと履歴書",
    name: "DINH QUOC LAP",
    role: "AI-IoTエンジニア",
    summary:
      "学術知識を実世界のアプリケーションへ応用する実績を持つIoT・AIエンジニア。AI機能を統合したフルスタック開発、コンピュータビジョンシステムの構築、マルチモーダル機械学習モデルの実装を専門としています。",
    status: "AI・フルスタック開発の協業募集中",
    ctaCv: "履歴書を読む",
    ctaContact: "連絡する",
  },
  cv: {
    label: "履歴書",
    print: "印刷 / PDF保存",
    experience: "職務経歴",
    projects: "プロジェクト",
    skills: "スキル",
    education: "学歴",
  },
  contact: {
    title: "連絡",
    lead: "ベトナム・ホーチミン市 · +84 387 242 470",
    copyEmail: "メールをコピー",
    copied: "コピーしました",
    close: "閉じる",
    empty: "公開チャネルはまだありません。チャットから直接送れます。",
    newTab: "新しいタブで開く",
  },
  theme: {
    toLight: "ライトモードに切り替え",
    toDark: "ダークモードに切り替え",
  },
  chat: {
    title: "仕事のチャット",
    open: "仕事のチャットを開く",
    close: "チャットを閉じる",
    name: "名前",
    contact: "メールまたは連絡先",
    message: "メッセージ",
    send: "送信",
    sending: "送信中",
    sent: "メッセージを受け取りました。折り返しご連絡します。",
    unavailable: "内容は確認しました。配信は一時的に利用できません。",
    cooldown: "次の送信まで {seconds} 秒お待ちください。",
    required: "この項目は必須です。",
    invalid: "有効な連絡先を入力してください。",
    failed: "送信できませんでした。もう一度お試しください。",
    summary: "入力を確認",
  },
  experience: [
    {
      role: "フルスタックAIエンジニア",
      org: "MILO TECHNOLOGY CO., LTD.",
      period: "2026年3月 — 現在",
      location: "ベトナム・ホーチミン市",
      points: [
        "AI機能を統合したフロントエンドおよびバックエンドのフルスタックアプリケーション開発。",
        "コンピュータビジョンモデルとTensorFlowを用いたインテリジェント機能の実装・デプロイ。",
        "システムデータの学習と最適化による機械学習モデルの精度・信頼性の継続的向上。",
      ],
    },
  ],
  projects: [
    {
      name: "従業員行動分類モデル（マルチモーダル分析）",
      summary:
        "リアルタイム人物検出のためYOLOv8をファインチューニングし、YuNet/sFaceによる顔認識とジェスチャー認識を音声データと後期融合（Late Fusion）で統合したWindowsデスクトップアプリ。",
      tags: ["YOLOv8", "YuNet / sFace", "マルチモーダルAI", "Windows App"],
      href: "https://github.com/lapdinh0503/multimodal-behavior-classifier",
    },
    {
      name: "Smart OCR Translator（Chrome拡張機能）",
      summary:
        "テキスト選択翻訳と画面キャプチャOCR翻訳を備えた多言語翻訳拡張機能。外部APIとローカルモデルを組み合わせたハイブリッド翻訳エンジンで低遅延を実現。",
      tags: ["Chrome拡張機能", "OCR", "ハイブリッドAI"],
      href: "https://chromewebstore.google.com/detail/smart-ocrtranslator/dpnijadghhbjjenpjnejhaalijeplokl",
    },
    {
      name: "自律型交通標識認識ロボット車両",
      summary:
        "Raspberry Pi 4搭載の4輪オムニホイールロボットを構築し、独自データセットで交通標識認識モデルを学習。LiDARとROS2を統合して自律走行を実現。",
      tags: ["Raspberry Pi 4", "ROS2", "LiDAR", "コンピュータビジョン"],
      href: "",
    },
  ],
  skills: [
    {
      group: "AI・機械学習",
      items: [
        "Computer Vision",
        "TensorFlow",
        "YOLO",
        "RAG",
        "データ学習・最適化",
        "マルチモーダル分析",
        "OCR",
      ],
    },
    {
      group: "ソフトウェア・ハードウェア",
      items: [
        "フルスタック開発 (Frontend / Backend)",
        "アプリケーションデプロイ",
        "ROS2",
        "デスクトップアプリ開発",
        "IoTシステム・PCB設計",
        "データ収集 (Webスクレイピング)",
        "Raspberry Pi · Jetson · STM32 · Arduino · ESP32",
      ],
    },
    {
      group: "ヒューマンスキル・言語",
      items: [
        "戦略立案",
        "プロジェクト管理",
        "分析的課題解決",
        "ベトナム語（母語）",
        "英語（基礎）",
      ],
    },
  ],
  education: [
    {
      school: "ホーチミン市工業大学 (IUH)",
      credential:
        "工学士（IoT・応用人工知能専攻）— 卒業論文：音声と非言語信号に基づく従業員行動分類モデルの構築",
      period: "2021 — 2026",
    },
  ],
};

const ko: CvContent = {
  metaTitle: "DINH QUOC LAP — AI-IoT 엔지니어 | 포트폴리오와 이력서",
  metaDescription:
    "AI-IoT 엔지니어 DINH QUOC LAP의 포트폴리오와 이력서. 풀스택 AI 애플리케이션, 컴퓨터 비전, 임베디드 시스템 경력 및 프로젝트.",
  nav: {
    home: "홈",
    cv: "이력서",
    contact: "연락",
    menu: "메뉴",
    language: "언어",
    skip: "본문으로 이동",
  },
  hero: {
    kicker: "포트폴리오와 이력서",
    name: "DINH QUOC LAP",
    role: "AI-IoT 엔지니어",
    summary:
      "학술 지식을 실제 애플리케이션에 적용하는 역량을 갖춘 IoT 및 AI 엔지니어입니다. AI 기능이 통합된 풀스택 애플리케이션 개발, 컴퓨터 비전 시스템 구축 및 멀티모달 머신러닝 모델 배포에 강점이 있습니다.",
    status: "AI 및 풀스택 협업 가능",
    ctaCv: "이력서 보기",
    ctaContact: "연락하기",
  },
  cv: {
    label: "이력서",
    print: "인쇄 / PDF 저장",
    experience: "경력",
    projects: "프로젝트",
    skills: "기술",
    education: "학력",
  },
  contact: {
    title: "연락",
    lead: "베트남 호치민시 · +84 387 242 470",
    copyEmail: "이메일 복사",
    copied: "복사됨",
    close: "닫기",
    empty: "공개 채널이 아직 없습니다. 채팅으로 직접 보내 주세요.",
    newTab: "새 탭에서 열림",
  },
  theme: {
    toLight: "라이트 모드로 전환",
    toDark: "다크 모드로 전환",
  },
  chat: {
    title: "업무 채팅",
    open: "업무 채팅 열기",
    close: "채팅 닫기",
    name: "이름",
    contact: "이메일 또는 연락처",
    message: "메시지",
    send: "메시지 보내기",
    sending: "보내는 중",
    sent: "메시지를 받았습니다. 가능한 때에 답하겠습니다.",
    unavailable: "내용을 확인했습니다. 전달이 잠시 불가능합니다.",
    cooldown: "다음 메시지까지 {seconds}초 기다려 주세요.",
    required: "필수 항목입니다.",
    invalid: "올바른 연락처를 입력하세요.",
    failed: "보내지 못했습니다. 다시 시도하세요.",
    summary: "입력을 확인하세요",
  },
  experience: [
    {
      role: "풀스택 AI 엔지니어",
      org: "MILO TECHNOLOGY CO., LTD.",
      period: "2026년 3월 — 현재",
      location: "베트남 호치민시",
      points: [
        "인공지능 기능이 통합된 프론트엔드 및 백엔드 풀스택 애플리케이션 개발.",
        "컴퓨터 비전 모델 및 TensorFlow 프레임워크를 활용한 지능형 기능 구현 및 배포.",
        "시스템 데이터 학습 및 최적화를 통해 머신러닝 모델의 정확도와 신뢰성 지속 향상.",
      ],
    },
  ],
  projects: [
    {
      name: "직원 행동 분류 모델 (멀티모달 분석)",
      summary:
        "실시간 사람 감지를 위해 YOLOv8을 파인튜닝하고 YuNet/sFace 얼굴 인식 및 제스처 감지를 음성 데이터와 후기 융합(Late Fusion)하여 Windows 데스크톱 앱으로 배포.",
      tags: ["YOLOv8", "YuNet / sFace", "멀티모달 AI", "Windows App"],
      href: "https://github.com/lapdinh0503/multimodal-behavior-classifier",
    },
    {
      name: "Smart OCR Translator (Chrome 확장 프로그램)",
      summary:
        "텍스트 드래그 번역 및 화면 캡처 OCR 번역을 지원하는 다국어 번역 확장 프로그램. 외부 API와 파인튜닝된 로컬 모델을 결합한 하이브리드 엔진으로 저지연 구현.",
      tags: ["Chrome 확장", "OCR", "하이브리드 AI"],
      href: "https://chromewebstore.google.com/detail/smart-ocrtranslator/dpnijadghhbjjenpjnejhaalijeplokl",
    },
    {
      name: "자율주행 교통 표지판 인식 로봇 차량",
      summary:
        "Raspberry Pi 4 기반 4륜 전방향 로봇 플랫폼을 조립하고 자체 데이터셋으로 교통 표지판 인식 모델을 학습, LiDAR 및 ROS2를 통합해 자율 주행 구현.",
      tags: ["Raspberry Pi 4", "ROS2", "LiDAR", "컴퓨터 비전"],
      href: "",
    },
  ],
  skills: [
    {
      group: "AI 및 머신러닝",
      items: [
        "Computer Vision",
        "TensorFlow",
        "YOLO",
        "RAG",
        "데이터 학습",
        "멀티모달 분석",
        "OCR",
      ],
    },
    {
      group: "소프트웨어 및 하드웨어",
      items: [
        "풀스택 개발 (Frontend / Backend)",
        "애플리케이션 배포",
        "ROS2",
        "데스크톱 앱 개발",
        "IoT 시스템 및 PCB 설계",
        "데이터 수집 (크롤링)",
        "Raspberry Pi · Jetson · STM32 · Arduino · ESP32",
      ],
    },
    {
      group: "소프트 스킬 및 언어",
      items: [
        "전략 기획",
        "프로젝트 관리",
        "분석적 문제 해결",
        "베트남어(원어민)",
        "영어(기초)",
      ],
    },
  ],
  education: [
    {
      school: "호치민시 산업대학교 (IUH)",
      credential:
        "사물인터넷(IoT) 및 응용 인공지능 공학사 — 졸업논문: 음성 및 비언어적 신호 기반 직원 행동 분류 모델 구축",
      period: "2021 — 2026",
    },
  ],
};

const zh: CvContent = {
  metaTitle: "丁国立 (DINH QUOC LAP) — AI-IoT 工程师 | 作品集与简历",
  metaDescription:
    "AI-IoT 工程师丁国立的个人作品集与简历。专注于全栈 AI 应用开发、计算机视觉系统与嵌入式物联网工程。",
  nav: {
    home: "首页",
    cv: "简历",
    contact: "联系",
    menu: "菜单",
    language: "语言",
    skip: "跳到正文",
  },
  hero: {
    kicker: "作品集与简历",
    name: "丁国立 (DINH QUOC LAP)",
    role: "AI-IoT 工程师",
    summary:
      "充满热忱的物联网与人工智能工程师，擅长将学术理论转化为实际工程应用。具备开发集成 AI 功能的全栈应用、构建计算机视觉系统以及部署多模态机器学习模型的实战经验。",
    status: "开放 AI 与全栈项目合作",
    ctaCv: "阅读简历",
    ctaContact: "联系",
  },
  cv: {
    label: "简历",
    print: "打印 / 保存 PDF",
    experience: "工作经历",
    projects: "项目经历",
    skills: "专业技能",
    education: "教育背景",
  },
  contact: {
    title: "联系",
    lead: "越南胡志明市 · +84 387 242 470",
    copyEmail: "复制邮箱",
    copied: "已复制",
    close: "关闭",
    empty: "尚未列出公开渠道。请使用聊天直接留言。",
    newTab: "在新标签页打开",
  },
  theme: {
    toLight: "切换到浅色模式",
    toDark: "切换到深色模式",
  },
  chat: {
    title: "工作聊天",
    open: "打开工作聊天",
    close: "关闭聊天",
    name: "姓名",
    contact: "邮箱或联系方式",
    message: "留言",
    send: "发送",
    sending: "发送中",
    sent: "已收到留言。我会在方便时回复。",
    unavailable: "内容已校验。暂时无法送达。",
    cooldown: "请等待 {seconds} 秒后再发送。",
    required: "此项为必填。",
    invalid: "请输入有效的联系方式。",
    failed: "发送失败。请重试。",
    summary: "请检查表单",
  },
  experience: [
    {
      role: "全栈 AI 工程师",
      org: "MILO TECHNOLOGY CO., LTD.",
      period: "2026年3月 — 至今",
      location: "越南胡志明市",
      points: [
        "负责全栈应用开发，构建集成人工智能能力的前端界面与后端架构。",
        "部署计算机视觉模型并利用 TensorFlow 框架在应用中实现智能化功能。",
        "训练并优化系统数据，持续提升机器学习模型的准确率、性能与可靠性。",
      ],
    },
  ],
  projects: [
    {
      name: "员工行为分类模型（多模态分析）",
      summary:
        "微调 YOLOv8 实现实时人体检测，优化 YuNet 与 sFace 提升员工人脸识别精度，结合肢体手势识别与语音数据（晚期融合技术），并部署为高性能 Windows 桌面应用程序。",
      tags: ["YOLOv8", "YuNet / sFace", "多模态 AI", "Late Fusion", "Windows 应用"],
      href: "https://github.com/lapdinh0503/multimodal-behavior-classifier",
    },
    {
      name: "Smart OCR Translator（Chrome 浏览器扩展）",
      summary:
        "集成高级光学字符识别（OCR）的多语言翻译扩展，支持划词翻译与屏幕截图文字识别翻译。采用外部 API 与本地微调模型结合的混合翻译架构，确保低延迟与高精度。",
      tags: ["Chrome 扩展", "OCR", "混合 AI 架构", "本地模型"],
      href: "https://chromewebstore.google.com/detail/smart-ocrtranslator/dpnijadghhbjjenpjnejhaalijeplokl",
    },
    {
      name: "自动驾驶交通标志识别机器人小车",
      summary:
        "基于树莓派 4 组装四轮全向移动机器人平台，构建专属数据集训练高精度交通标志识别模型，并集成 LiDAR 激光雷达与 ROS2 实现自主导航。",
      tags: ["Raspberry Pi 4", "ROS2", "LiDAR", "计算机视觉"],
      href: "",
    },
  ],
  skills: [
    {
      group: "AI 与机器学习",
      items: [
        "计算机视觉",
        "TensorFlow",
        "YOLO",
        "RAG",
        "数据训练",
        "多模态分析",
        "OCR",
      ],
    },
    {
      group: "软件与硬件工程",
      items: [
        "全栈开发 (前端 / 后端)",
        "应用部署",
        "ROS2",
        "桌面应用开发",
        "IoT 系统与 PCB 设计",
        "数据采集 (爬虫)",
        "Raspberry Pi · Jetson · STM32 · Arduino · ESP32",
      ],
    },
    {
      group: "软实力与语言",
      items: [
        "战略规划",
        "项目管理",
        "分析与问题解决",
        "越南语（母语）",
        "英语（基础）",
      ],
    },
  ],
  education: [
    {
      school: "胡志明市工业大学 (IUH)",
      credential:
        "物联网 (IoT) 与应用人工智能工学学位 — 毕业论文：基于语音与非语言信号的员工行为分类模型构建",
      period: "2021 — 2026",
    },
  ],
};

export const siteConfig = {
  siteUrl: "https://lapajwork.cv",
  monogram: "LP",
  socials: {
    facebook: "https://www.facebook.com/bikinglndoke2705",
    instagram: "https://www.instagram.com/_lapqd05/",
    tiktok: "https://www.tiktok.com/@quoclapdinhne?lang=vi-VN",
    gmail: "lapquocdinh05@gmail.com",
    linkedin: "https://www.linkedin.com/in/lapdinh05/",
    github: "https://github.com/lapdinh0503",
  },
  cvData: {
    en,
    vi,
    fr,
    ja,
    ko,
    zh,
  },
} satisfies {
  siteUrl: string;
  monogram: string;
  socials: Record<SocialKey, string>;
  cvData: Record<Locale, CvContent>;
};