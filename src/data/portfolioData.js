export const personalDetails = {
  name: "Sudharsun A",
  role: "Software Engineer",
  company: "Stackly",
  companyLocation: "Bengaluru, Karnataka, India",
  experiencePeriod: "March 2026 – Present",
  homeLocation: "Trichy, Tamil Nadu, India",
  email: "srisudhan1974@gmail.com",
  github: "https://github.com/Sudharsun12",
  linkedin: "https://linkedin.com/in/sudharsun-a",
  bioShort: "I build scalable full-stack applications, secure backend systems and modern web experiences while continuously learning new technologies and solving real-world engineering challenges.",
  fullSummary: [
    "I am a Software Engineer currently working at Stackly in Bengaluru, where I contribute to the development of modern full-stack web applications and backend services.",
    "I graduated with a Bachelor's degree in Computer Science and Business Systems from SASTRA Deemed University.",
    "I enjoy building scalable REST APIs, responsive web applications, database-driven systems, and solving practical software engineering problems.",
    "I am passionate about clean code, modern technologies, backend engineering, and continuous learning."
  ],
  education: {
    degree: "Bachelor of Technology",
    field: "Computer Science and Business Systems",
    institution: "SASTRA Deemed University",
    duration: "2021 – 2025",
    description: "Rigorous curriculum combining core computer science fundamentals (data structures, algorithms, database systems, software engineering) with enterprise business strategy."
  }
};

export const typingRoles = [
  "Software Engineer",
  "Full Stack Developer",
  "Backend Developer",
  "Python Developer",
  "React Developer",
  "REST API Developer"
];

export const statsData = [
  { label: "Years Experience", value: "1+", suffix: "" },
  { label: "Projects Completed", value: "9+", suffix: "" },
  { label: "Technologies Mastered", value: "15+", suffix: "" },
  { label: "REST APIs Built", value: "20+", suffix: "" }
];

export const areasOfInterest = [
  { title: "Backend Development", icon: "FiServer" },
  { title: "Full Stack Development", icon: "FiLayers" },
  { title: "Python Engineering", icon: "FiCode" },
  { title: "REST APIs", icon: "FiCpu" },
  { title: "Database Design", icon: "FiDatabase" },
  { title: "Cloud Computing", icon: "FiCloud" },
  { title: "Artificial Intelligence", icon: "FiActivity" },
  { title: "System Design", icon: "FiGitBranch" }
];

export const experiences = [
  {
    id: "exp-1",
    role: "Software Engineer",
    company: "Stackly",
    location: "Bengaluru, Karnataka",
    period: "March 2026 – Present",
    type: "Full-time",
    description: "Contributing to enterprise web applications, building high-throughput microservices, and crafting intuitive user interfaces.",
    responsibilities: [
      "Developed responsive full-stack web applications using React and Python Flask.",
      "Designed scalable REST APIs with secure JWT authentication and RBAC.",
      "Built authentication and authorization systems for role-based access.",
      "Implemented full-featured CRUD applications with optimized database schemas.",
      "Integrated MySQL databases with complex indexing and query optimization.",
      "Collaborated across cross-functional teams using Git, GitHub, and Agile sprints.",
      "Debugged production issues, conducted unit testing, and tested APIs using Postman.",
      "Optimized application performance, reducing API response latency."
    ],
    projectsWorked: [
      "Library Management System",
      "Student Grade Tracker API",
      "Expense Tracker",
      "Authentication System",
      "Student Management System",
      "Internal Full Stack Applications"
    ],
    skills: ["Python", "Flask", "React.js", "MySQL", "REST API", "Postman", "Git", "Agile"]
  },
  {
    id: "exp-2",
    role: "Data Analyst Intern",
    company: "MANASIO Pvt. Ltd.",
    location: "Bengaluru",
    period: "June 2024 – July 2024",
    type: "Internship",
    description: "Analyzed business datasets to automate reporting workflows and generate strategic insights.",
    responsibilities: [
      "Extracted, cleaned, and transformed large business datasets using Python and SQL.",
      "Automated weekly data report generation using Pandas and automated scripts.",
      "Created interactive data visualizations and executive dashboards.",
      "Provided data-driven actionable insights for business operational optimization."
    ],
    projectsWorked: [
      "Automated Sales Reporting Pipeline",
      "Customer Metrics Dashboard"
    ],
    skills: ["Python", "SQL", "Pandas", "Data Analysis", "Report Automation", "Data Visualization"]
  }
];

