export const site = {
    name: "Justine Liwanag",
    role: "Frontend Developer",
    roles: ["Angular", "React", "Next.js", "TypeScript"],
    idNumber: "JL-0331",
    email: "justine.t.liwanag@gmail.com",
    phone: "+63 976 048 5926",
    phoneHref: "tel:+639760485926",
    cv: "/docs/Justine_Liwanag_CV.pdf",
    photo: "/images/profile/justine.jpg",
    photoCasual: "/images/profile/justine-casual.jpg",
    location: "Philippines",
    socials: {
        linkedin: "https://linkedin.com/in/justine-liwanag-b2250b25b",
        github: "https://github.com/LiwanagJustine",
        facebook: "https://www.facebook.com/justine.liwanag.795271",
    },
};

export const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
];

export type Project = {
    id: number;
    title: string;
    description: string;
    image: string | null;
    category: "react" | "angular" | "nextjs" | "webapp";
    technologies: string[];
    featured: boolean;
    liveUrl: string | null;
};

export const projects: Project[] = [
    {
        id: 7,
        title: "Simple Garden Inventory",
        description:
            "Full-stack business app for a garden-supply shop: products, materials, sales receipts, expenses and weekly payroll in one workspace, with reports and a live dashboard for revenue, net profit, stock value and low-stock alerts.",
        image: "/images/project/simplegarden.png",
        category: "angular",
        technologies: ["Angular", "TypeScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Supabase", "Vercel"],
        featured: true,
        liveUrl: null,
    },
    {
        id: 6,
        title: "DSU Ice Breaker Games",
        description:
            "A lightweight web app of party-style games for DSU ice breaker activities, easy to run during events and group sessions. Angular + TypeScript frontend, Tailwind CSS styling, Node.js backend support, Supabase (PostgreSQL) for data, deployed on Vercel.",
        image: "/images/project/icebreaker.png",
        category: "angular",
        technologies: ["Angular", "Tailwind CSS", "TypeScript", "Node.js", "Supabase", "PostgreSQL", "Vercel"],
        featured: true,
        liveUrl: "https://ice-breaker-games.vercel.app/",
    },
    {
        id: 1,
        title: "E-Commerce Dashboard",
        description:
            "Modern admin dashboard for an e-commerce platform with real-time analytics, inventory management, and order tracking.",
        image: "/images/project/plantshop.png",
        category: "nextjs",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Node.js", "JWT"],
        featured: true,
        liveUrl: null,
    },
    {
        id: 2,
        title: "Risk Management App",
        description:
            "A clean, responsive app to track, assess, and manage risks. User-first design with smooth UI and real-time data visualization for better decision-making.",
        image: null,
        category: "angular",
        technologies: ["Angular", "TypeScript", "Angular Material", "C# .NET", "Entity Framework", "PostgreSQL", "AWS", "Azure DevOps", "Jasmine", "Moq"],
        featured: true,
        liveUrl: null,
    },
    {
        id: 3,
        title: "Equity Management Tool",
        description:
            "Intuitive, responsive interfaces for a web-based equity management platform that lets HR and finance teams track, manage, and visualize employee equity plans with clarity.",
        image: null,
        category: "angular",
        technologies: ["Angular", "TypeScript", "Angular Material", "Node.js", "PostgreSQL"],
        featured: true,
        liveUrl: null,
    },
    {
        id: 5,
        title: "Portfolio - Next.js Version",
        description:
            "The upgraded version of my portfolio: Next.js for performance and SEO, smooth-scroll experience, and an EmailJS-powered contact form. Built with TypeScript and Tailwind.",
        image: "/images/project/porfolio.png",
        category: "nextjs",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "EmailJS"],
        featured: false,
        liveUrl: null,
    },
];

export const skillGroups = [
    {
        title: "Frontend",
        items: [
            "Angular", "React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3",
            "Tailwind CSS", "Angular Material", "Jasmine (unit testing)", "Responsive Design", "Accessibility",
        ],
    },
    {
        title: "Backend & Cloud",
        items: [
            "C# .NET", "Entity Framework", "Moq (unit testing)", "Node.js", "PostgreSQL", "Supabase", "REST APIs",
            "AWS API Gateway", "AWS Lambda Functions", "AWS S3 Buckets", "AWS CloudFront (CDN)",
        ],
    },
    {
        title: "DevOps & Tools",
        items: ["Azure DevOps (CI/CD)", "Git & GitHub", "VS Code", "Vite", "Vercel", "Postman", "Agile / Scrum"],
    },
    {
        title: "AI-Assisted Dev",
        items: ["GitHub Copilot", "Custom Copilot agents", "Amethyst Studio (AI Support agent)", "Claude / Claude Code", "Prompt & context design"],
    },
];

export const marqueeTech = [
    "Angular", "React", "Next.js", "TypeScript", "C# .NET", "Entity Framework", "AWS Lambda",
    "API Gateway", "S3", "CloudFront", "Azure DevOps", "CI/CD", "Jasmine", "Moq", "GitHub Copilot", "Claude",
    "Tailwind CSS", "Node.js", "PostgreSQL", "Supabase",
];

export const experience = [
    {
        company: "Accenture Philippines",
        project: "Risk Management Project",
        role: "Frontend Developer · Development Lead",
        period: "Nov 2024 — Present",
        current: true,
        points: [
            "Led development from Oct 2025, providing technical direction and task prioritization, and collaborating with the Scrum Master on sprint planning.",
            "Mentored new developers through knowledge-transfer (KT) sessions, sharing insight on the codebase and architecture, and conducted code reviews.",
            "Built responsive Angular interfaces and optimized UI performance and data visualization.",
            "Developed full-stack features with C#.NET, Entity Framework, PostgreSQL and AWS (API Gateway, Lambda), shipped through Azure DevOps CI/CD.",
            "Wrote unit tests with Jasmine (Angular) and Moq (.NET).",
            "Built an AI agent in Amethyst Studio and integrated it into the app as AI Support.",
        ],
        stack: ["Angular", "C#.NET", "Entity Framework", "PostgreSQL", "AWS", "Azure DevOps"],
    },
    {
        company: "Accenture Philippines",
        project: "Equity Management Project",
        role: "Frontend Developer · Backend Developer",
        period: "Oct 2023 — Nov 2024",
        current: false,
        points: [
            "Built scalable UI components with Angular, TypeScript and Angular Material for employee equity management workflows.",
            "Integrated the frontend with Node.js APIs and PostgreSQL for seamless, secure data handling.",
            "Improved responsiveness and usability through optimized component design and API integration.",
            "Collaborated in an Agile team to deliver features aligned with business and user requirements.",
        ],
        stack: ["Angular", "TypeScript", "Angular Material", "Node.js", "PostgreSQL"],
    },
];

export const education = {
    school: "Bulacan State University",
    degree: "BS in Information Technology",
    period: "2019 — 2023",
    note: "Web Development, Database Systems, Software Engineering",
};
