export type Project = {
  id: string;
  name: string;
  desk: string;
  headline: string;
  description: string;
  stack: string;
  date?: string;
  image?: { src: string; alt: string; caption: string };
  repository?: string;
  action?: { label: string; url: string };
  paperclip?: boolean;
};

export type ProjectDesk = {
  id: string;
  label: string;
  title: string;
  lead?: Project;
  secondaryLead?: Project;
  others: readonly Project[];
};

type Edition = {
  name: string;
  shortName: string;
  age?: number;
  paper: string;
  location: string;
  timeZone: string;
  established: number;
  volume: string;
  issue: string;
  email: string;
  phone?: string;
  portrait: { src: string; alt: string };
  frontPageDeck: string;
  introduction: string;
  pullQuote: string;
  availability: string;
  story: { headline: string; subheadline: string; quoteCredit: string };
  seo: {
    description: string;
    socialImage: { src: string; alt: string; width: number; height: number };
  };
  profile: readonly string[];
  links: readonly { label: string; url: string }[];
  projectDesks: readonly [ProjectDesk, ...ProjectDesk[]];
  experience: readonly {
    date: string;
    role: string;
    organization: string;
    detail: string;
  }[];
  education: readonly { year: string; detail: string }[];
  certificates: readonly { name: string; issuer: string }[];
};

