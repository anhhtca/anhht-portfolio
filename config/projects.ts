import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  shortDescriptionVi?: string;
  shortDescriptionEn?: string;
  websiteLink?: string;
  githubLink?: string;
  thumbnail?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "bankquiz",
    companyName: "BankQuiz",
    type: "Personal",
    category: ["Web Application", "Web Dev", "Full Stack"],
    shortDescription:
      "A web-based learning and assessment platform designed to make knowledge practice more engaging and accessible.",
    shortDescriptionVi:
      "Nền tảng học tập và ôn luyện trực tuyến được thiết kế giúp việc luyện tập kiến thức trở nên tương tác và dễ tiếp cận hơn.",
    shortDescriptionEn:
      "A web-based learning and assessment platform designed to make knowledge practice more engaging and accessible.",
    websiteLink: "https://bankquiz.app",
    thumbnail: "https://raw.githubusercontent.com/QuizApp-Project/bankquiz.app/refs/heads/main/bankquiz.png",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    startDate: new Date(2024, 0, 1),
    endDate: new Date(NaN),
    companyLogoImg: "https://raw.githubusercontent.com/QuizApp-Project/bankquiz.app/refs/heads/main/bankquiz.png",
    pagesInfoArr: [
      {
        title: "Learning & Practice Experience",
        description:
          "Mobile-first learning workflow featuring interactive quizzes, question review, and repeated practice for retention.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "BankQuiz is a web-based learning and assessment platform designed to make knowledge practice more engaging and accessible.",
        "The application emphasizes structured practice sessions and retention reinforcement by prioritizing questions answered incorrectly during previous attempts, packaged with progressive web app capabilities.",
      ],
      bullets: [
        "Interactive quizzes and practice sessions",
        "Repeated practice for incorrectly answered questions",
        "Progress-oriented learning experience",
        "Progressive Web App capabilities",
      ],
    },
  },
  {
    id: "ums",
    companyName: "Users Management System (UMS)",
    type: "Personal",
    category: ["Developer Platform", "Full Stack", "Backend"],
    shortDescription:
      "A centralized identity and access management platform designed to support multiple applications with shared authentication and application-specific authorization.",
    shortDescriptionVi:
      "Nền tảng quản lý danh tính và phân quyền tập trung hỗ trợ xác thực dùng chung và ủy quyền riêng biệt cho nhiều ứng dụng.",
    shortDescriptionEn:
      "A centralized identity and access management platform designed to support multiple applications with shared authentication and application-specific authorization.",
    websiteLink: "https://ums.io.vn",
    thumbnail: "",
    techStack: [
      "Next.js",
      "TypeScript",
      "Authentication",
      "JWT",
      "RBAC",
      "Docker",
    ],
    startDate: new Date(2026,1,1),
    endDate: new Date(NaN),
    companyLogoImg: "/logo.png",
    pagesInfoArr: [
      {
        title: "Centralized Identity & Access Management",
        description:
          "Standardized authentication, application-level roles, and comprehensive API documentation at docs.ums.io.vn.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "A centralized identity and access management platform designed to support multiple applications with shared authentication and application-specific authorization.",
        "Engineered with resource-action-based RBAC, JWT tokens, audit logging, and reusable client integration patterns for modern web applications.",
      ],
      bullets: [
        "Centralized identity management",
        "Application-level role and permission separation",
        "Resource-action-based RBAC",
        "JWT authentication and audit logging",
        "Reusable client integration for web applications",
      ],
    },
  },
  
 
  {
    id: "sdtn-project",
    companyName: "SDTN - Credit File Transfer System",
    type: "Professional",
    category: ["Web Application", "Web Dev", "Full Stack"],
    shortDescription:
      "Phần mềm nghiệp vụ khởi tạo và luân chuyển hồ sơ tín dụng vượt thẩm quyền từ chi nhánh lên Trụ sở chính (TSC).",
    shortDescriptionVi:
      "Phần mềm nghiệp vụ khởi tạo và luân chuyển hồ sơ tín dụng vượt thẩm quyền từ chi nhánh lên Trụ sở chính (TSC).",
    shortDescriptionEn:
      "Specialized banking workflow software for initiating and routing credit files requiring Head Office approval.",
    websiteLink: "https://sdtn-project.web.app/",
    thumbnail: "https://sdtn-project.web.app/assets/images/hero/sdtn-demo-browser-frame.png",
    techStack: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML 5",
      "CSS 3",
      "REST APIs",
      "Authentication",
    ],
    startDate: new Date(NaN),
    endDate: new Date(NaN),
    companyLogoImg:
      "https://sdtn-project.web.app/assets/images/hero/sdtn-demo-browser-frame.png",
    pagesInfoArr: [
      {
        title: "Khởi tạo & luân chuyển hồ sơ tín dụng",
        description:
          "Quy trình số hóa luân chuyển và quản lý hồ sơ tín dụng vượt thẩm quyền từ chi nhánh lên Trụ sở chính.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "SDTN là phần mềm nghiệp vụ chuyên trách khởi tạo, quản lý và luân chuyển hồ sơ tín dụng vượt thẩm quyền phê duyệt từ các chi nhánh ngân hàng lên Trụ sở chính.",
        "Hệ thống số hóa toàn diện quy trình trình duyệt, rút ngắn thời gian xử lý hồ sơ, chuẩn hóa tài liệu thẩm định và đảm bảo tính minh bạch, an toàn thông tin tín dụng.",
      ],
      bullets: [
        "Khởi tạo và luân chuyển hồ sơ tín dụng đa cấp độ",
        "Theo dõi tiến độ thẩm định và phê duyệt thời gian thực",
        "Phân quyền truy cập và bảo mật hồ sơ tài liệu chặt chẽ",
        "Giao diện tối ưu hóa nghiệp vụ cho cán bộ tín dụng và cấp quản lý",
      ],
    },
  },
  {
    id: "agribank-los-reviewer",
    companyName: "Agribank LOS Reviewer",
    type: "Professional",
    category: ["Web Application", "Full Stack", "Developer Platform"],
    shortDescription:
      "Nền tảng rà soát, theo dõi và phê duyệt tài liệu phân tích nghiệp vụ và yêu cầu hệ thống Khởi tạo khoản vay (LOS).",
    shortDescriptionVi:
      "Nền tảng rà soát, theo dõi và phê duyệt tài liệu phân tích nghiệp vụ và yêu cầu hệ thống Khởi tạo khoản vay (LOS).",
    shortDescriptionEn:
      "Collaborative review platform for tracking, evaluating, and approving business requirements and system specifications for Loan Origination Systems (LOS).",
    websiteLink: "http://los.anhht.me/",
    thumbnail: "",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Authentication",
      "RBAC",
      "REST APIs",
    ],
    startDate: new Date(NaN),
    endDate: new Date(NaN),
    companyLogoImg: "/logo.png",
    pagesInfoArr: [
      {
        title: "Rà soát yêu cầu và đặc tả nghiệp vụ LOS",
        description:
          "Không gian làm việc tập trung để theo dõi, đối chiếu và phê duyệt các yêu cầu hệ thống khởi tạo khoản vay.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Agribank LOS Reviewer là nền tảng quản lý và rà soát tài liệu phân tích nghiệp vụ (Business Analysis) cùng các yêu cầu kỹ thuật cho hệ thống Khởi tạo khoản vay (Loan Origination System - LOS).",
        "Ứng dụng hỗ trợ các bên liên quan theo dõi tiến độ phê duyệt tài liệu, đối chiếu quy chuẩn nghiệp vụ ngân hàng và kiểm soát chặt chẽ các thay đổi xuyên suốt vòng đời triển khai.",
      ],
      bullets: [
        "Rà soát và quản lý tài liệu phân tích nghiệp vụ LOS",
        "Kiểm soát phiên bản và lịch sử thay đổi tài liệu yêu cầu",
        "Tích hợp xác thực, phân quyền vai trò người dùng (RBAC)",
        "Giao diện dashboard hiện đại với trải nghiệm người dùng trực quan",
      ],
    },
  },
  {
    id: "agribank-los-credit-profile",
    companyName: "Agribank LOS Credit Profile",
    type: "Professional",
    category: ["Web Application", "Web Dev", "Automation"],
    shortDescription:
      "Cổng hồ sơ thẩm định và phê duyệt tín dụng pháp nhân tập trung (Agribank LOS) với 8 phân hệ nghiệp vụ, kho 35 tài liệu PDF chuẩn hóa (Nhóm A–I) và xuất đối soát Moody's AI.",
    shortDescriptionVi:
      "Cổng hồ sơ thẩm định và phê duyệt tín dụng pháp nhân tập trung (Agribank LOS) với 8 phân hệ nghiệp vụ, kho 35 tài liệu PDF chuẩn hóa (Nhóm A–I) và xuất đối soát Moody's AI.",
    shortDescriptionEn:
      "Centralized corporate credit appraisal and approval dossier portal (Agribank LOS) featuring 8 appraisal tabs, 35 standardized PDFs (Groups A–I), inline scan preview, and Moody's AI reconciliation exports.",
    websiteLink: "https://agribanklos.github.io/LOSCreditProfile/",
    githubLink: "https://github.com/agribanklos/LOSCreditProfile",
    thumbnail: "/projects/agribank-los-credit-profile/thumbnail.webp",
    techStack: [
      "JavaScript",
      "HTML 5",
      "CSS 3",
      "Python",
      "JSON",
      "Data Modeling",
    ],
    startDate: new Date(NaN),
    endDate: new Date(NaN),
    companyLogoImg: "/projects/agribank-los-credit-profile/thumbnail.webp",
    pagesInfoArr: [
      {
        title: "Giao diện thẩm định tín dụng pháp nhân 8 phân hệ",
        description:
          "Mô phỏng trọn vẹn quy trình thẩm định hồ sơ tín dụng vượt thẩm quyền từ thông tin pháp lý, báo cáo tài chính (PwC/KPMG), phương án sử dụng vốn, tài sản bảo đảm đến phê duyệt điều kiện vay và chuyển đổi linh hoạt giữa nhiều hồ sơ doanh nghiệp (Vietjet Air, Vinamilk).",
        imgArr: [],
      },
      {
        title: "Kho hồ sơ đính kèm (Nhóm A–I) & Xuất đối soát",
        description:
          "Tích hợp kho văn bản công bố thông tin gốc (HOSE, BCTC kiểm toán, ĐHĐCĐ) cùng các bộ hồ sơ scan nội bộ sinh tự động bằng Python, hỗ trợ xem PDF trực tiếp, tìm nhanh ⌘K, in tờ trình, xuất bảng đối soát Moody's AI (XLSX) và dữ liệu JSON.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Agribank LOS Credit Profile là cổng mô phỏng hệ thống thẩm định và phê duyệt tín dụng pháp nhân tập trung cho các hồ sơ vượt thẩm quyền, kết hợp dữ liệu công bố thông tin thực tế của doanh nghiệp niêm yết (Vietjet Air, Vinamilk) với bộ hồ sơ ngân hàng đầy đủ từ Nhóm A đến Nhóm I.",
        "Toàn bộ chỉ tiêu tài chính, số hiệu văn bản, số trang và dung lượng trên giao diện web được chuẩn hóa và đối khớp 100% với 35 tệp PDF đính kèm cho mỗi hồ sơ (gồm 7 tài liệu gốc HOSE/PwC/KPMG/ĐHĐCĐ và 28 tệp scan nội bộ sinh tự động bằng Python), phục vụ trình diễn nghiệp vụ LOS cũng như kiểm thử OCR và đối soát AI (Moody's).",
      ],
      bullets: [
        "8 phân hệ thẩm định chuyên sâu: Thông tin pháp lý, BCTC, Phương án vốn, Tài sản bảo đảm, Đề xuất vay, Thông tin bổ sung, Phê duyệt & Điều kiện, và Hồ sơ đính kèm (A–I)",
        "Chuyển đổi tức thì giữa nhiều bộ hồ sơ doanh nghiệp (Vietjet Air - VJC, Vinamilk - VNM) qua bộ chọn hồ sơ và tham số URL",
        "Xem trước PDF trực tiếp (Xem scan), tìm kiếm nhanh bằng phím tắt (⌘K / Ctrl+K) và in tờ trình thẩm định",
        "Xuất bảng đối soát hồ sơ Moody's AI (XLSX) và dữ liệu cấu trúc JSON đồng bộ 100% với tài liệu gốc",
        "Pipeline Python tự động tạo hồ sơ scan nội bộ kèm con dấu, chữ ký và đồng bộ metadata JSON/JS",
      ],
    },
  },
  {
    id: "agribank-secintel",
    companyName: "Agribank SecIntel",
    type: "Professional",
    category: ["Web Application", "Full Stack", "Automation"],
    shortDescription:
      "Bản tin tình báo an ninh thông tin chuyên ngành Tài chính – Ngân hàng, tổng hợp trực tiếp từ 27 nguồn RSS, tự động phân loại ưu tiên Việt Nam, trích xuất CVE và đánh giá tác động nghiệp vụ.",
    shortDescriptionVi:
      "Bản tin tình báo an ninh thông tin chuyên ngành Tài chính – Ngân hàng, tổng hợp trực tiếp từ 27 nguồn RSS, tự động phân loại ưu tiên Việt Nam, trích xuất CVE và đánh giá tác động nghiệp vụ.",
    shortDescriptionEn:
      "Financial & banking cybersecurity threat intelligence workbench aggregating 27 live RSS feeds with Vietnam-first prioritization, automated severity/topic triage, CVE extraction, and banking impact assessments.",
    websiteLink: "https://security.anhht.me/",
    thumbnail: "https://security.anhht.me/opengraph-image",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Vercel",
    ],
    startDate: new Date(NaN),
    endDate: new Date(NaN),
    companyLogoImg: "https://security.anhht.me/apple-icon",
    pagesInfoArr: [
      {
        title: "Bản tin Tình báo Bảo mật & Phân loại Ưu tiên (P1–P3)",
        description:
          "Tổng hợp trực tiếp từ 27 nguồn tin an ninh mạng và tài chính trong nước lẫn quốc tế, phân tầng ưu tiên P1 Việt Nam (NHNN & ngân hàng nội địa), P2 Châu Á – TBD và P3 Toàn cầu theo chủ đề (Zero-day/CVE, APT & Ransomware, Gian lận thanh toán, NHNN & Tuân thủ) và 4 mức độ nghiêm trọng.",
        imgArr: [],
      },
      {
        title: "Trình đọc chi tiết tích hợp & Quy trình trực ca SOC",
        description:
          "Trích xuất nội dung bài viết sạch ngay trong ứng dụng kèm đánh giá tác động Tài chính – Ngân hàng, tín hiệu nhận diện CVE, điều hướng bàn phím (/, ←/→, P, M, Esc), ghim tin, đánh dấu đã đọc và chế độ giao diện Ca đêm chuyên dụng.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Agribank SecIntel là nền tảng bản tin tình báo an ninh thông tin (Threat Intelligence Briefing & Triage Workbench) được thiết kế chuyên biệt cho đội ngũ An ninh thông tin và vận hành SOC trong lĩnh vực Tài chính – Ngân hàng tại Việt Nam.",
        "Hệ thống tự động thu thập và chuẩn hóa nguồn tin RSS trực tiếp từ 27 nguồn uy tín trong nước và quốc tế, sắp xếp theo mức độ ưu tiên nghiệp vụ Việt Nam, trích xuất mã lỗ hổng CVE cùng từ khóa cảnh báo và bổ sung nhận định tác động Tài chính – Ngân hàng cho từng bản tin.",
      ],
      bullets: [
        "Tổng hợp trực tiếp 27 nguồn RSS an ninh mạng & tài chính (Việt Nam, Châu Á – TBD, Toàn cầu) với cơ chế làm mới tức thì",
        "Phân loại tự động theo 4 nhóm chủ đề (Lỗ hổng & Zero-day, APT & Ransomware, Gian lận & Thanh toán, NHNN & Tuân thủ) và 4 cấp độ nghiêm trọng",
        "Trích xuất mã CVE, tín hiệu nhận diện và tự động gắn ghi chú đánh giá tác động Tài chính – Ngân hàng",
        "Trình đọc bài viết tích hợp ngay trong ứng dụng kèm tin liên quan và phím tắt thao tác nhanh (/, ←/→, P, M, Esc)",
        "Hỗ trợ chuyển đổi chế độ Thẻ tin / Danh sách, lưu trạng thái Đã đọc / Đã ghim và giao diện Ca đêm tối ưu cho giám sát SOC",
      ],
    },
  },
  {
    id: "agribank-community",
    companyName: "Agribank Community",
    type: "Personal",
    category: ["Web Application", "Web Dev", "Full Stack"],
    shortDescription:
      "Nền tảng cộng đồng chia sẻ tri thức, tài liệu nghiệp vụ, công cụ phần mềm và kinh nghiệm làm việc cho cán bộ ngân hàng.",
    shortDescriptionVi:
      "Nền tảng cộng đồng chia sẻ tri thức, tài liệu nghiệp vụ, công cụ phần mềm và kinh nghiệm làm việc cho cán bộ ngân hàng.",
    shortDescriptionEn:
      "An internal knowledge-sharing community platform connecting banking professionals with operational guidelines, software utilities, and technical workflows.",
    websiteLink: "https://community.agribank.me/",
    thumbnail: "",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Tailwind CSS",
      "REST APIs",
    ],
    startDate: new Date(NaN),
    endDate: new Date(NaN),
    companyLogoImg: "https://community.agribank.me/og-image.png",
    pagesInfoArr: [
      {
        title: "Cộng đồng chia sẻ tri thức & công cụ tiện ích",
        description:
          "Không gian số kết nối đồng nghiệp, chia sẻ kiến thức chuyên môn và tài nguyên nâng cao năng suất công việc.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Agribank Community ('Share for All, All for Share') là nền tảng số kết nối đồng nghiệp, chia sẻ kiến thức chuyên môn, kinh nghiệm thực tiễn và các giải pháp nâng cao hiệu suất công việc.",
        "Cung cấp kho tri thức, công cụ phần mềm tiện ích, tài liệu quy trình ngân hàng và không gian trao đổi học hỏi tích cực cho cộng đồng người làm ngân hàng.",
      ],
      bullets: [
        "Chia sẻ và tiếp cận tài liệu nghiệp vụ, cẩm nang quy trình chuyên môn",
        "Cung cấp các công cụ và phần mềm tiện ích nâng cao năng suất",
        "Diễn đàn trao đổi kinh nghiệm công việc và giải đáp vướng mắc nghiệp vụ",
        "Hệ thống phân phối nội dung tốc độ cao, giao diện chuẩn hóa hiện đại",
      ],
    },
  },
  {
    id: "smart-tab-cleaner",
    companyName: "Smart Tab Cleaner",
    type: "Personal",
    category: ["Browser Extension", "Automation", "Frontend"],
    shortDescription:
      "Automated tab lifecycle and anti-clutter Chrome extension with custom rules, instant quick block, and Google Cloud Sync. 100% Client-Side & Privacy-First.",
    shortDescriptionVi:
      "Tiện ích Chrome tự động dọn dẹp các tab thừa, liên kết chuyển hướng spam và tab launcher trung gian (Zoom, Teams, Telegram) bằng regex và đồng bộ Google Cloud.",
    shortDescriptionEn:
      "Automated tab lifecycle and anti-clutter Chrome extension with custom rules, instant quick block, and Google Cloud Sync. 100% Client-Side & Privacy-First.",
    websiteLink: "https://anhhtz.github.io/smart-tab-cleaner-extension/",
    githubLink: "https://github.com/anhhtz/smart-tab-cleaner-extension",
    thumbnail: "",
    techStack: [
      "Chrome Extension",
      "Manifest V3",
      "JavaScript",
      "HTML 5",
      "CSS 3",
      "Tailwind CSS",
    ],
    startDate: new Date(NaN),
    endDate: new Date(NaN),
    companyLogoImg: "/smart-tab-cleaner-icon.png",
    pagesInfoArr: [
      {
        title: "Automated Tab Lifecycle & Anti-Clutter",
        description:
          "Keep your browser clean and fast with automated rules, regex matching, customizable delay timers, and zero-tracking local privacy.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Smart Tab Cleaner is a lightweight, privacy-first Chrome extension that automatically closes clutter tabs, popup ads, spam redirects, and disposable launcher links (such as Zoom, Teams, or Telegram).",
        "It features customizable countdown delays, instant 1-click blocking from tab history, a regex tester for custom URL rules, and encrypted Chrome Sync to effortlessly synchronize configuration across devices without any external tracking or ads.",
      ],
      bullets: [
        "Automated tab closing with custom regex patterns and countdown delays",
        "1-Click quick block directly from open tabs and history",
        "Encrypted Google Chrome Cloud Sync across devices",
        "100% client-side execution with zero ads, analytics, or tracking",
        "Full Manifest V3 compliance with modern shadcn-inspired interface",
      ],
    },
  },
  {
    id: "sasanqua",
    companyName: "Sasanqua",
    type: "Personal",
    category: ["Desktop Application", "Developer Platform", "Automation"],
    shortDescription:
      "Offline, keyboard-first desktop developer workbench (Tauri v2 & Rust) summoned via a Spotlight-style launcher with on-demand Smart Clipboard Detection, instant secret generation, and 9 built-in utilities.",
    shortDescriptionVi:
      "Bộ công cụ lập trình desktop 100% offline (Tauri v2 & Rust) mở nhanh kiểu Spotlight với nhận diện clipboard theo yêu cầu, tạo secret tức thì và 9 tiện ích tích hợp (bao gồm Disk & Dev Cleaner).",
    shortDescriptionEn:
      "Offline, keyboard-first desktop developer workbench (Tauri v2 & Rust) summoned via a Spotlight-style launcher with on-demand Smart Clipboard Detection, instant secret generation, and 9 built-in utilities.",
    websiteLink: "https://getsasanqua.github.io/",
    githubLink: "https://github.com/getsasanqua/sasanqua",
    thumbnail: "/projects/sasanqua/thumbnail.webp",
    techStack: [
      "Tauri",
      "Rust",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
    ],
    startDate: new Date(NaN),
    endDate: new Date(NaN),
    companyLogoImg: "https://getsasanqua.github.io/sasanqua-logo.png",
    pagesInfoArr: [
      {
        title: "Spotlight Launcher & On-Demand Smart Clipboard Detection",
        description:
          "Summoned from anywhere via global hotkeys to detect UUIDs, timestamps, cron expressions, hashes, or regex patterns strictly on demand—with zero background clipboard polling and instant OS-CSPRNG secret copy (jwt, api, pass, hex).",
        imgArr: [],
      },
      {
        title: "9 Offline Utilities & Native Rust Disk & Dev Cleaner",
        description:
          "Includes Unix Timestamp & Timezone, Cron Parser, UUID/ULID/NanoID, Password & Secret Generator, QR Code, Hash & HMAC (streaming large-file verification), Regex Tester, Text Diff (CodeMirror 6), and a parallel Rust cleaner for 17 dev cache ecosystems plus recursive node_modules / target / .venv scanning.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Sasanqua is an offline, keyboard-first desktop developer workbench built with Tauri v2, Rust, React, TypeScript, and Tailwind CSS. It starts as a compact Spotlight-style floating launcher and expands into a multi-tab workspace so developers can transform, inspect, and verify data without opening ad-heavy browser tabs or pasting sensitive tokens online.",
        "Designed around privacy and native performance, Sasanqua never polls the clipboard in the background, requires no accounts or telemetry, and keeps active tool inputs strictly in RAM (cleared on quit). Currently available as a preview build for macOS (.dmg), with Windows and Linux packages on the roadmap.",
      ],
      bullets: [
        "Two-tier Spotlight launcher expanding into a multi-tab workspace with pipe-to-tool output chaining",
        "On-demand Smart Clipboard Detection via global hotkeys with zero background clipboard polling",
        "Instant Spotlight Secret Copy (jwt, api, pass, hex) powered by native OS CSPRNG",
        "Native Rust Disk & Dev Cleaner scanning 17 dev cache ecosystems (npm, pnpm, Cargo, Xcode, Homebrew, Gradle…) plus recursive node_modules / target / .venv cleanup with path guardrails",
        "9 built-in offline tools: Timestamp, Cron Parser, UUID/ULID/NanoID, Password & Secret, QR Code, Hash & HMAC (large-file streaming), Regex Tester, Text Diff, and Disk & Dev Cleaner",
        "100% offline and privacy-first: zero telemetry, zero cloud uploads, and RAM-only ephemeral inputs",
      ],
    },
  },
];

export const featuredProjects = Projects.slice(0, 3);

