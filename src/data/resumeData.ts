export type SkillGroup = {
  category: string;
  items: string[];
};

export type Experience = {
  role: string;
  company: string;
  context: string;
  location: string;
  period: string;
  achievements: string[];
};

export type Project = {
  name: string;
  stack: string[];
  description: string;
  impact: string;
  links: {
    live: string;
  };
};

export const resumeData = {
  fullName: "Amit Kumar",
  title: "Software Engineer - Frontend",
  roles: [
    "React.js / React Engineer",
    "TypeScript UI Engineer",
    "Frontend Architecture Specialist",
    "Real-Time Web App Builder",
  ],
  location: "Bengaluru, India",
  contact: {
    email: "amitkr2523@gmail.com",
    phone: "+91-9119216042",
    github: "https://github.com/amit2523kr",
    linkedin: "https://www.linkedin.com/in/amit-kumar-1827a9216/",
  },
  summary:
    "Frontend Software Engineer with 3 years of professional experience building production web applications with React, TypeScript, JavaScript, Angular, Redux and NgRx. Owns frontend architecture and delivery for B2B SaaS recruitment products, with strong experience in reusable component systems, real-time browser workflows, REST API integration, performance optimization, automated testing and production debugging.",
  strengths: [
    "Frontend architecture for React and Angular SaaS products",
    "Reusable component libraries and scalable UI systems",
    "Real-time WebRTC and WebSocket session experiences",
    "Performance tuning with Core Web Vitals and Lighthouse",
    "Cross-functional delivery across product, UX, backend and QA",
  ],
  skills: [
    {
      category: "Frontend",
      items: [
        "React.js",
        "React",
        "Angular",
        "TypeScript",
        "JavaScript ES6+",
        "HTML5",
        "CSS3",
        "Responsive Design",
        "Cross-Browser Development",
      ],
    },
    {
      category: "React Ecosystem",
      items: [
        "React Hooks",
        "Custom Hooks",
        "Redux",
        "State Management",
        "Component Composition",
        "Error Boundaries",
      ],
    },
    {
      category: "Architecture",
      items: [
        "Component-Based Architecture",
        "Reusable Component Libraries",
        "Adapter Pattern",
        "Singleton Pattern",
        "Modular Architecture",
      ],
    },
    {
      category: "Performance",
      items: [
        "Core Web Vitals",
        "Lighthouse",
        "Memoization",
        "List Virtualization",
        "Lazy Loading",
        "Code Splitting",
        "Webpack",
        "Vite",
      ],
    },
    {
      category: "Backend & APIs",
      items: [
        "REST APIs",
        "RESTful API Design",
        "Node.js",
        "Express.js",
        "JWT Authentication",
        "MongoDB",
        "MySQL",
      ],
    },
    {
      category: "Tools & Testing",
      items: [
        "Jest",
        "React Testing Library",
        "Git",
        "GitHub",
        "JIRA",
        "Kibana",
        "Agile",
        "Scrum",
        "Code Review",
      ],
    },
    {
      category: "Real-Time Web",
      items: [
        "WebRTC",
        "WebSocket Communication",
        "Real-Time Session Management",
        "Browser APIs",
      ],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      role: "Frontend Engineer",
      company: "Galent",
      context: "AI-Powered Recruitment & Interview Platform (B2B SaaS)",
      location: "Bengaluru",
      period: "Feb 2025 - Present",
      achievements: [
        "Owns frontend architecture, UI engineering and end-to-end feature delivery across Taptic (React, TypeScript, Redux) and Nova (Angular, TypeScript, NgRx), supporting 1,000+ interviews each month.",
        "Architected a shared 40+ component library for scheduling, candidate workflows, dashboards and real-time interview experiences.",
        "Established an Adapter-based integration layer to normalize API and state-management differences between React and Angular products.",
        "Engineered reusable custom hooks and Singleton-based session/WebSocket managers, reducing duplicated feature logic by approximately 25%.",
        "Hardened live video and code-editor interfaces with Error Boundaries, contributing to an estimated 30% reduction in full-page crash reports.",
        "Optimized Core Web Vitals with memoization, list virtualization, pagination, route-level code splitting and lazy loading, achieving 90+ Lighthouse scores.",
        "Integrated 20+ REST APIs with Redux/NgRx and authored selected Express.js backend endpoints.",
        "Spearheaded 10 production feature launches with product, UX, backend and QA stakeholders.",
      ],
    },
    {
      role: "Junior Frontend Engineer",
      company: "Cognizant Technology Solutions",
      context: "Client: Verizon",
      location: "Bengaluru",
      period: "Sep 2023 - Feb 2025",
      achievements: [
        "Resolved 50+ production defects across Verizon's consumer web platform.",
        "Shipped 15 responsive, cross-browser React features for high-traffic desktop and mobile experiences.",
        "Authored Jest and React Testing Library suites reaching approximately 80% coverage on new features.",
        "Collaborated in Agile/Scrum sprints across UX, backend, QA and product teams, contributing to reviews, release validation and production support.",
      ],
    },
    {
      role: "MERN Stack Intern",
      company: "Cognizant Technology Solutions",
      context: "Full-stack training and delivery",
      location: "Bengaluru",
      period: "Jan 2023 - Jun 2023",
      achievements: [
        "Created full-stack modules with MongoDB, Express.js, React.js and Node.js for CRUD workflows, JWT authentication and REST API integration.",
        "Ranked in the top 5% of 500+ national interns with an 88% assessment score covering data structures, algorithms and full-stack development.",
      ],
    },
  ] satisfies Experience[],
  projects: [
    {
      name: "Voyager",
      stack: ["React.js", "Node.js", "REST APIs", "CSS3"],
      description:
        "Full-stack travel booking platform with package filtering, responsive booking flows and optimized component rendering.",
      impact:
        "Applied memoization and component-level code splitting to improve loading and rendering performance.",
      links: {
        live: "https://travel-around-h93b.vercel.app/",
      },
    },
    {
      name: "COVID-19 Speech Detection System",
      stack: ["Python", "Scikit-learn", "Audio Features", "Machine Learning"],
      description:
        "Machine-learning pipeline for COVID-19 detection from speech using perceptual audio features across five classifiers.",
      impact:
        "Achieved 97.55% accuracy using the GAM classifier and published at ICIICC 2022, Springer.",
      links: {
        live: "https://link.springer.com/chapter/10.1007/978-3-031-23233-6_30",
      },
    },
    {
      name: "Real-Time Interview Console",
      stack: ["React", "TypeScript", "WebRTC", "WebSocket", "Redux"],
      description:
        "Portfolio case-study placeholder based on production experience with live video, code-editor and session-management interfaces.",
      impact:
        "Designed for resilient real-time workflows with reusable hooks, Error Boundaries and session managers.",
      links: {
        live: "",
      },
    },
  ] satisfies Project[],
  education: {
    degree: "B.Tech - Electronics & Telecommunication Engineering",
    institution: "CV Raman Global University",
    period: "2019 - 2023",
    result: "CGPA: 8.86/10",
  },
  certifications: [
    "AWS Certified Cloud Practitioner",
    "React.js - Udemy",
    "Node.js - Udemy",
    "Angular - Udemy",
  ],
} as const;

export type ResumeData = typeof resumeData;
