export const personalInfo = {
  name: 'Shanmuga Raj',
  role: 'Full-Stack Developer',
  tagline: 'I build things for the web.',
  bio: `I'm a full-stack developer based in Chennai with a focus on building reliable, well-architected web applications. My work sits at the intersection of engineering and product thinking — I care about code that scales, interfaces that feel right, and systems that don't break at 2am.

I've shipped production applications for real clients across industrial, construction, and SaaS domains. Each project has pushed me to think harder about database design, API contracts, and what "good UX" actually means beyond surface-level design.

Right now I'm going deeper on system design, distributed architectures, and DSA — the kind of work that separates a developer who ships from one who engineers.`,
  location: 'Chennai, Tamil Nadu, India',
  email: 'shanmugaraj4002@gmail.com',
  github: 'https://github.com/shanmugaraj-june',
  linkedin: 'https://www.linkedin.com/in/shanmugaraj-825162242/',
  resumeUrl: './Shanmugaraj_Resume.pdf',
  stats: [
    { label: 'Projects shipped', value: '8+' },
    { label: 'Months building', value: '18+' },
    { label: 'Technologies', value: '15+' },
    { label: 'Git commits', value: '1k+' },
  ],
}

export const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'React.js', level: 90 },
      { name: 'JavaScript', level: 88 },
      { name: 'HTML5 & CSS3', level: 92 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Framer Motion', level: 75 },
      { name: 'Bootstrap', level: 80 },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 85 },
      { name: 'REST APIs', level: 88 },
      { name: 'JWT Auth', level: 82 },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'MongoDB', level: 84 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'Prisma ORM', level: 72 },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Google Maps API', level: 70 },
      { name: 'Vite', level: 82 },
    ],
  },
  {
    category: 'Mobile',
    items: [
      { name: 'Flutter', level: 55 },
    ],
  },
]

export const projects = [ 
    {
    id: 1,
    title: 'Vinayaga Construction', 
     image: './vinayaga.png',
    subtitle: 'Full-Stack Web Application',
    category: 'Construction / Full-Stack',
    description: `A comprehensive construction company platform with service showcase, lead management, and an admin dashboard for tracking enquiries and project leads. Built for a real client with requirements around reliability and professional presentation.`,
    challenge: `Construction companies need to convey trust instantly. The challenge was building a system that captured leads effectively, looked credible to potential clients, and gave the business owner visibility into incoming enquiries without technical friction.`,
    outcome: `Delivered a professional marketing site backed by a full CRM-light admin system. Contact management, project gallery, and service pages — all manageable without a developer in the loop.`,
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/shanmugaraj-june/Vinayaga-Construction',
    live: 'https://vinayaga-construction.vercel.app/',
    accent: '#64748b',
    featured: false,
  },
  {
    id: 2,
    title: 'AXIOM CNC',
     image: './axiom-cnc.png',
    subtitle: 'VMC Machine Company Website',
    category: 'Industrial / Full-Stack',
    description: `A production-ready industrial website for a Vertical Machining Center manufacturer. Built with a premium dark aesthetic that mirrors the weight and precision of CNC machinery itself. Handles product showcasing, enquiry capture, and admin content management end-to-end.`,
    challenge: `The client needed more than a brochure — they needed a system. Product specs had to be manageable without a developer, enquiries needed to route properly, and the site had to carry the visual weight of heavy industry without feeling dated.`,
    outcome: `Delivered a full-stack system with custom admin panel, animated product pages, enquiry management, and SEO-structured pages. The dark industrial aesthetic was deliberately chosen to match the manufacturing domain.`,
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/shanmugaraj-june/vmc-landing-page',
    live: 'https://vmc-landing-page.vercel.app/',
    accent: '#f97316',
    featured: true,
  },
  {
    id: 3,
    title: 'Taskflow', 
    image: './taskflow.png',
    subtitle: 'Team Task Manager',
    category: 'SaaS / Productivity',
    description: `A collaborative task management platform built for teams who need more than a to-do list. Handles project creation, task assignment, drag-and-drop workflows, role-based access, and dashboard analytics — the kind of tooling that actually changes how a team operates.`,
    challenge: `Most task tools are either too simple or too bloated. The challenge was building something with real team collaboration features — permissions, assignment, progress tracking — while keeping the UX clean enough that people actually use it.`,
    outcome: `A working SaaS-grade task platform with JWT authentication, PostgreSQL-backed data, Prisma ORM for clean queries, drag-and-drop task boards, and role-based access control. The kind of project that requires thinking about data modeling, not just UI.`,
    tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma'],
    github: 'https://github.com/shanmugaraj-june/TaskManager',
    live: 'https://task-manager-six-pi-25.vercel.app/',
    accent: '#3b82f6',
    featured: false,
  },
]

export const timeline = [
  {
    year: '2022',
    quarter: 'Early',
    title: 'The HTML & CSS rabbit hole',
    description: `Started with the basics — building static pages, understanding the box model, fighting with flexbox for the first time. Recreated UI components obsessively to understand spacing and layout at a muscle-memory level.`,
    tags: ['HTML5', 'CSS3', 'Flexbox', 'Responsive Design'],
  },
  {
    year: '2022',
    quarter: 'Late',
    title: 'JavaScript starts making sense',
    description: `DOM manipulation, async/await, closures, event loops — the pieces clicked. Built several browser-based projects to solidify core JS before touching any framework. Learned that language fundamentals matter more than framework knowledge.`,
    tags: ['JavaScript', 'DOM', 'Async/Await', 'ES6+'],
  },
  {
    year: '2023',
    quarter: 'Mid',
    title: 'React.js & the component mindset',
    description: `State management, hooks, component composition — React changed how I think about building UI. Built multiple small apps to understand lifting state, side effects, and what "declarative" actually means in practice.`,
    tags: ['React.js', 'Hooks', 'State Management', 'Vite'],
  },
  {
    year: '2023',
    quarter: 'Late',
    title: 'Going full-stack with Node & MongoDB',
    description: `Built my first real API. Learned Express routing, middleware patterns, MongoDB schema design, and JWT authentication. The realization that the frontend and backend are two sides of the same product clicked here.`,
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
  },
  {
    year: '2024',
    quarter: 'Early',
    title: 'First production client projects',
    description: `Shipped AXIOM CNC and Vinayaga Construction — real clients, real deadlines, real edge cases. Learned more from production than from tutorials. Handled admin panels, SEO, enquiry systems, and deployment.`,
    tags: ['Production', 'Client Projects', 'Deployment', 'Admin Systems'],
  },
  {
    year: '2024',
    quarter: 'Late',
    title: 'PostgreSQL, Prisma & deeper architecture',
    description: `Moved into relational databases, ORM patterns, and thinking about data modeling seriously. Built Taskflow to understand role-based access, complex relational queries, and SaaS-grade authentication flows.`,
    tags: ['PostgreSQL', 'Prisma', 'Data Modeling', 'System Design'],
  },
  {
    year: '2025',
    quarter: 'Now',
    title: 'DSA, scalability & going deeper',
    description: `Actively working through algorithms and system design — the kind of knowledge that separates developers who ship from engineers who architect. Also exploring Flutter for mobile and deepening backend architecture patterns.`,
    tags: ['DSA', 'System Design', 'Flutter', 'Scalability'],
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]