export const edition: Edition = {
  name: "Pratham Desai",
  shortName: "Pratham",
  age: new Date().getFullYear() - 2004,
  paper: "Pratham Desai",
  location: "Vadodara, Gujarat, India",
  timeZone: "Asia/Kolkata",
  established: 2004,
  volume: "I",
  issue: "001",
  email: "prathamdesai0904@gmail.com",
  phone: "+91 63541 03021",
  portrait: {
    src: "/images/hero.png",
    alt: "Editorial portrait of Pratham Desai",
  },
  frontPageDeck:
    "Local Dev Under Investigation for Building AI, Security & Full-Stack Systems — Sleepless Nights Reported.",
  introduction:
    "In Vadodara, Pratham Desai approaches software the way an investigator approaches a locked room: he wants to know how every mechanism turns beneath the surface.",
  pullQuote:
    "My curiosity drives continuous learning, while sharing what I learn strengthens my communication and problem-solving skills.",
  availability: "Open to tech roles",
  story: {
    headline: "The engineer behind the systems",
    subheadline: "One developer. Driven by curiosity beneath the surface.",
    quoteCredit: "Pratham Desai, from his portfolio",
  },
  profile: [
    "Pratham has been drawn to computers for almost as long as he can remember. Before he was two years old, his father sat him in front of the family’s old desktop—a moment still preserved on video of a toddler steering through Road Rash—sparking a fascination with how machines actually work beneath the screen that never wore off.",
    "That early instinct carried him into a B.Tech in Computer Science and Engineering at GSFC University in Vadodara (2022–2026). Across three semesters there, he stepped behind the lab bench as an Academic Associate—teaching C and Python fundamentals, mentoring undergraduate cohorts, and guiding students through practical assessments.",
    "Rather than confining himself to a single corner of computing, he moves comfortably across the stack. His terminals and editors span Python, JavaScript, TypeScript, React, Next.js, Node.js PostgreSQL, MySQL, and FastAPI alongside lower-level work in Rust and Docker containers, and the defensive mechanics of cybersecurity.",
    "As the technology landscape shifts toward intelligent systems, his attention has increasingly turned to artificial intelligence and machine learning—not as buzzwords, but as tools to reason through real problems. For him, the appeal lies in understanding how emerging ideas work at their core and adapting fast enough to build something meaningful with them.",
  ],
  links: [
    { label: "GitHub", url: "https://github.com/lord-weirdo/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/prathamdesai635410/" },
    { label: "Discord", url: "https://discord.com/users/1072456491094769744" },
    {
      label: "Instagram",
      url: "https://www.instagram.com/daudh_daayo?igsh=MWNlcnJzODR5cnd3NQ==",
    },
  ],
  projectDesks: [
    {
      id: "python-desk",
      label: "Python Desk · 4 Builds",
      title: "Python & Automation",
      lead: {
        id: "whatsapp-automation-bot",
        name: "WhatsApp Automation Bot",
        desk: "Python · PayGURU Technosoft",
        headline: "Automating business messaging at scale with Meta Graph API",
        description:
          "Built for PayGURU Technosoft to automate client outreach and campaign workflows—combining a Flask backend, SQLite persistence, multi-threaded dispatchers, and PyQt Signals for live desktop control.",
        stack: "Python · Flask · Meta Graph API · SQLite · Multi-threading · PyQt · JSON",
        date: "Dec 2025 – Jan 2026",
        image: {
          src: "/images/whatsappbot.png",
          alt: "WhatsApp Automation Bot interface preview",
          caption: "WhatsApp Automation Bot: Multi-threaded marketing & CRM automation.",
        },
      },
      others: [
        {
          id: "cipherlens",
          name: "CipherLens",
          desk: "TCS, Gandhinagar",
          headline: "Cryptographic Bill of Materials (CBOM) Analyser",
          description:
            "Designed at TCS, Gandhinagar to generate and audit Cryptographic Bills of Materials across CycloneDX/cdxgen pipelines with OpenLDAP, RBAC, WebSockets, and SSE.",
          stack: "Python · FastAPI · React.js · PostgreSQL · Podman · Kubernetes · CycloneDX",
          date: "Feb – June 2026",
        },
        {
          id: "session-access-control",
          name: "Session-Based Access Control",
          desk: "PayGURU Technosoft",
          headline: "Python security utility for ISAPI & session enforcement",
          description:
            "A multi-threaded Python security utility integrating ISAPI REST APIs, Selenium automation, AES encryption, and MySQL/MariaDB session tracking.",
          stack: "Python · Multi-threading · ISAPI REST APIs · MySQL/MariaDB · Selenium · AES",
          date: "Dec 2025 – Jan 2026",
        },
        {
          id: "pookietrak",
          name: "PookieTrak",
          desk: "PayGURU Technosoft",
          headline: "Real-time service & network device tracking system",
          description:
            "Cross-platform PyQt6 desktop application for monitoring software services and network-connected devices with ISAPI integration, AES-secured configs, and SMTP alerts.",
          stack: "Python · PyQt6 · Multi-threading · ISAPI · MySQL/MariaDB · Selenium · AES · SMTP",
          date: "June – July 2025",
        },
      ],
    },
    {
      id: "aiml-desk",
      label: "AI / ML Desk · 3 Builds",
      title: "AI, ML & Computer Vision",
      lead: {
        id: "netra-ai",
        name: "Netra-AI",
        desk: "AI / ML · Clinical Software",
        headline: "AI-powered retinal screening for cardiovascular risk prediction",
        description:
          "Clinical machine learning platform pairing EfficientNetV2-S with SHAP and Grad-CAM++ explainability to assess cardiovascular risk from retinal scans—backed by a FastAPI, SQLModel, and PostgreSQL pipeline with React 19 reporting.",
        stack: "Python · PyTorch · EfficientNetV2-S · CUDA · SHAP · Grad-CAM++ · FastAPI · React 19 · TypeScript · PostgreSQL · ReportLab",
        date: "Apr 2026",
        paperclip: true,
        image: {
          src: "/images/netra.png",
          alt: "Netra-AI retinal cardiovascular risk prediction interface",
          caption: "Netra-AI: Explainable clinical vision for retinal risk screening.",
        },
      },
      others: [
        {
          id: "cctv-face-recognition",
          name: "CCTV Face Recognition & Attendance",
          desk: "PayGURU Technosoft",
          headline: "Real-time RTSP/ISAPI face recognition & attendance pipeline",
          description:
            "GPU-accelerated attendance system processing live RTSP/ISAPI camera streams using MTCNN, InsightFace/DeepFace (ArcFace), and FAISS vector similarity search.",
          stack: "Python · OpenCV · PyTorch (CUDA) · InsightFace · DeepFace · FAISS · RTSP/ISAPI",
          date: "Dec 2025 – Jan 2026",
        },
        {
          id: "mayabhedi",
          name: "Mayabhedi",
          desk: "Desktop Security & Vision",
          headline: "Multi-domain cybersecurity & computer vision desktop suite",
          description:
            "PySide6 desktop application combining YOLOv8, OpenCV, and scikit-learn analysis with Scapy, Nmap, Shodan API reconnaissance, AES-256-GCM encryption, and Argon2id hashing.",
          stack: "Python · PySide6 · YOLOv8 · OpenCV · scikit-learn · Scapy · Nmap · AES-256-GCM",
          date: "Nov 2025",
        },
      ],
    },
    {
      id: "fullstack-desk",
      label: "Full-Stack Desk · 6 Builds",
      title: "Full-Stack Engineering",
      lead: {
        id: "homevault",
        name: "HomeVault",
        desk: "Desktop & Full-Stack · Systems",
        headline: "Wireless cross-device file sharing without the cloud",
        description:
          "Local-first desktop and web-link application powered by a Rust (Axum, Tokio) and Tauri v2 core with mDNS-SD discovery, Server-Sent Events, Wake-on-LAN, SQLite, and a React + TypeScript UI.",
        stack: "Rust (Axum, Tokio) · Tauri v2 · React.js · TypeScript · SQLite · Zustand · TanStack Query · mDNS-SD · SSE",
        date: "June 2026",
        image: {
          src: "/images/homevault.png",
          alt: "HomeVault cross-device wireless file sharing interface",
          caption: "HomeVault: Local-first wireless file sharing & device link.",
        },
      },
      secondaryLead: {
        id: "judge-me-if-you-can",
        name: "Judge Me If You Can",
        desk: "Real-Time · Multiplayer",
        headline: "Real-time multiplayer web game over WebSockets",
        description:
          "Live multiplayer browser game combining a Node.js WebSocket server with a React, Zustand, Phaser 3, and Framer Motion frontend.",
        stack: "TypeScript · WebSockets (ws) · React.js · Node.js · Express.js · Zustand · Phaser 3 · Framer Motion",
        date: "27 July 2026",
        image: {
          src: "/images/jmiyc.png",
          alt: "Judge Me If You Can multiplayer game screen",
          caption: "Judge Me If You Can: Live WebSocket multiplayer arena.",
        },
      },
      others: [
        {
          id: "gatekeep",
          name: "GateKeep",
          desk: "Full-Stack · Security",
          headline: "Breach-aware authentication & session service",
          description:
            "Full-stack authentication service with JWT sessions, bcrypt hashing, zxcvbn password strength scoring, rate limiting, and Have I Been Pwned breach checks.",
          stack: "React 19 · Node.js · Express.js · PostgreSQL · JWT · bcrypt · zxcvbn",
          date: "05 August 2026",
        },
        {
          id: "shawwttie",
          name: "Shawwttie",
          desk: "Full-Stack · Analytics",
          headline: "URL shortener & real-time click analytics",
          description:
            "Full-stack link shortener and analytics dashboard powered by Nano ID slug generation, Express REST APIs, and serverless PostgreSQL on Neon.",
          stack: "React 19 · JavaScript (ES6+) · Node.js · Express.js · PostgreSQL (Neon) · Nano ID · Vite",
          date: "05 August 2026",
        },
        {
          id: "cinematic-parallax-spa",
          name: "Cinematic Parallax SPA",
          desk: "Frontend · Interactive",
          headline: "Motion-driven single-page web application",
          description:
            "Single-page React application featuring layered parallax scroll choreography, Sass architecture, Framer Motion transitions, Web3Forms, and HTML5 Audio.",
          stack: "React.js · JavaScript (ES6+) · Vite · Sass (SCSS) · Framer Motion · Web3Forms API",
          date: "26 June 2026",
        },
        {
          id: "pookiepass",
          name: "PookiePass",
          desk: "PayGURU Technosoft · SaaS",
          headline: "Full-stack visitor management system",
          description:
            "Production SaaS visitor check-in and pass management platform built with React.js, Node.js, Express.js, and MariaDB.",
          stack: "React.js · Node.js · Express.js · MariaDB",
          date: "Dec 2025 – Jan 2026",
        },
      ],
    },
    {
      id: "others-desk",
      label: "Special Editions · 2 Builds",
      title: "Android & Blockchain",
      others: [
        {
          id: "scansage",
          name: "ScanSage",
          desk: "Android · Computer Vision",
          headline: "All-in-one document scanning & utility Android app",
          description:
            "Native Java Android application combining CameraX, OpenCV, and ML Kit text/document detection with iText7 PDF generation and Apache POI document export.",
          stack: "Java · Android SDK · CameraX · OpenCV · ML Kit · iText7 · Apache POI",
          date: "Oct 2025",
          image: {
            src: "/images/scansage.png",
            alt: "ScanSage Android document utility app preview",
            caption: "ScanSage: On-device document scanning & PDF/Office export.",
          },
        },
        {
          id: "blockbeats",
          name: "BlockBeats",
          desk: "Web3 · Solana",
          headline: "Decentralized music player on Solana & Arweave",
          description:
            "Web3 music streaming platform powered by Rust and Anchor smart contracts on Solana, Phantom Wallet auth, Arweave permanent storage, and a Next.js frontend.",
          stack: "Rust · Anchor · Solana · Next.js · React.js · Tailwind CSS · Phantom Wallet · Arweave",
          date: "May 2025",
          image: {
            src: "/images/blockbeats.png",
            alt: "BlockBeats decentralized Solana music player preview",
            caption: "BlockBeats: Solana & Arweave decentralized music player.",
          },
        },
      ],
    },
  ],
  experience: [
    {
      date: "Feb. 2026 — June 2026",
      role: "Cybersecurity Intern",
      organization: "TCS · Gandhinagar",
      detail:
        "Designed CipherLens, a web-based platform for generating and analyzing Cryptographic Bills of Materials (CBOM) with a concurrent Python/FastAPI backend and interactive frontend.",
    },
    {
      date: "Dec. 2025 — Jan. 2026",
      role: "Python Developer Intern",
      organization: "PayGURU Technosoft · Vadodara",
      detail:
        "Designed and developed production software including a Visitor Management System, WhatsApp Business CRM, and a CCTV-based Face Recognition System.",
    },
    {
      date: "June 2025 — July 2025",
      role: "Python Developer Intern",
      organization: "PayGURU Technosoft · Vadodara",
      detail:
        "Built and deployed PookieTrak, a cross-platform desktop application in PyQt6 for real-time monitoring of software services and network-connected devices.",
    },
    {
      date: "Dec. 2024 — Jan. 2025",
      role: "MERN Stack Developer Intern",
      organization: "Sannibh Technologies · Vadodara",
      detail:
        "Developed Brass ERP, a full-stack ERP application for brass part manufacturing with secure authentication, client management, and dynamic dashboards.",
    },
    {
      date: "Aug. 2024 — Oct. 2025",
      role: "Academic Associate (C & Python)",
      organization: "GSFC University · Vadodara",
      detail:
        "Conducted C and Python lab lectures across three semesters for BTech and BSc Data Science cohorts, mentoring students and preparing practical assessments.",
    },
  ],
  education: [
    { year: "2026", detail: "B.Tech CSE · GSFC University" },
    { year: "2022", detail: "Class 12th (CBSE) · Kendriya Vidyalaya No.2 E.M.E Baroda" },
    { year: "2020", detail: "Class 10th (CBSE) · Kendriya Vidyalaya No.2 E.M.E Baroda" },
  ],
  certificates: [
    {
      name: "Junior Cybersecurity Analyst Career Path",
      issuer: "Cisco Networking Academy · Cybersecurity Career Path",
    },
    {
      name: "Cyber Threat Management",
      issuer: "Cisco Networking Academy · Cybersecurity",
    },
    {
      name: "Endpoint Security",
      issuer: "Cisco Networking Academy · Cybersecurity",
    },
    {
      name: "Network Defense",
      issuer: "Cisco Networking Academy · Cybersecurity",
    },
    {
      name: "Networking Devices and Initial Configuration",
      issuer: "Cisco Networking Academy · Cybersecurity",
    },
    {
      name: "Networking Basics",
      issuer: "Cisco Networking Academy · Cybersecurity",
    },
    {
      name: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy · Cybersecurity",
    },
    {
      name: "Computer Graphics",
      issuer: "NPTEL · IIT Guwahati · 8-Week Course",
    },
  ],
  seo: {
    description:
      "An independent digital newspaper featuring Pratham Desai’s work in cybersecurity, AI/ML, full-stack engineering, and systems software.",
    socialImage: {
      src: "/images/hero.png",
      alt: "Pratham Desai — The Daily Bugle Portfolio Edition",
      width: 1670,
      height: 940,
    },
  },
};

