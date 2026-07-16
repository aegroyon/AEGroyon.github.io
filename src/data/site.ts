export type Project = {
  name: string;
  fullName?: string;
  slug: string;
  href: string;
  category: string;
  description: string;
  role: string;
  team: string;
  duration: string;
  platform: string;
  technologies: string[];
  outcome: string;
  repositoryUrl?: string;
  sourceUrl?: string;
};

export const siteContent = {
  name: 'Adriel Groyon',
  visualDirection: 'Warm Systems Atelier',
  canonicalUrl: 'https://aegroyon.github.io',
  seo: {
    title: 'Adriel Groyon — Full-stack Developer & Systems Analyst',
    description:
      'Adriel Groyon is a full-stack developer and systems analyst building practical software across web, mobile, UI/UX, systems, and applied AI.',
  },
  introduction: {
    eyebrow: 'Full-stack development · Systems analysis · Applied AI',
    headline:
      'Full-stack developer and systems analyst building practical software across web, mobile, and AI.',
    body:
      'I turn requirements, workflows, and technical constraints into software that people can understand and use. My work spans web systems, mobile and wearable experiences, UI/UX, and carefully scoped applications of AI.',
  },
  capabilities: [
    'Full-stack web development',
    'Systems analysis',
    'Mobile and wearable development',
    'UI/UX and interaction design',
    'Applied AI integration',
  ],
  projects: [
    {
      name: 'QRAP',
      slug: 'qrap',
      href: '/practicum/',
      category: 'Practicum · Enterprise web system',
      description:
        'A role-based quality reporting and analysis system developed during a 480-hour systems analyst internship.',
      role: 'System Analyst Intern',
      team: 'Intern development team lead and primary contributor',
      duration: 'April–July 2026 · 480 hours',
      platform: 'Web application, worker service, and SQL Server',
      technologies: ['ASP.NET Core', 'C#', '.NET 9', 'SQL Server', 'Bootstrap'],
      outcome: 'Progressed from requirements and prototyping through implementation, validation, deployment, and handover.',
    },
    {
      name: 'Kusho’',
      fullName:
        'Kusho’: A Smartwatch-based Air Writing Gesture Assistive System for Early Learners via Hybrid Deep Learning Technique',
      slug: 'kusho',
      href: '/work/kusho/',
      category: 'Thesis · Mobile + wearable',
      description:
        'A smartwatch-to-mobile air-writing learning workflow designed for early learners working with English alphabets and CVC words.',
      role: 'Full-stack developer · Co-founder',
      team: 'Four-member JojiTech team',
      duration: 'Approximately one year',
      platform: 'Android phone and Samsung Galaxy smartwatch',
      technologies: ['Kotlin', 'Jetpack Compose', 'Wear OS', 'TensorFlow Lite', 'Room'],
      outcome: 'Defended thesis; currently undergoing minor revisions.',
      repositoryUrl: 'https://github.com/aegroyon/Kusho',
    },
    {
      name: 'Airphabets',
      slug: 'airphabets',
      href: '/work/airphabets/',
      category: 'Hackathon · Mobile + wearable',
      description:
        'A mobile-and-smartwatch learning experience built around motion-based reading and writing activities.',
      role: 'Full-stack developer · Core application functions',
      team: 'Four-member JojiTech team',
      duration: 'Approximately one year',
      platform: 'Android phone and Samsung Galaxy smartwatch',
      technologies: ['Kotlin', 'Jetpack Compose', 'Wear OS', 'TensorFlow Lite', 'Room'],
      outcome: 'Selected among the Top 16 teams in the ASEAN AI Hackathon 2026.',
      repositoryUrl: 'https://github.com/aegroyon/ASEAN-Airphabets',
      sourceUrl: 'https://www.facebook.com/share/1E7FyiAwxL/',
    },
    {
      name: 'Tala',
      slug: 'tala',
      href: '/work/tala/',
      category: '24-hour Innolympics hackathon · Web mobile experience',
      description:
        'An AI-assisted emotional-reflection application designed to offer encouraging, non-diagnostic feedback.',
      role: 'Full-stack developer · Core application functions',
      team: 'Four-member JojiTech team',
      duration: '24-hour hackathon',
      platform: 'Mobile-first progressive web application',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'LangGraph', 'Postgres'],
      outcome: 'Working hackathon prototype with explicit supportive-feedback and crisis-response boundaries.',
      repositoryUrl: 'https://github.com/grgttdln/Innolympics-App',
    },
  ] satisfies Project[],
  earlierWork: [
    {
      name: 'HCI Escapes',
      description:
        'An interactive mystery-game prototype created with a group to teach UI/UX concepts to experienced and inexperienced players.',
      technology: 'UI/UX prototype · Academic group project',
      image: 'hci-escapes',
    },
    {
      name: "Night’s Light",
      description:
        'A functional role-playing game created with a group while applying object-oriented programming principles.',
      technology: 'C# · Object-oriented programming',
      image: 'nights-light',
    },
    {
      name: 'Slime Wanderers',
      description:
        'A typing game created in ninth grade and selected by a teacher for presentation during a school event.',
      technology: 'HTML · CSS · JavaScript',
      image: 'slime-wanderers',
    },
    {
      name: 'Simple Enrollment System',
      description: 'An earlier systems project retained in the portfolio record.',
      technology: 'Earlier academic work',
      image: null,
    },
  ],
  practicum: {
    role: 'System Analyst Intern',
    contribution:
      'Intern development team lead and primary contributor under supervisor and stakeholder guidance.',
    organization: 'OPTODEV, Inc.',
    department: 'IT Department',
    period: 'April 20–July 20, 2026',
    hours: '480 hours',
    reportUrl: '/documents/adriel-groyon-practicum-narrative-report.pdf',
  },
  resume: {
    url: '/documents/adriel-groyon-resume.pdf',
  },
  contact: {
    email: 'adrielgroyon@gmail.com',
    emailUrl: 'mailto:adrielgroyon@gmail.com',
    phoneUrl: 'tel:+639498233220',
    linkedinUrl: 'https://www.linkedin.com/in/adriel-groyon',
    githubUrl: 'https://github.com/aegroyon',
  },
} as const;
