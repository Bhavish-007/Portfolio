export type ProjectCategory = 'All' | 'AI & Data' | 'Java & DSA' | 'Concepts';

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  kind: 'github' | 'linkedin' | 'email';
}

export interface ProjectItem {
  id: string;
  title: string;
  domain: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortDescription: string;
  overview: string;
  focusAreas: string[];
  technologies: string[];
  /** Optional external links — intentionally omitted unless supplied by owner */
  repoUrl?: string;
  demoUrl?: string;
  /** Optional generated image path or custom visual identifier */
  imageUrl?: string;
  imageAlt?: string;
  customVisual?: 'skillbarter' | 'student-mgmt';
  featured?: boolean;
  /** Explicit factual note shown when external links/metrics are not published */
  availabilityNote: string;
}

export interface SkillGroup {
  id: 'programming' | 'interests' | 'game-dev';
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  year?: string;
  highlight: string;
  summary: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  description: string;
}

export interface PortfolioData {
  profile: {
    fullName: string;
    shortBrand: string;
    roles: string[];
    location: string;
    email: string;
    /** Replace with a real photo path (e.g. "/profile.jpg" or an imported asset) */
    photoUrl: string;
    photoAlt: string;
    heroLead: string;
    aboutParagraphs: string[];
    focusPillars: {
      title: string;
      description: string;
    }[];
  };
  resume: {
    /** Set enabled: true and provide a valid url to show the Download Resume button */
    enabled: boolean;
    url: string;
    label: string;
  };
  navigation: {
    label: string;
    href: string;
  }[];
  socialLinks: SocialLink[];
  highlights: {
    label: string;
    value: string;
  }[];
  education: {
    institution: string;
    degree: string;
    period: string;
    location: string;
    courseworkFocus: string[];
  };
  skillGroups: SkillGroup[];
  projectCategories: ProjectCategory[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
}

export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: 'Bachu Bhavish Chandra Keerthan',
    shortBrand: 'Bachu Bhavish',
    roles: [
      'Software Developer',
      'AI & Data Science Enthusiast',
      'Game Development Enthusiast',
    ],
    location: 'Hyderabad, India',
    email: 'bachubhavish07@gmail.com',
    photoUrl: '',
    photoAlt: 'Portrait of Bachu Bhavish Chandra Keerthan',
    heroLead:
      'Computer Science (Data Science) undergraduate building structured software systems, algorithmic tools, and AI-driven product ideas.',
    aboutParagraphs: [
      'I am a B.Tech Computer Science (Data Science) student at CMR Institute of Technology (2025–2029) based in Hyderabad, India. My work centers on translating real-world problems into clean software architecture, strong data structures, and applied machine learning.',
      'Beyond core programming, I actively explore game development in Unreal Engine and entrepreneurial product design—focusing on how thoughtful engineering can simplify everyday workflows in compliance, agriculture, education, and campus operations.',
    ],
    focusPillars: [
      {
        title: 'Problem Solving & DSA',
        description: 'Practicing algorithmic reasoning, graph traversal, and structured Java and Python implementations.',
      },
      {
        title: 'Applied AI & Data',
        description: 'Designing practical workflows that pair structured data processing with intelligent assistance.',
      },
      {
        title: 'Game Development',
        description: 'Exploring interactive worlds, gameplay logic, and real-time systems using Unreal Engine.',
      },
      {
        title: 'Entrepreneurship',
        description: 'Turning hackathon problem statements and everyday friction points into focused product concepts.',
      },
    ],
  },
  resume: {
    enabled: false,
    url: '',
    label: 'Download Resume',
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ],
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/Bhavish-007',
      handle: 'github.com/Bhavish-007',
      kind: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/bhavish07/',
      handle: 'linkedin.com/in/bhavish07',
      kind: 'linkedin',
    },
    {
      label: 'Email',
      href: 'mailto:bachubhavish07@gmail.com',
      handle: 'bachubhavish07@gmail.com',
      kind: 'email',
    },
  ],
  highlights: [
    { label: 'Education', value: 'B.Tech CSE (Data Science), 2025–2029' },
    { label: 'Institution', value: 'CMRIT, Hyderabad' },
    { label: 'Smart India Hackathon 2026', value: 'Top 10 of 170 internal teams' },
    { label: 'Smart Interviews DSA', value: 'Rank 95 · Batch 43' },
  ],
  education: {
    institution: 'CMR Institute of Technology',
    degree: 'B.Tech in Computer Science & Engineering (Data Science)',
    period: '2025–2029',
    location: 'Hyderabad, India',
    courseworkFocus: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Systems & SQL',
      'Graph Algorithms',
      'Foundations of AI & Data Science',
    ],
  },
  skillGroups: [
    {
      id: 'programming',
      title: 'Programming & Technical Skills',
      subtitle: 'Core languages, computer science fundamentals, and analytical tooling.',
      items: [
        { name: 'Python', detail: 'Algorithmic scripting, graph analysis, and data-oriented workflows' },
        { name: 'Java', detail: 'Object-oriented systems, scheduling logic, and data structures' },
        { name: 'C', detail: 'Foundational procedural programming and memory concepts' },
        { name: 'C++', detail: 'Problem-solving fundamentals and performance-minded logic' },
        { name: 'SQL', detail: 'Relational schema design, querying, and structured record management' },
        { name: 'Data Structures & Algorithms', detail: 'Problem solving, complexity analysis, and priority-based structures' },
        { name: 'Object-Oriented Programming', detail: 'Modular class design, encapsulation, and maintainable Java architecture' },
      ],
    },
    {
      id: 'game-dev',
      title: 'Game Development',
      subtitle: 'Real-time 3D creation, visual scripting, and interactive design.',
      items: [
        { name: 'Unreal Engine', detail: 'Real-time 3D engine for building worlds, scenes, and gameplay systems' },
        { name: 'Blueprint Visual Scripting', detail: 'Node-based gameplay logic, events, and interactive system prototyping' },
        { name: 'Game Development Fundamentals', detail: 'Core mechanics, level flow, player feedback, and scene structure' },
        { name: 'Interactive 3D Experiences', detail: 'Spatial environments, lighting, and responsive user interaction' },
      ],
    },
    {
      id: 'interests',
      title: 'Areas of Interest',
      subtitle: 'Domains I actively explore across coursework, hackathons, and independent learning.',
      items: [
        { name: 'AI & Machine Learning', detail: 'Practical applications for inspection, decision support, and collaborative learning' },
        { name: 'Unreal Engine', detail: 'Real-time 3D environments, interactive design, and game development' },
        { name: 'Software Architecture', detail: 'Designing clean, understandable workflows for real-world domains' },
        { name: 'Entrepreneurship', detail: 'Scoping user-centered product ideas from hackathons and daily campus needs' },
      ],
    },
  ],
  projectCategories: ['All', 'AI & Data', 'Java & DSA', 'Concepts'],
  projects: [
    {
      id: 'scanright',
      title: 'ScanRight',
      domain: 'AI & Legal Metrology',
      category: 'AI & Data',
      featured: true,
      shortDescription:
        'An AI and legal metrology concept focused on examining packaged product declarations against compliance expectations.',
      overview:
        'ScanRight explores how intelligent scanning workflows can assist with legal metrology checks on consumer packaging. Instead of relying solely on manual inspection of mandatory label declarations, the project examines structured extraction and verification flows tailored to compliance standards.',
      focusAreas: [
        'Identifying mandatory packaging declarations relevant to legal metrology',
        'Structuring AI-assisted inspection workflows to reduce manual review friction',
        'Presenting clear compliance-oriented checks for stakeholders',
      ],
      technologies: ['AI Concepts', 'Legal Metrology', 'Python'],
      imageUrl: '/src/assets/images/project_scanright_1798619863995.jpg',
      imageAlt: 'Minimalist dark retail packaging boxes illuminated by a thin electric blue optical scanning line',
      availabilityNote: 'Project repository and live demo links are not publicly attached yet.',
    },
    {
      id: 'smartprocure',
      title: 'SmartProcure',
      domain: 'Smart Agriculture',
      category: 'AI & Data',
      shortDescription:
        'A smart agriculture procurement concept designed around more organized sourcing and data-informed coordination.',
      overview:
        'SmartProcure addresses the coordination challenges within agricultural procurement by conceptualizing a structured digital workflow. It focuses on organizing supply-side details, improving visibility between participants, and enabling cleaner procurement decisions.',
      focusAreas: [
        'Structuring agricultural produce and procurement requirement details',
        'Reducing fragmentation in sourcing and coordination steps',
        'Designing a clear foundation for data-informed decision making',
      ],
      technologies: ['Smart Agriculture', 'AI & Data Concepts'],
      imageUrl: '/src/assets/images/project_smartprocure_1798619865568.jpg',
      imageAlt: 'Minimalist aerial twilight view of geometric terraced agricultural fields',
      availabilityNote: 'Project repository and live demo links are not publicly attached yet.',
    },
    {
      id: 'social-network-graph-analyzer',
      title: 'Social Network Graph Analyzer',
      domain: 'Python & Graph Algorithms',
      category: 'Java & DSA',
      shortDescription:
        'A Python project applying graph algorithms to model relationships and analyze connectivity across a social network.',
      overview:
        'Social Network Graph Analyzer represents users and connections as vertices and edges, applying core graph theory concepts to study network structure. It serves as a practical bridge between theoretical graph algorithms and real-world relational analysis.',
      focusAreas: [
        'Modeling entities and relationships with graph data structures in Python',
        'Applying traversal and connectivity algorithms to inspect network paths',
        'Translating algorithmic outputs into clear structural insights',
      ],
      technologies: ['Python', 'Graph Algorithms', 'DSA'],
      imageUrl: '/src/assets/images/project_graph_analyzer_1798619865073.jpg',
      imageAlt: 'Abstract glass and metal sculpture representing connected network graph nodes',
      availabilityNote: 'Project repository and live demo links are not publicly attached yet.',
    },
    {
      id: 'smart-task-scheduler',
      title: 'Smart Task Scheduler',
      domain: 'Java & DSA',
      category: 'Java & DSA',
      shortDescription:
        'A Java task-scheduling project built on data structures and algorithmic prioritization for orderly task execution.',
      overview:
        'Smart Task Scheduler uses core Java programming and data structures to organize, prioritize, and schedule pending tasks cleanly. It emphasizes structured algorithmic logic over ad-hoc task lists.',
      focusAreas: [
        'Representing tasks and priorities with clean object-oriented design in Java',
        'Applying DSA principles to order and manage execution queues',
        'Keeping scheduling logic modular, readable, and easy to extend',
      ],
      technologies: ['Java', 'DSA', 'OOP'],
      imageUrl: '/src/assets/images/project_task_scheduler_1798619866934.jpg',
      imageAlt: 'Isometric architectural render of stacked frosted glass and cobalt acrylic priority tiers',
      availabilityNote: 'Project repository and live demo links are not publicly attached yet.',
    },
    {
      id: 'campus-orbit',
      title: 'CampusOrbit',
      domain: 'Campus Management Concept',
      category: 'Concepts',
      shortDescription:
        'A unified campus management concept focused on streamlining student and administrative workflows.',
      overview:
        'CampusOrbit is a product concept exploring how day-to-day campus interactions—academic updates, scheduling, and institutional coordination—can be brought into a single coherent experience for students and staff.',
      focusAreas: [
        'Mapping common student and campus coordination workflows',
        'Designing a calm, structured information hierarchy for academic users',
        'Exploring modular architecture for future institutional features',
      ],
      technologies: ['Product Concept', 'System Design'],
      imageUrl: '/src/assets/images/project_campus_orbit_1798619867120.jpg',
      imageAlt: 'Contemporary minimalist university courtyard atrium at dusk',
      availabilityNote: 'Concept documentation only — repository and demo links are not attached.',
    },
    {
      id: 'skillbarter',
      title: 'SkillBarter',
      domain: 'AI Collaborative Learning Concept',
      category: 'Concepts',
      shortDescription:
        'An AI collaborative learning concept connecting peers to exchange complementary technical and creative skills.',
      overview:
        'SkillBarter envisions peer-to-peer learning built around mutual skill exchange. Instead of one-way consumption, learners offer strengths they already have while being paired with collaborators who can help them grow in complementary areas.',
      focusAreas: [
        'Framing mutual skill-exchange flows between student peers',
        'Exploring AI-assisted matching concepts based on learning goals',
        'Encouraging active, collaborative problem-solving communities',
      ],
      technologies: ['Product Concept', 'AI Concepts', 'Collaborative Learning'],
      customVisual: 'skillbarter',
      availabilityNote: 'Concept documentation only — repository and demo links are not attached.',
    },
    {
      id: 'student-management-system',
      title: 'Student Management System',
      domain: 'Java',
      category: 'Java & DSA',
      shortDescription:
        'A Java-based student record system applying object-oriented programming to organize and manage academic data.',
      overview:
        'The Student Management System applies foundational Java and object-oriented principles to maintain student records in a structured format. It focuses on clear data modeling, modular responsibilities, and predictable record operations.',
      focusAreas: [
        'Applying OOP encapsulation and class design in Java',
        'Organizing core student record creation, retrieval, and update flows',
        'Building clean, readable code structured around real academic entities',
      ],
      technologies: ['Java', 'OOP'],
      customVisual: 'student-mgmt',
      availabilityNote: 'Project repository and live demo links are not publicly attached yet.',
    },
  ],
  achievements: [
    {
      id: 'sih-2026',
      title: 'Smart India Hackathon 2026',
      organization: 'CMR Institute of Technology Internal Hackathon',
      year: '2026',
      highlight: 'Top 10 out of 170 teams',
      summary:
        'Placed in the Top 10 among 170 participating teams in the CMRIT internal hackathon selection round.',
    },
    {
      id: 'adobe-2026',
      title: 'Adobe University Hackathon 2026',
      organization: 'Adobe',
      year: '2026',
      highlight: 'Round 2 Qualifier',
      summary:
        'Qualified for Round 2 and advanced to the live-proctored case study assessment.',
    },
    {
      id: 'smart-interviews-dsa',
      title: 'Smart Interviews DSA Leaderboard',
      organization: 'Smart Interviews',
      highlight: 'Rank 95 · Batch 43',
      summary:
        'Achieved Rank 95 on the Batch 43 leaderboard for Data Structures and Algorithms problem solving.',
    },
  ],
  certifications: [
    {
      id: 'unreal-engine',
      title: 'Unreal Engine Game Development',
      issuer: 'Udemy',
      description: 'Game development and interactive 3D experiences.',
    },
    {
      id: 'java-udemy',
      title: 'Java Programming',
      issuer: 'Udemy',
      description: 'Object-oriented programming and Java application development.',
    },
    {
      id: 'dsa-smart-interviews',
      title: 'Data Structures and Algorithms',
      issuer: 'Smart Interviews',
      description: 'Algorithmic problem-solving, data structures and programming.',
    },
  ],
};
