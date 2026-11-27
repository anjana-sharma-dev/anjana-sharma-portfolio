export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  github?: string;
  featured?: boolean;
}

export const portfolioData = {
  name: "Anjana Sharma",
  initials: "AS",
  headline: "Python Backend Developer | FastAPI | PostgreSQL | Redis",
  experienceYears: "3.5+ Years Experience",
  location: "Ahmedabad, India",
  email: "sharma.anjana1021@gmail.com",
  phone: "+91-8462957106",
  availability: "Open to Backend & Full-Stack Opportunities",
  summary:
    "Backend & Full-Stack Developer with 3.5+ years of production experience building scalable web applications and REST APIs with Ruby on Rails, PostgreSQL, Sidekiq, and AWS. Also building production-style Python backend services—including a full-stack Team Task Tracker powered by FastAPI, SQLAlchemy, Redis, Celery/RQ, and Docker.",
  socials: {
    github: "https://github.com/anjana-sharma-dev",
    linkedin: "https://www.linkedin.com/in/anjana-sharma-",
    email: "mailto:sharma.anjana1021@gmail.com",
  },
  // Add "/Anjana_Sharma_Resume.pdf" (after placing the PDF in public/) or a Google Drive link to show the Resume button
  resumeUrl: "https://drive.google.com/file/d/1DLNwImbiTlvBoXz509TNSf3fPxEUOecr/view?usp=drive_link",
  highlights: [
    { value: "3.5+ Yrs", label: "Backend & Full-Stack Experience" },
    { value: "~80%", label: "Faster Page Loads (N+1 & Pagination)" },
    { value: "5+", label: "Production APIs & Web Apps" },
  ],
  skills: [
    {
      title: "Languages",
      items: ["Python", "SQL", "Ruby", "JavaScript"],
    },
    {
      title: "Backend & APIs",
      items: [
        "FastAPI",
        "SQLAlchemy",
        "Pydantic",
        "Alembic",
        "REST APIs",
        "JWT Authentication",
        "Ruby on Rails",
      ],
    },
    {
      title: "Databases & Caching",
      items: ["PostgreSQL", "Redis", "Database Design", "Query Optimization"],
    },
    {
      title: "AI & GenAI",
      items: ["AI & Generative AI Fundamentals", "Prompting"],
    },
    {
      title: "Background Jobs",
      items: ["Celery", "RQ (Redis Queue)", "Sidekiq"],
    },
    {
      title: "Frontend",
      items: ["React.js", "Next.js", "Tailwind CSS", "Hotwire", "Stimulus", "Bootstrap"],
    },
    {
      title: "Auth, Payments & APIs",
      items: [
        "AWS Cognito",
        "Stripe",
        "Postmark API",
        "Geolocation APIs",
        "Devise",
      ],
    },
    {
      title: "DevOps, Cloud & Logging",
      items: [
        "Docker",
        "Docker Compose",
        "AWS",
        "Heroku",
        "GitHub Actions (CI/CD)",
        "Sentry",
        "Logging Tools",
        "Linux",
      ],
    },
    {
      title: "Version Control & Tools",
      items: [
        "Git",
        "GitHub",
        "Jira",
        "VS Code",
        "Sublime Text",
        "Keka HRMS",
      ],
    },
    {
      title: "Engineering Practices",
      items: ["MVC", "Active Record", "RBAC", "RSpec / Pytest", "Agile / Scrum"],
    },
  ] as SkillCategory[],
  experience: [
    {
      company: "BrainerHub Solutions",
      role: "Software Developer (ROR) – Python Dept",
      location: "Ahmedabad",
      period: "Aug 2026 – Present",
      current: true,
      highlights: [
        "Assigned to the Python department; completed hands-on training in Python, SQL/PostgreSQL, FastAPI, Docker, and Redis.",
        "Built a full-stack task management application using FastAPI, PostgreSQL, Redis, and React.",
        "Managed database schema migrations with Alembic and containerized services using Docker Compose.",
      ],
    },
    {
      company: "Vrinsoft Experience Technology",
      role: "Software Developer",
      location: "Ahmedabad",
      period: "Aug 2025 – Mar 2026",
      highlights: [
        "Integrated AWS Cognito for authentication, replacing Rails-based user management and improving application security and scalability.",
        "Managed staging and production environments with GitHub Actions CI/CD pipelines, Sentry, and AWS logs for automated deployment and proactive issue detection.",
        "Identified and resolved N+1 query issues by implementing pagination, reducing page load time from 7–8 seconds to 1–1.5 seconds (~80% improvement), and resolved critical production issues.",
      ],
    },
    {
      company: "SR Next",
      role: "Software Developer",
      location: "Indore",
      period: "Dec 2024 – July 2025",
      highlights: [
        "Delivered end-to-end full-stack features using Ruby on Rails and React.js.",
        "Wrote RSpec test cases to improve code quality and catch regressions before production.",
      ],
    },
    {
      company: "Backbenches Technologies",
      role: "Software Developer",
      location: "Indore",
      period: "Sep 2022 – Nov 2024",
      highlights: [
        "Progressed from Junior Developer to independently handling backend feature development using Ruby on Rails.",
        "Developed scalable backend features and implemented CRUD operations using Ruby on Rails and PostgreSQL.",
        "Integrated third-party APIs and implemented background job processing using Sidekiq & Redis.",
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      title: "Team Task Tracker",
      subtitle: "Personal Project · Full-Stack Task Management App",
      description:
        "Production-style task management platform with role-based permissions, Redis caching, rate limiting, and asynchronous worker notifications.",
      highlights: [
        "Built REST APIs for users, projects, tasks, and comments using FastAPI & SQLAlchemy with Alembic migrations.",
        "Implemented JWT authentication (bcrypt hashing) with permission checks for project owners, creators, and assignees.",
        "Used Redis for project-list caching with invalidation, login rate limiting (HTTP 429), and token blacklisting on logout.",
        "Offloaded assignment notifications to RQ & Celery workers; containerized all services with Docker Compose.",
      ],
      tags: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "RQ", "React", "Docker"],
      github: "https://github.com/anjana-sharma-dev/task-tracker",
      featured: true,
    },
    {
      title: "Tyrenet UK",
      subtitle: "Customer-Facing Mobile Tyre Fitting Platform",
      description:
        "Roadside tyre replacement platform across the UK with real-time supplier inventory sync, geolocation dispatching, and Stripe payments.",
      highlights: [
        "Developed core features for tyre specification input, geolocation-based matching, and fitter dispatching in Ruby on Rails.",
        "Integrated third-party APIs for real-time tyre availability and supplier inventory synchronization.",
        "Implemented cash and non-cash job workflows with Stripe pre-authorization payments and push notifications.",
      ],
      tags: ["Ruby on Rails", "PostgreSQL", "Stripe", "Geolocation APIs", "Push Notifications"],
      featured: true,
    },
    {
      title: "Mailcoaster",
      subtitle: "Email Marketing & Campaign Platform",
      description:
        "Scalable email marketing platform for creating templates, scheduling bulk campaigns, and tracking SMTP delivery asynchronously.",
      highlights: [
        "Developed campaign and template management using Ruby on Rails, Hotwire, and Stimulus.",
        "Implemented bulk email sending, campaign scheduling, and SMTP tracking.",
        "Used Sidekiq and Redis for reliable asynchronous email queue processing.",
      ],
      tags: ["Ruby on Rails", "Sidekiq", "Redis", "Hotwire", "Stimulus", "SMTP"],
      github: "https://github.com/anjana-sharma-dev/mailcoaster",
      featured: true,
    },
    {
      title: "EDC Forge",
      subtitle: "CRM & Workflow Management Tool",
      description:
        "CRM platform enabling small-scale organizations to manage projects, companies, contacts, tasks, notes, and Kanban boards.",
      highlights: [
        "Implemented complex data relationships, validations, and business logic using Ruby on Rails.",
        "Built responsive user interfaces using React and Bootstrap.",
        "Applied Ruby meta-programming for flexible models and reusable forms, plus retention reporting.",
      ],
      tags: ["Ruby on Rails", "React", "Bootstrap", "PostgreSQL"],
    },
    {
      title: "IDEO (Spec India)",
      subtitle: "Project Portfolio Manager",
      description:
        "Web application enabling individuals to securely store, manage, and share their projects online.",
      highlights: [
        "Built Rails-based project portfolio management features including CRUD operations and third-party API integrations.",
      ],
      tags: ["Ruby on Rails", "REST APIs", "PostgreSQL"],
    },
  ] as ProjectItem[],
  education: {
    degree: "B.Tech – Computer Science",
    institution: "Bansal Institute of Science and Technology",
    location: "Bhopal, India",
    period: "2019 – 2023",
  },
};