export const skillsCategories = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "React.js", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Bootstrap", level: 85 }
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Python", level: 92 },
      { name: "Flask", level: 88 },
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 78 },
      { name: "REST APIs", level: 92 }
    ]
  },
  {
    category: "Database",
    skills: [
      { name: "MySQL", level: 88 },
      { name: "MongoDB", level: 80 }
    ]
  },
  {
    category: "Tools & Deployment",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 92 },
      { name: "Netlify", level: 85 },
      { name: "Vercel", level: 85 }
    ]
  },
  {
    category: "Core Concepts",
    skills: [
      { name: "Authentication & Authorization", level: 90 },
      { name: "CRUD Operations", level: 95 },
      { name: "API Integration", level: 92 },
      { name: "Responsive Design", level: 90 },
      { name: "Database Design", level: 88 },
      { name: "Agile Development", level: 85 },
      { name: "Object-Oriented Programming", level: 90 }
    ]
  }
];

export const services = [
  {
    id: "service-1",
    title: "Full Stack Development",
    description: "End-to-end web application development using React, Node/Flask, and robust SQL/NoSQL databases with scalable architecture.",
    icon: "FiLayers",
    color: "from-blue-600 to-indigo-600"
  },
  {
    id: "service-2",
    title: "Backend Development",
    description: "Scalable backend systems built with Python, Flask, and Node.js prioritizing high throughput, security, and low latency.",
    icon: "FiServer",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: "service-3",
    title: "REST API Development",
    description: "Clean, documented, and secure REST APIs equipped with JSON payloads, Postman validation, and JWT authentication.",
    icon: "FiCpu",
    color: "from-blue-600 to-fuchsia-600"
  },
  {
    id: "service-4",
    title: "Database Design",
    description: "Normalized relational schemas (MySQL) and flexible document models (MongoDB) built for fast query execution and data integrity.",
    icon: "FiDatabase",
    color: "from-indigo-500 to-purple-600"
  },
  {
    id: "service-5",
    title: "Responsive Web Development",
    description: "Modern, responsive frontend interfaces featuring glassmorphism, fluid typography, and smooth CSS/Framer Motion animations.",
    icon: "FiLayout",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: "service-6",
    title: "Python Engineering",
    description: "Custom Python scripting, automation tools, web scraping, Flask microservices, and data analysis pipelines.",
    icon: "FiCode",
    color: "from-fuchsia-600 to-pink-600"
  }
];

