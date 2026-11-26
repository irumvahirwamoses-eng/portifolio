export interface Skill {
  name: string;
  level: number;
  detail: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  accent: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Interfaces that stay fast, accessible and pleasant to use.',
    accent: '#C5F467',
    skills: [
      { name: 'React', level: 5, detail: 'Component architecture, hooks, state and performance' },
      { name: 'TypeScript', level: 4, detail: 'Typed props, API contracts and safer refactors' },
      { name: 'Next.js', level: 4, detail: 'App Router, server components and routing' },
      { name: 'Tailwind CSS', level: 5, detail: 'Design systems, responsive layouts and theming' },
      { name: 'HTML & CSS', level: 5, detail: 'Semantic markup, modern layout and animation' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'APIs and services built to be predictable under real use.',
    accent: '#8FD3FF',
    skills: [
      { name: 'Node.js', level: 5, detail: 'Event-driven services and production tooling' },
      { name: 'Express', level: 5, detail: 'REST APIs, middleware and error handling' },
      { name: 'RESTful APIs', level: 5, detail: 'Resource design, versioning and validation' },
      { name: 'PHP', level: 3, detail: 'Server-side application development' },
      { name: 'Authentication', level: 4, detail: 'Sessions, JWT and role-based access' },
    ],
  },
  {
    id: 'data',
    label: 'Data & APIs',
    description: 'Modelling information so the product stays coherent as it grows.',
    accent: '#C4A8FF',
    skills: [
      { name: 'MongoDB', level: 4, detail: 'Document modelling, indexes and aggregation' },
      { name: 'MySQL', level: 4, detail: 'Relational schema design and queries' },
      { name: 'Data modelling', level: 4, detail: 'Entities, relationships and constraints' },
      { name: 'API integration', level: 4, detail: 'Third-party services and GitHub API' },
    ],
  },
  {
    id: 'platform',
    label: 'Platform & Tools',
    description: 'Shipping, observing and iterating after the merge.',
    accent: '#FFB86B',
    skills: [
      { name: 'Vercel', level: 5, detail: 'Frontend delivery, previews and edge caching' },
      { name: 'Render', level: 4, detail: 'Web services, databases and managed deploys' },
      { name: 'Git & GitHub', level: 5, detail: 'Version control, reviews and collaboration' },
      { name: 'Postman', level: 4, detail: 'API exploration, testing and documentation' },
      { name: 'System architecture', level: 3, detail: 'Boundaries, multi-tenancy and trade-offs' },
    ],
  },
];

export const stackMarquee = [
  'React', 'Node.js', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Express', 'MongoDB', 'MySQL', 'REST APIs', 'Git', 'Vercel', 'Render',
];
