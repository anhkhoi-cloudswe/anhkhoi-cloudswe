export type Lang = "en" | "vi";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: Record<Lang, string>;
  category: "fullstack" | "ai" | "game";
  role: Record<Lang, string>;
  stack: string[];
  highlights: Record<Lang, string[]>;
  liveUrl?: string;
  githubUrl: string;
  /** Panel colour from the project's artwork; `tint` is its pale version for the page behind. */
  panel: { bg: string; ink: "light" | "dark"; tint: string };
  /** Index into `images` used on the card. */
  cover?: number;
  /** Which edge to keep when the card crops a very wide screenshot. */
  coverEdge?: "left" | "right";
  images?: string[];
}

export const PROFILE = {
  name: "Nguyen Hoang Anh Khoi",
  handle: "anhkhoi-cloudswe",
  avatar: "/images/portrait-cutout.webp",
  email: "ahkhoinguyen169@gmail.com",
  location: "Ho Chi Minh City, Vietnam",
  university: "FPT University",
  quote: {
    en: "Fall down seven times, stand up eight. Continuous learning is my only path forward.",
    vi: "Ngã bảy lần, đứng dậy tám lần. Không ngừng học hỏi là con đường duy nhất phía trước.",
  },
  roles: {
    en: [
      "Backend Software Engineer",
      "AWS Intern Alumnus",
      "Automation & Scraping Specialist",
    ],
    vi: [
      "Kỹ sư Phần mềm Backend",
      "Cựu Thực tập sinh AWS",
      "Chuyên gia Tự động hóa & Scraping",
    ],
  },
  about: {
    en: "Final-year Software Engineering student at FPT University. I build cloud-native backends, full-stack platforms, AI tools and 3D games.",
    vi: "Sinh viên năm cuối Kỹ thuật Phần mềm tại Đại học FPT. Mình xây dựng backend cloud-native, nền tảng full-stack, công cụ AI và game 3D.",
  },
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/anhkhoi-cloudswe",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/anh-kh%C3%B4i/",
    },
    {
      name: "Upwork",
      url: "https://www.upwork.com/freelancers/~0143d78777bef8188f",
    },
    {
      name: "FCJ Portfolio",
      url: "https://anhkhoi-cloudswe.github.io/ANHKHOI-WORKSHOP-FCJ/",
    },
  ],
  /** Top to bottom: what people see, down to what it runs on. */
  layers: [
    {
      id: "interface",
      title: { en: "Interactive 3D & UI/UX", vi: "3D Tương tác & UI/UX" },
      desc: {
        en: "Three.js, WebGL, Framer Motion & high-craft responsive interfaces.",
        vi: "Three.js, WebGL, Framer Motion & giao diện web mượt mà, tinh tế.",
      },
      tech: ["React", "Next.js", "Tailwind CSS", "Three.js", "Unity / C#"],
    },
    {
      id: "services",
      title: { en: "Full-Stack Engineering", vi: "Kỹ thuật Full-Stack" },
      desc: {
        en: "Next.js, TypeScript, React, Node.js, Python & clean REST/GraphQL APIs.",
        vi: "Next.js, TypeScript, React, Node.js, Python & thiết kế API tối ưu.",
      },
      tech: ["Go", "TypeScript", "Prisma", "PostgreSQL"],
    },
    {
      id: "ai",
      title: { en: "AI & Automation", vi: "AI & Tự động hóa" },
      desc: {
        en: "LLM workflows, n8n/agent orchestration & intelligent developer tools.",
        vi: "Quy trình LLM, tích hợp AI agent & công cụ tự động hóa thông minh.",
      },
      tech: ["Python", "FastAPI"],
    },
    {
      id: "cloud",
      title: { en: "Cloud-Native & DevOps", vi: "Cloud-Native & DevOps" },
      desc: {
        en: "AWS, Docker, Kubernetes, CI/CD pipelines & resilient microservices.",
        vi: "AWS, Docker, Kubernetes, CI/CD pipelines & kiến trúc microservices.",
      },
      tech: ["AWS", "Docker"],
    },
  ],
  experience: [
    {
      company: "Amazon Web Services (AWS)",
      role: {
        en: "Cloud Engineer Intern",
        vi: "Thực tập sinh Kỹ sư Đám mây (Cloud Engineer)",
      },
      period: "Jan 2026 – Apr 2026",
      start: "2026-01",
      end: "2026-04",
      highlights: {
        en: [
          "Deployed and monitored serverless cloud infrastructures across production environments.",
          "Scaled resources dynamically using AWS Lambda, S3, CloudWatch, and custom routing via Route 53.",
          "Collaborated with security and core infrastructure teams.",
        ],
        vi: [
          "Triển khai và giám sát hạ tầng đám mây serverless trên môi trường production.",
          "Tối ưu mở rộng tài nguyên với AWS Lambda, S3, CloudWatch và định tuyến Route 53.",
          "Phối hợp chặt chẽ với các nhóm bảo mật và hạ tầng lõi.",
        ],
      },
    },
    {
      company: "FPT University",
      role: {
        en: "B.Sc. in Software Engineering (Merit-Based Scholarship)",
        vi: "Cử nhân Kỹ thuật Phần mềm (Học bổng Khuyến khích)",
      },
      period: "Sep 2023 – Apr 2027",
      start: "2023-09",
      end: "2027-04",
      highlights: {
        en: [
          "Focus on Data Structures & Algorithms, Operating Systems, Database Systems, and OOP.",
          "Certifications: Cambridge English (PET, KET), MOS Word & Excel.",
        ],
        vi: [
          "Trọng tâm Cấu trúc dữ liệu & Giải thuật, Hệ điều hành, Hệ quản trị CSDL và OOP.",
          "Chứng chỉ: Cambridge English (PET, KET), MOS Word & Excel.",
        ],
      },
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "fpt-event",
    title: "FPT Event Management System",
    subtitle: {
      en: "Serverless Microservices Event Platform",
      vi: "Nền tảng Quản lý Sự kiện Microservices Serverless",
    },
    category: "fullstack",
    role: {
      en: "Backend Lead & Full-Stack Developer",
      vi: "Trưởng nhóm Backend & Lập trình viên Full-Stack",
    },
    stack: ["Go", "Gin", "GORM", "React 18", "TypeScript", "AWS ECS", "MySQL"],
    highlights: {
      en: [
        "Refactored core system into Serverless Microservices on AWS ECS to reduce operational costs.",
        "Built end-to-end user flows from scalable Go Clean Architecture backend to dynamic React frontend.",
        "Integrated JWT authentication, RBAC, and Google reCAPTCHA validation.",
      ],
      vi: [
        "Tái cấu trúc hệ thống lõi sang kiến trúc Serverless Microservices trên AWS ECS giúp tối ưu chi phí vận hành.",
        "Xây dựng luồng người dùng hoàn chỉnh từ Go Backend (Clean Architecture) đến React Frontend.",
        "Tích hợp bảo mật JWT, phân quyền RBAC và xác thực Google reCAPTCHA.",
      ],
    },
    liveUrl: "https://fpt-event.vercel.app",
    githubUrl: "https://github.com/anhkhoi-cloudswe/fpt-event-management-system",
    panel: { bg: "#0b1a7a", ink: "light", tint: "#c3d1ff" },
    cover: 2,
    images: [
      "/images/projects/fems-1.png",
      "/images/projects/fems-2.png",
      "/images/projects/fems-3.png",
    ],
  },
  {
    id: "mat-danh-bo-bia",
    title: "Mật Danh Bò Bía",
    subtitle: {
      en: "3D Narrative Stealth & Action Game",
      vi: "Game Hành động & Cốt truyện 3D",
    },
    category: "game",
    role: {
      en: "Project Manager & Main Lead",
      vi: "Quản lý Dự án & Trưởng nhóm Phát triển",
    },
    stack: ["Unity 6", "C#", "Timeline", "Cinemachine", "WinRAR SFX"],
    highlights: {
      en: [
        "Coordinated project milestones and authored the narrative script/screenplay.",
        "Developed core UI systems including interactive Main Menu and persistent state.",
        "Authored dynamic camera sequences and cutscenes with Unity Timeline & Cinemachine.",
      ],
      vi: [
        "Điều phối tiến độ dự án và xây dựng kịch bản cốt truyện cho toàn bộ trò chơi.",
        "Phát triển hệ thống UI cốt lõi, Main Menu tương tác và lưu trữ trạng thái.",
        "Thiết kế góc quay điện ảnh và cutscene mượt mà bằng Unity Timeline & Cinemachine.",
      ],
    },
    liveUrl: "https://anhkhoi-cloudswe.itch.io/bo-bia-agent",
    githubUrl: "https://github.com/anhkhoi-cloudswe/Mat_Danh_Bo_Bia",
    panel: { bg: "#b3140c", ink: "light", tint: "#ffcdc6" },
    cover: 0,
    images: [
      "/images/projects/bo-bia-1.png",
      "/images/projects/bo-bia-2.png",
      "/images/projects/bo-bia-3.png",
    ],
  },
  {
    id: "famlykin",
    title: "FamlyKin",
    subtitle: {
      en: "Digital Family Tree & Genealogy Platform",
      vi: "Nền tảng Gia phả Số & Kết nối Gia đình",
    },
    category: "fullstack",
    role: {
      en: "Solo Full-Stack Developer & Product Architect",
      vi: "Lập trình viên Full-Stack & Kiến trúc sư Sản phẩm",
    },
    stack: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Docker",
    ],
    highlights: {
      en: [
        "Designed a digital family tree platform for managing members, branches, and genealogical data.",
        "Built interactive family tree visualization, kinship mapping, lunar death-anniversary tracking, reminders, and Excel export.",
      ],
      vi: [
        "Thiết kế và phát triển nền tảng gia phả số quản lý thành viên, chi nhánh và thông tin dòng họ.",
        "Xây dựng cây gia phả trực quan, sơ đồ quan hệ, nhắc ngày giỗ âm lịch và xuất file Excel.",
      ],
    },
    liveUrl: "https://famlykin.io.vn",
    githubUrl: "https://github.com/anhkhoi-cloudswe/famlykin",
    panel: { bg: "#0d4f22", ink: "light", tint: "#c0e6c9" },
    cover: 0,
    images: [
      "/images/projects/famlykin-1.png",
      "/images/projects/famlykin-2.png",
    ],
  },
  {
    id: "markitdown-ui",
    title: "MarkItDown.UI",
    subtitle: {
      en: "AI Document-to-Markdown Converter",
      vi: "Công cụ Chuyển đổi Tài liệu sang Markdown bằng AI",
    },
    category: "ai",
    role: {
      en: "Solo Full-Stack Developer & UI/UX Architect",
      vi: "Lập trình viên Full-Stack & Thiết kế UI/UX",
    },
    stack: [
      "Python",
      "FastAPI",
      "Microsoft MarkItDown",
      "GPT-4o",
      "Neo-Brutalism",
      "Docker",
    ],
    highlights: {
      en: [
        "Powered by Microsoft MarkItDown to convert PDF, Office docs, images, and audio into structured Markdown/HTML/JSON.",
        "Designed high-contrast Neo-Brutalism UI supporting EN/VI and responsive layouts.",
        "Enforced server-side stream validation (50MB/file limit) to prevent OOM crashes.",
      ],
      vi: [
        "Ứng dụng Microsoft MarkItDown chuyển đổi PDF, Office, ảnh và âm thanh sang Markdown/HTML/JSON.",
        "Thiết kế giao diện Neo-Brutalism tương phản cao, hỗ trợ song ngữ EN/VI.",
        "Kiểm soát luồng dữ liệu phía server (giới hạn 50MB/file) chống tràn bộ nhớ OOM.",
      ],
    },
    liveUrl: "https://anhkhoi-cloudswe.github.io/MarkItDown.UI/",
    githubUrl: "https://github.com/anhkhoi-cloudswe/MarkItDown.UI",
    panel: { bg: "#ffd91a", ink: "dark", tint: "#fff2ad" },
    cover: 0,
    coverEdge: "left",
    images: [
      "/images/projects/markitdown-1.png",
    ],
  },
  {
    id: "coursera-helper",
    title: "Coursera Helper",
    subtitle: {
      en: "AI Learning Assistant Chrome Extension",
      vi: "Tiện ích Trợ lý Học tập AI cho Coursera",
    },
    category: "ai",
    role: {
      en: "Solo Full-Stack Developer & Extension Architect",
      vi: "Lập trình viên Full-Stack & Kiến trúc sư Extension",
    },
    stack: [
      "JavaScript ES6+",
      "Chrome Extension MV3",
      "Gemini Flash API",
      "Glassmorphism",
      "Vercel",
    ],
    highlights: {
      en: [
        "Built a Manifest V3 Chrome Extension & companion web app powered by Google Gemini Flash API.",
        "Features Glassmorphism UI, Markdown rendering with Marked.js, and smart AI response filtering.",
      ],
      vi: [
        "Phát triển Chrome Extension (Manifest V3) và Web App tích hợp Google Gemini Flash API.",
        "Giao diện Glassmorphism hiện đại, hiển thị Markdown mượt mà và lọc phản hồi AI thông minh.",
      ],
    },
    liveUrl: "https://coursera-helper.vercel.app",
    githubUrl: "https://github.com/anhkhoi-cloudswe/coursera-helper",
    panel: { bg: "#4a3fd1", ink: "light", tint: "#d6d1ff" },
    cover: 1,
    coverEdge: "right",
    images: [
      "/images/projects/coursera-1.png",
      "/images/projects/coursera-2.png",
      "/images/projects/coursera-3.png",
    ],
  },
];

