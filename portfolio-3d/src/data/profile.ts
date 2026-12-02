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
  accentColor: string;
  images?: string[];
}

export const PROFILE = {
  name: "Nguyen Hoang Anh Khoi",
  handle: "anhkhoi-cloudswe",
  avatar: "/images/aws-avatar.png",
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
    en: "I am a final-year Software Engineering student at FPT University, passionate about building scalable cloud-native backends, full-stack web platforms, AI-powered tools, and interactive 3D/game experiences.",
    vi: "Mình là sinh viên năm cuối ngành Kỹ thuật Phần mềm tại Đại học FPT, đam mê xây dựng hệ thống Backend Cloud-Native có khả năng mở rộng, nền tảng web Full-Stack, công cụ AI và trải nghiệm 3D/Game tương tác.",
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
  techStack: [
    { name: "Go", color: "#00ADD8" },
    { name: "TypeScript", color: "#3178C6" },
    { name: "Next.js", color: "#FFFFFF" },
    { name: "Tailwind CSS", color: "#06B6D4" },
    { name: "React", color: "#61DAFB" },
    { name: "Three.js", color: "#049EF4" },
    { name: "Python", color: "#3776AB" },
    { name: "FastAPI", color: "#009688" },
    { name: "AWS", color: "#FF9900" },
    { name: "Docker", color: "#2496ED" },
    { name: "PostgreSQL", color: "#4169E1" },
    { name: "Unity / C#", color: "#A855F7" },
    { name: "Prisma", color: "#2D3748" },
  ],
  experience: [
    {
      company: "Amazon Web Services (AWS)",
      role: {
        en: "Cloud Engineer Intern",
        vi: "Thực tập sinh Kỹ sư Đám mây (Cloud Engineer)",
      },
      period: "Jan 2026 – Apr 2026",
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
    accentColor: "#FF9900",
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
    accentColor: "#A855F7",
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
    accentColor: "#10B981",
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
    accentColor: "#F59E0B",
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
    accentColor: "#38BDF8",
    images: [
      "/images/projects/coursera-1.png",
      "/images/projects/coursera-2.png",
      "/images/projects/coursera-3.png",
    ],
  },
];

export const UI_COPY = {
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      greeting: "Hey! I'm",
      ctaProjects: "Explore 3D Projects",
      ctaContact: "Get In Touch",
      scrollHint: "Drag 3D Core • Scroll to Explore",
    },
    about: {
      title: "About Me",
      subtitle: "Cloud-Native • Full-Stack • 3D & Automation",
      stackTitle: "Interactive 3D Tech Orbit",
    },
    projects: {
      title: "Featured Projects",
      subtitle: "Selected works across Cloud, Full-Stack, AI & Game Dev",
      all: "All",
      fullstack: "Full-Stack",
      ai: "AI & Tools",
      game: "Game Dev",
      liveDemo: "Live Demo",
      sourceCode: "GitHub",
    },
    contact: {
      title: "Let's Build Something",
      subtitle: "Open for Software Engineering roles, Cloud/Backend projects & Freelance",
      copyEmail: "Copy Email",
      copied: "Copied!",
    },
  },
  vi: {
    nav: {
      about: "Giới thiệu",
      projects: "Dự án",
      contact: "Liên hệ",
    },
    hero: {
      greeting: "Xin chào! Mình là",
      ctaProjects: "Khám phá Dự án",
      ctaContact: "Liên hệ ngay",
      scrollHint: "Kéo xoay mô hình 3D • Cuộn để khám phá",
    },
    about: {
      title: "Về Bản Thân",
      subtitle: "Cloud-Native • Full-Stack • 3D & Tự động hóa",
      stackTitle: "Hệ sinh thái Công nghệ 3D",
    },
    projects: {
      title: "Dự Án Nổi Bật",
      subtitle: "Các sản phẩm tiêu biểu về Cloud, Full-Stack, AI & Game",
      all: "Tất cả",
      fullstack: "Full-Stack",
      ai: "AI & Công cụ",
      game: "Game Dev",
      liveDemo: "Xem Demo",
      sourceCode: "Mã nguồn",
    },
    contact: {
      title: "Cùng Tạo Ra Điều Tuyệt Vời",
      subtitle: "Sẵn sàng cho các vị trí Software Engineer, Cloud/Backend & Freelance",
      copyEmail: "Sao chép Email",
      copied: "Đã chép!",
    },
  },
} as const;
