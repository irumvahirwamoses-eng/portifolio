export const profile = {
  name: 'Irumva Hirwa Moses',
  firstName: 'Irumva',
  initials: 'IM',
  role: 'Full-Stack Developer',
  location: 'Rwanda · Remote friendly',
  timezone: 'Africa/Kigali',
  email: 'irumvahirwamoses001@gmail.com',
  phone: '0791786933',
  whatsapp: '+250791786933',
  availability: 'Available for new opportunities',
  cvUrl: '/cv/irumva-hirwa-moses-cv.pdf',
  heroLineOne: 'Full-stack',
  heroLineTwo: 'developer.',
  heroStatement:
    'I design and ship production software — from the database schema to the last pixel of the interface.',
  bio: [
    'I am a full-stack developer with 1–2 years of hands-on experience building web products that people actually use. My work spans library management, school administration, printing workflows, group chat and student collaboration — systems where reliability and clear thinking matter as much as clean code.',
    'I like owning the whole path: shaping the data model, designing a pragmatic REST API, building a fast interface, and getting it deployed. I care about the small details that make software feel considered — a useful empty state, a fast first paint, an error message that tells you what to do next.',
    'I learn in public by shipping. Every project becomes a small case study in trade-offs, constraints and the decisions behind them.',
  ],
  socials: [
    { label: 'GitHub', handle: '@irumvahirwamoses-eng', href: 'https://github.com/irumvahirwamoses-eng', icon: 'github' },
    { label: 'LinkedIn', handle: 'irumva-hirwa-moses', href: 'https://linkedin.com/in/irumva-hirwa-moses-0032b8403', icon: 'linkedin' },
    { label: 'X / Twitter', handle: '@Irumvahirwxuhu', href: 'https://x.com/Irumvahirwxuhu', icon: 'twitter' },
    { label: 'Instagram', handle: 'i.r.u.m.v.a.m.o.s.e.s', href: 'https://instagram.com/i.r.u.m.v.a.m.o.s.e.s', icon: 'instagram' },
    { label: 'Facebook', handle: 'Irumva Hirwa Moses', href: 'https://facebook.com/irumvahirwamoses', icon: 'facebook' },
    { label: 'WhatsApp', handle: '+250 791 786 933', href: 'https://wa.me/250791786933', icon: 'whatsapp' },
  ],
  stats: [
    { value: '5+', label: 'Products in production' },
    { value: '15', label: 'Public repositories' },
    { value: '1–2', label: 'Years building software' },
    { value: '14', label: 'Core technologies' },
  ],
  journey: [
    {
      chapter: '01',
      title: 'Learning the fundamentals',
      period: 'Foundations',
      description:
        'Programming, web application development, databases and software engineering principles. A lot of small builds, broken builds, and the habit of figuring things out from first principles.',
    },
    {
      chapter: '02',
      title: 'Shipping real products',
      period: 'Product work',
      description:
        'Moved from tutorials to systems with real users: library management, school computer administration and printing workflows. Learned to think in data models, permissions and failure states.',
    },
    {
      chapter: '03',
      title: 'Thinking like an engineer',
      period: 'Current focus',
      description:
        'Now focused on architecture, APIs that stay predictable, deployment pipelines and the operational side of software — monitoring, observability and maintainability.',
    },
  ],
  // Adjust the year to your exact timeline if needed.
  experience: [
    {
      role: 'Full-Stack Developer',
      org: 'Independent · Product Engineering',
      period: '2025 — Present',
      description:
        'Designing, building and maintaining production web applications end to end. Ownership across requirements, data modelling, REST APIs, front-end interfaces and deployment.',
      highlights: [
        'Shipped five applications currently in active use across libraries, schools and collaboration.',
        'Built multi-tenant school and library systems with role-based access and structured reporting.',
        'Deployed and maintained services on Vercel and Render with separate client/server lifecycles.',
      ],
    },
  ],
  education: [
    {
      title: 'Programming & Web Application Development',
      org: 'Core studies',
      description:
        'Web application development, databases, software engineering principles and modern development technologies.',
    },
    {
      title: 'Professional Development',
      org: 'Ongoing, self-directed',
      description:
        'Continuously expanding into full-stack development, cloud technologies, system architecture and modern software engineering practices.',
    },
  ],
  certifications: [
    {
      title: 'Verified Software Developer',
      org: 'Sixcode.rw',
      detail: 'Approved certificate and verified badge · Full-Stack track',
      href: 'https://sixcode.rw',
      year: '2026',
    },
  ],
  achievements: [
    'Five production applications in active use — not demos, but tools people rely on.',
    'Multi-tenant SaaS architecture for school and library administration.',
    'End-to-end ownership: schema, API, interface, deployment and iteration.',
    '15 public repositories documenting the path from experiment to product.',
    'Verified full-stack developer badge from the Sixcode platform.',
  ],
  stackSummary: [
    'HTML',
    'CSS',
    'Tailwind CSS',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'PHP',
    'Node.js',
    'Express',
    'REST APIs',
    'MySQL',
    'MongoDB',
    'Git',
  ],
} as const;