export const UI_COPY = {
  en: {
    skip: "Skip to content",
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      open: "Open menu",
      close: "Close menu",
      language: "Language",
    },
    hero: {
      greeting: "Hey! I'm",
      name: ["Anh", "Khoi"],
      lead: "I build scalable cloud-native backends, full-stack web platforms and AI-powered tools.",
      ctaProjects: "Explore projects",
      ctaContact: "Get in touch",
      facts: ["Former AWS Intern", "FPT University", "Ho Chi Minh City"],
      status: "Open to work",
      hint: "Click the grid to send a request",
      ticker: ["Software Engineer", "AWS Cloud", "Backend", "Full-Stack", "AI Tools", "Game Dev"],
    },
    about: { title: "About me", stackTitle: "The stack, layer by layer" },
    experience: { title: "Experience & education", more: "Details", less: "Hide details" },
    projects: {
      title: "Featured projects",
      subtitle: "Selected works across Cloud, Full-Stack, AI & Game Dev",
      filter: "Filter projects",
      all: "All",
      fullstack: "Full-Stack",
      ai: "AI & Tools",
      game: "Game Dev",
      liveDemo: "Live demo",
      caseStudy: "Read case study",
      caseShort: "Case study",
      highlights: "Key highlights",
      stack: "Tech stack",
      close: "Close case study",
      prev: "Previous image",
      next: "Next image",
      screen: "screen",
    },
    contact: {
      title: "Let's build something",
      subtitle: "Open for Software Engineering roles, Cloud/Backend projects & Freelance",
      copyEmail: "Copy email",
      copied: "Copied!",
      copyFailed: "Couldn't copy, select the address instead",
      newTab: "opens in a new tab",
      top: "Back to top",
    },
  },
  vi: {
    skip: "Đến nội dung chính",
    nav: {
      about: "Giới thiệu",
      experience: "Kinh nghiệm",
      projects: "Dự án",
      contact: "Liên hệ",
      open: "Mở menu",
      close: "Đóng menu",
      language: "Ngôn ngữ",
    },
    hero: {
      greeting: "Xin chào! Mình là",
      name: ["Anh", "Khôi"],
      lead: "Mình xây dựng backend cloud-native có khả năng mở rộng, nền tảng web full-stack và công cụ AI.",
      ctaProjects: "Khám phá dự án",
      ctaContact: "Liên hệ ngay",
      facts: ["Cựu Thực tập sinh AWS", "Đại học FPT", "TP. Hồ Chí Minh"],
      status: "Sẵn sàng nhận việc",
      hint: "Nhấn vào nền để gửi một request",
      ticker: ["Kỹ sư Phần mềm", "AWS Cloud", "Backend", "Full-Stack", "Công cụ AI", "Game Dev"],
    },
    about: { title: "Về bản thân", stackTitle: "Tech stack theo từng tầng" },
    experience: { title: "Kinh nghiệm & học vấn", more: "Chi tiết", less: "Thu gọn" },
    projects: {
      title: "Dự án nổi bật",
      subtitle: "Các sản phẩm tiêu biểu về Cloud, Full-Stack, AI & Game",
      filter: "Lọc dự án",
      all: "Tất cả",
      fullstack: "Full-Stack",
      ai: "AI & Công cụ",
      game: "Game Dev",
      liveDemo: "Xem demo",
      caseStudy: "Xem câu chuyện dự án",
      caseShort: "Chi tiết",
      highlights: "Điểm nhấn",
      stack: "Công nghệ sử dụng",
      close: "Đóng",
      prev: "Ảnh trước",
      next: "Ảnh sau",
      screen: "ảnh",
    },
    contact: {
      title: "Cùng tạo ra điều tuyệt vời",
      subtitle: "Sẵn sàng cho các vị trí Software Engineer, Cloud/Backend & Freelance",
      copyEmail: "Sao chép email",
      copied: "Đã chép!",
      copyFailed: "Không chép được, bạn hãy bôi đen địa chỉ email",
      newTab: "mở trong tab mới",
      top: "Lên đầu trang",
    },
  },
};