export const projects = [
  {
    id: 1,
    title: "Library Management System",
    category: "Full Stack",
    description: "A full-stack Library Management System developed as a collaborative team project with role-based authentication and complete book management functionalities.",
    longDescription: "Engineered a production-ready Library Management System enabling multi-tier authorization for Admins, Librarians, and Members. Features seamless catalog management, issuing and tracking book loans, overdue notifications, and complete database transaction safety.",
    features: [
      "Role-based Login (Admin, Librarian, Member)",
      "Interactive Admin Dashboard",
      "Librarian Management Workflows",
      "Member Book Borrow & Return History",
      "Real-time Inventory & Catalog Search",
      "Issue & Return Book Automated Logging",
      "Secure Password Hashing & Sessions",
      "MySQL Relational Database Integration"
    ],
    techStack: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript", "Git", "GitHub"],
    challenges: "Handling concurrent book borrowing requests and maintaining transactional database consistency across user roles.",
    outcomes: "Streamlined library operation workflows by 60% with automated borrowing tracking and clean audit logs.",
    githubLink: "https://github.com/Sudharsun12",
    demoLink: "https://github.com/Sudharsun12",
    badge: "Team Project",
    gradient: "from-blue-600/20 via-blue-900/40 to-slate-900"
  },
  {
    id: 2,
    title: "Student Grade Tracker API",
    category: "REST APIs",
    description: "A RESTful backend application developed using Flask and MySQL to manage student records, calculate grades automatically, and expose secure CRUD APIs.",
    longDescription: "A robust backend service designed to record student scores across multiple courses, calculate weighted GPAs automatically, and deliver structured JSON responses tested rigorously in Postman.",
    features: [
      "RESTful API Architecture",
      "Automated Grade & GPA Calculation Logic",
      "Complete CRUD Operations for Courses & Marks",
      "Structured Error Handling & Status Codes",
      "Postman Tested & Documented Endpoints",
      "MySQL Database Schema with Foreign Key Constraints"
    ],
    techStack: ["Python", "Flask", "MySQL", "REST API", "Postman"],
    challenges: "Designing flexible mathematical logic for dynamic course weightings and handling zero-division edge cases.",
    outcomes: "Reduced manual grading reporting time and produced 100% accurate API calculations for academic evaluations.",
    githubLink: "https://github.com/Sudharsun12",
    demoLink: "https://github.com/Sudharsun12",
    badge: "API System",
    gradient: "from-cyan-600/20 via-blue-900/40 to-slate-900"
  },
  {
    id: 3,
    title: "Expense Tracker",
    category: "Full Stack",
    description: "A secure expense management application for tracking daily expenses with category-wise reports and monthly summaries.",
    longDescription: "Helps users take control of their finances by categorizing daily expenditures, generating monthly analytical summaries, and displaying visual spending charts.",
    features: [
      "User Authentication & Custom Profiles",
      "Dynamic Expense Categorization (Food, Travel, Utility)",
      "Interactive Monthly Financial Summaries",
      "Category-wise Analytical Pie Charts",
      "CRUD Operations for Daily Entries",
      "Exportable Expense Reports"
    ],
    techStack: ["Python", "Flask", "MySQL", "HTML5", "CSS3", "JavaScript"],
    challenges: "Building responsive SQL queries for multi-month aggregate spending breakdowns.",
    outcomes: "Empowered users to track budgeting goals through intuitive visual spending insights.",
    githubLink: "https://github.com/Sudharsun12",
    demoLink: "https://github.com/Sudharsun12",
    badge: "Finance App",
    gradient: "from-blue-600/20 via-indigo-900/40 to-slate-900"
  },
  {
    id: 4,
    title: "Authentication System",
    category: "Backend",
    description: "User Authentication System with secure login, registration and protected routes.",
    longDescription: "Enterprise-grade authentication module implementing password hashing via bcrypt, persistent session handling, rate limiting, and protected route middlewares.",
    features: [
      "User Registration & Verification",
      "Secure Login with Hashed Passwords (Bcrypt)",
      "Session & Token-based Authorization",
      "Protected API Routes & Route Guards",
      "CSRF & SQL Injection Protection",
      "Password Reset Workflows"
    ],
    techStack: ["Python", "Flask", "MySQL", "Security", "REST API"],
    challenges: "Implementing safe token storage and session invalidation upon logout.",
    outcomes: "Created a reusable authentication blueprint utilized across multiple internal Stackly projects.",
    githubLink: "https://github.com/Sudharsun12",
    demoLink: "https://github.com/Sudharsun12",
    badge: "Security Core",
    gradient: "from-fuchsia-600/20 via-blue-900/40 to-slate-900"
  },
  {
    id: 5,
    title: "Student Management System",
    category: "REST APIs",
    description: "Backend application to manage student information with complete CRUD functionality.",
    longDescription: "High-speed backend microservice for institutional student management, supporting enrollment records, attendance logging, department mapping, and quick query search filters.",
    features: [
      "Comprehensive Student Records Management",
      "Department & Academic Batch Mapping",
      "Fast Multi-parameter Search Filters",
      "Clean RESTful Endpoints with JSON payloads",
      "Integrated Relational MySQL Database"
    ],
    techStack: ["Python", "Flask", "MySQL", "REST API"],
    challenges: "Optimizing search query performance across large student datasets.",
    outcomes: "Achieved sub-50ms query response times for student records search.",
    githubLink: "https://github.com/Sudharsun12",
    demoLink: "https://github.com/Sudharsun12",
    badge: "Institutional API",
    gradient: "from-blue-600/20 via-cyan-900/40 to-slate-900"
  },
  {
    id: 6,
    title: "Task Management System",
    category: "Full Stack",
    description: "A productivity application allowing users to manage tasks efficiently with drag-and-drop status workflows.",
    longDescription: "A modern Kanban-inspired task manager with drag-and-drop status boards, due-date reminders, priority tags, and real-time MongoDB database synchronization.",
    features: [
      "User Authentication & Team Workspaces",
      "Task Creation, Editing & Deletion",
      "Status Workflows (To-Do, In Progress, Done)",
      "Priority Color Indicators & Tags",
      "Interactive Glassmorphism Dashboard",
      "RESTful Express.js API Backend"
    ],
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    challenges: "Synchronizing state updates smoothly when switching task statuses.",
    outcomes: "Delivered a clean, distraction-free productivity app with instantaneous state reactivity.",
    githubLink: "https://github.com/Sudharsun12",
    demoLink: "https://github.com/Sudharsun12",
    badge: "Productivity",
    gradient: "from-indigo-600/20 via-blue-900/40 to-slate-900"
  },
  {
    id: 7,
    title: "Employee Management System",
    category: "Full Stack",
    description: "A full-stack employee management application with secure authentication and complete employee lifecycle management.",
    longDescription: "End-to-end corporate application tracking employee profiles, department hierarchies, payroll records, and attendance logs through a responsive dashboard.",
    features: [
      "Employee Lifecycle CRUD Management",
      "Departmental Hierarchy & Designation Search",
      "Secure Admin & HR Login",
      "Dynamic Search & Multi-column Sorting",
      "Responsive Glassmorphic UI",
      "Audit Trail & Logged Changes"
    ],
    techStack: ["React", "Node.js", "MySQL", "Tailwind CSS", "REST API"],
    challenges: "Building responsive table views for mobile devices without breaking complex layout data.",
    outcomes: "Simplified HR administrative tasks with unified employee record views.",
    githubLink: "https://github.com/Sudharsun12",
    demoLink: "https://github.com/Sudharsun12",
    badge: "Enterprise Tool",
    gradient: "from-blue-600/20 via-purple-900/40 to-slate-900"
  },
  {
    id: 8,
    title: "Auto Showroom Website",
    category: "Frontend",
    description: "Responsive automobile showroom website with elegant UI and enquiry functionality.",
    longDescription: "A sleek automotive display showcase featuring high-definition vehicle carousels, specification breakdowns, interactive filter tags, and customer test drive enquiry forms.",
    features: [
      "Interactive Vehicle Gallery & Feature Breakdown",
      "Responsive Grid Layout for Desktop, Tablet & Mobile",
      "Customer Test Drive Enquiry Form with Field Validation",
      "Modern Dark Modern Aesthetics with Glass Cards",
      "Bootstrap & Custom CSS Animations"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    challenges: "Optimizing image assets and layout responsiveness for rapid mobile load speeds.",
    outcomes: "Crafted a luxury visual experience tailored for automotive enthusiasts.",
    githubLink: "https://github.com/Sudharsun12",
    demoLink: "https://github.com/Sudharsun12",
    badge: "UI Showcase",
    gradient: "from-cyan-600/20 via-indigo-900/40 to-slate-900"
  },
  {
    id: 9,
    title: "Fish Disease Detection using Explainable AI",
    category: "Machine Learning",
    description: "Deep Learning research project for freshwater fish disease detection using Explainable Artificial Intelligence techniques.",
    longDescription: "A research project incorporating deep neural networks (ResNet50, DenseNet121, EfficientNet) to diagnose diseases in freshwater fish, paired with GradCAM and LIME explainability maps to provide transparent, interpretable visual diagnostics for aquaculture practitioners.",
    features: [
      "Comparative Deep Learning Models (ResNet50, DenseNet121, EfficientNet)",
      "Explainable AI (XAI) with GradCAM heatmap visualizations",
      "LIME localized feature attribution analysis",
      "High Diagnostic Accuracy for Freshwater Species",
      "Automated Image Preprocessing & Augmentation Pipelines"
    ],
    techStack: ["Python", "Deep Learning", "ResNet50", "DenseNet121", "EfficientNet", "GradCAM", "LIME"],
    challenges: "Generating consistent XAI heatmaps to explain decision boundaries of deep convolutional networks.",
    outcomes: "Achieved 96%+ accuracy and provided verifiable visual explanations for disease diagnoses.",
    githubLink: "https://github.com/Sudharsun12",
    demoLink: "https://github.com/Sudharsun12",
    badge: "AI Research",
    gradient: "from-fuchsia-600/20 via-pink-900/40 to-slate-900"
  }
];

export const achievements = [
  {
    id: "ach-1",
    title: "Software Engineer @ Stackly",
    description: "Selected to contribute as Software Engineer building core full-stack web products and REST API services.",
    icon: "FiBriefcase",
    date: "March 2026",
    highlight: "Career Growth"
  },
  {
    id: "ach-2",
    title: "Full-Stack Application Delivery",
    description: "Successfully designed and deployed multiple end-to-end full-stack applications with MySQL backend integration.",
    icon: "FiCheckCircle",
    date: "2024 - 2026",
    highlight: "Core Expertise"
  },
  {
    id: "ach-3",
    title: "RESTful Architecture Mastery",
    description: "Designed 20+ secure REST API endpoints with Postman automation, role-based access control, and clean JSON schemas.",
    icon: "FiCpu",
    date: "2025 - 2026",
    highlight: "API Design"
  },
  {
    id: "ach-4",
    title: "Collaborative Team Engineering",
    description: "Led and participated in cross-functional agile development sprints for key projects like the Library Management System.",
    icon: "FiUsers",
    date: "2025",
    highlight: "Teamwork"
  },
  {
    id: "ach-5",
    title: "Data Analytics Internship Success",
    description: "Completed data analyst internship at MANASIO Pvt. Ltd. automating business report pipelines in Python & SQL.",
    icon: "FiTrendingUp",
    date: "June - July 2024",
    highlight: "Data Engineering"
  },
  {
    id: "ach-6",
    title: "Explainable AI Research Publication",
    description: "Developed deep learning model comparison with XAI (GradCAM & LIME) for freshwater fish disease diagnostic clarity.",
    icon: "FiAward",
    date: "2024",
    highlight: "Research & Innovation"
  }
];

export const certifications = [
  {
    id: "cert-1",
    title: "HDCA (Honours Diploma in Computer Applications)",
    issuer: "Computer Education Institute",
    icon: "FiAward",
    tags: ["Programming", "Software Basics", "Database Systems"]
  },
  {
    id: "cert-2",
    title: "Data Analytics",
    issuer: "Professional Certification",
    icon: "FiBarChart2",
    tags: ["Python", "SQL", "Visualization", "Pandas"]
  },
  {
    id: "cert-3",
    title: "Cloud Computing Fundamentals",
    issuer: "Tech Certification",
    icon: "FiCloud",
    tags: ["AWS", "Cloud Architecture", "Deployment"]
  },
  {
    id: "cert-4",
    title: "Computer Networks & Security",
    issuer: "Academic Specialization",
    icon: "FiShield",
    tags: ["TCP/IP", "HTTP/REST", "Network Protocols"]
  }
];

export const currentlyLearning = [
  { name: "Docker & Containerization", icon: "FiBox", progress: 85 },
  { name: "AWS Cloud Infrastructure", icon: "FiCloud", progress: 75 },
  { name: "CI/CD Deployment Pipelines", icon: "FiGitCommit", progress: 80 },
  { name: "System Design & Architecture", icon: "FiCpu", progress: 78 },
  { name: "Advanced React & Next.js Patterns", icon: "FiLayers", progress: 90 },
  { name: "Microservices Backend Architecture", icon: "FiServer", progress: 82 }
];
