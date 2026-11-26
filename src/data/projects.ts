export type ProjectCategory = 'SaaS' | 'Education' | 'Collaboration' | 'Platforms';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  status: string;
  year: string;
  image?: string;
  tiny?: string;
  accent: string;
  liveUrl?: string;
  repos: ProjectLink[];
  stack: string[];
  featured: boolean;
  highlights: string[];
  caseStudy: {
    overview: string;
    problem: string;
    approach: { title: string; detail: string }[];
    architecture: string[];
    outcome: string[];
  };
}

const gh = (repo: string) => `https://github.com/irumvahirwamoses-eng/${repo}`;
const img = (name: string) => `/images/projects/${name}.webp`;
const tiny = (name: string) => `/images/projects/${name}-tiny.webp`;

export const projects: Project[] = [
  {
    slug: 'isomero',
    name: 'Isomero',
    tagline: 'Library management, rethought for real shelves.',
    description:
      'A SaaS platform for managing library collections, members, lending and returns with a clear operational view for staff.',
    category: 'SaaS',
    status: 'Live · In use',
    year: '2026',
    image: img('isomero'),
    tiny: tiny('isomero'),
    accent: '#C5F467',
    liveUrl: 'https://isomero-app.vercel.app',
    repos: [
      { label: 'Frontend', url: gh('library-management-system-frontend') },
      { label: 'API', url: gh('library-management-system-backend') },
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API', 'Vercel'],
    featured: true,
    highlights: ['Catalogue & lending', 'Member management', 'Role-based access'],
    caseStudy: {
      overview:
        'Isomero replaces paper registers and scattered spreadsheets with a single system that follows a book from acquisition to return.',
      problem:
        'Library staff needed to track thousands of items, members and due dates without losing history or duplicate records. Existing tools were either too heavy or too generic for the way the library actually worked.',
      approach: [
        {
          title: 'Model the domain first',
          detail: 'Designed entities for books, copies, members, loans and reservations so that the same title could exist in multiple physical copies.',
        },
        {
          title: 'Separate client and API',
          detail: 'Kept a React client for fast iteration and an Express API responsible for business rules, validation and data integrity.',
        },
        {
          title: 'Design for staff speed',
          detail: 'Built dense but readable tables, quick search, predictable forms and clear status indicators for overdue and available items.',
        },
      ],
      architecture: [
        'React SPA with route-level data fetching',
        'Express REST API with centralised error handling',
        'MongoDB collections modelled around loans and copies',
        'JWT-based sessions with role checks on protected routes',
        'Vercel deployment for the client, separate API hosting',
      ],
      outcome: [
        'A single source of truth for catalogue, membership and lending.',
        'Faster lookups and fewer lost records compared with manual registers.',
        'A foundation that can extend to branches, fines and reporting.',
      ],
    },
  },
  {
    slug: 'bika',
    name: 'Bika',
    tagline: 'Every school computer, accounted for.',
    description:
      'A management system for school computer labs: devices, assignments, maintenance and usage in one operational dashboard.',
    category: 'Education',
    status: 'Live · In use',
    year: '2026',
    image: img('bika'),
    tiny: tiny('bika'),
    accent: '#8FD3FF',
    liveUrl: 'https://bika-app.vercel.app',
    repos: [
      { label: 'Client', url: gh('pc-managent-system') },
      { label: 'Server', url: gh('pc-management-system-backend') },
    ],
    stack: ['React', 'Node.js', 'Express', 'REST API', 'Vercel'],
    featured: true,
    highlights: ['Device inventory', 'Maintenance logs', 'Lab overview'],
    caseStudy: {
      overview:
        'Bika gives school administrators a living inventory of their computer lab instead of a spreadsheet that is out of date the moment it is saved.',
      problem:
        'Computers move between rooms, get repaired, and are assigned to different classes. Without a shared record, nobody could answer simple questions like "which machines are currently unavailable?"',
      approach: [
        {
          title: 'Track devices as stateful records',
          detail: 'Each machine carries a status, location, assignment history and maintenance notes rather than being a row in a static list.',
        },
        {
          title: 'Build around common actions',
          detail: 'Check-in, check-out, flag for repair and return to service are first-class actions with visible confirmation.',
        },
        {
          title: 'Keep the interface calm',
          detail: 'A compact dashboard surfaces counts and exceptions first, so administrators can act without digging through tables.',
        },
      ],
      architecture: [
        'React client with reusable data tables and forms',
        'Node/Express API for inventory and history endpoints',
        'Relational-style records for device state and assignments',
        'Environment-based configuration for deployment targets',
        'Client on Vercel, API deployed independently',
      ],
      outcome: [
        'Clear visibility of available, assigned and out-of-service devices.',
        'A maintenance trail that survives staff changes.',
        'Reduced time spent reconciling hardware by hand.',
      ],
    },
  },
  {
    slug: 'printinga',
    name: 'Printinga',
    tagline: 'Print requests without the queue chaos.',
    description:
      'A school-focused printing workflow tool that tracks requests, statuses and completion without paper slips or lost files.',
    category: 'Education',
    status: 'Live · In use',
    year: '2026',
    image: img('printinga'),
    tiny: tiny('printinga'),
    accent: '#FFB86B',
    liveUrl: 'https://printinga.onrender.com',
    repos: [{ label: 'Repository', url: gh('printinga') }],
    stack: ['TypeScript', 'React', 'Node.js', 'REST API', 'Render'],
    featured: true,
    highlights: ['Request queue', 'Status tracking', 'Operator workflow'],
    caseStudy: {
      overview:
        'Printinga turns an informal, face-to-face printing process into a tracked queue with owners, states and predictable hand-offs.',
      problem:
        'Students submitted documents informally and staff had no reliable way to prioritise jobs, know what was ready, or report on volume. Requests were easily duplicated or forgotten.',
      approach: [
        {
          title: 'Model the request lifecycle',
          detail: 'Defined explicit states — submitted, in progress, ready, completed — and made every transition visible in the interface.',
        },
        {
          title: 'Type the contracts',
          detail: 'Used TypeScript across the stack so API payloads and UI expectations stay aligned as the workflow evolves.',
        },
        {
          title: 'Optimise for the operator',
          detail: 'Built a focused queue view where the next action is obvious, with filters for urgent and pending requests.',
        },
      ],
      architecture: [
        'TypeScript client and server with shared-shaped contracts',
        'REST endpoints for requests, status updates and filtering',
        'Server-side validation before state transitions',
        'Single-service deployment on Render',
        'Structured logs for operational debugging',
      ],
      outcome: [
        'One shared queue instead of scattered conversations.',
        'Clear accountability for each request from submission to pickup.',
        'A workflow that can grow to quotas, departments and usage analytics.',
      ],
    },
  },
  {
    slug: 'wchat',
    name: 'Wchat',
    tagline: 'Group conversations with a sense of place.',
    description:
      'A group-based social network built around Circles — focused spaces for communities, classes and teams to talk and share.',
    category: 'Collaboration',
    status: 'Live · In use',
    year: '2026',
    image: img('wchat'),
    tiny: tiny('wchat'),
    accent: '#C4A8FF',
    liveUrl: 'https://wchat-site.vercel.app',
    repos: [{ label: 'Repository', url: gh('wchat') }],
    stack: ['React', 'Node.js', 'REST API', 'Vercel'],
    featured: true,
    highlights: ['Circle-based groups', 'Real-time feel', 'Identity & roles'],
    caseStudy: {
      overview:
        'Wchat organises conversation around Circles instead of an endless global feed, so discussions stay contextual and useful.',
      problem:
        'General-purpose chat mixes unrelated topics and loses history. Smaller communities need a space where membership, context and conversation belong together.',
      approach: [
        {
          title: 'Make the Circle the core entity',
          detail: 'Membership, messages and permissions all hang off a Circle, keeping context intact as the community grows.',
        },
        {
          title: 'Prioritise conversation clarity',
          detail: 'Readable message grouping, timestamps and clear ownership make long-running discussions easier to follow.',
        },
        {
          title: 'Build for everyday use',
          detail: 'Lightweight navigation and fast loading keep the app comfortable on ordinary school and office connections.',
        },
      ],
      architecture: [
        'React interface with Circle-scoped views',
        'Node/Express API for messages, members and circles',
        'Authorisation checks scoped to Circle membership',
        'Client delivered through Vercel edge network',
        'API responses shaped for incremental rendering',
      ],
      outcome: [
        'Conversations organised by purpose rather than chronology alone.',
        'A reusable model for classes, clubs and project teams.',
        'A social product with real users rather than a static prototype.',
      ],
    },
  },
  {
    slug: 'korana',
    name: 'Korana',
    tagline: 'A shared space for student ideas.',
    description:
      'A collaboration platform where students can share ideas, discuss them and build on each other’s thinking together.',
    category: 'Collaboration',
    status: 'Live · In use',
    year: '2026',
    image: img('korana'),
    tiny: tiny('korana'),
    accent: '#7FE7C4',
    liveUrl: 'https://korana.onrender.app',
    repos: [
      { label: 'Client', url: gh('korana') },
      { label: 'API', url: gh('korana-backend') },
      { label: 'Full project', url: gh('korana-full-project') },
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Render'],
    featured: true,
    highlights: ['Idea sharing', 'Discussion threads', 'Student profiles'],
    caseStudy: {
      overview:
        'Korana gives students a place to post ideas, get feedback and keep the thread of a discussion instead of losing it in a group chat.',
      problem:
        'Useful student ideas disappear in informal chats. There was no simple place to propose something, refine it collaboratively and come back to it later.',
      approach: [
        {
          title: 'Structure around ideas',
          detail: 'Made an idea a first-class object with an author, context and discussion, rather than a message buried in a feed.',
        },
        {
          title: 'Encourage constructive feedback',
          detail: 'Designed response flows that keep conversation attached to the original idea and readable over time.',
        },
        {
          title: 'Keep the stack pragmatic',
          detail: 'Used a React client with an Express/MongoDB API and deployed both as independent services on Render.',
        },
      ],
      architecture: [
        'React client for ideas, threads and profiles',
        'Express REST API with Mongo persistence',
        'Reference-based relationships between users and ideas',
        'Validation at the API boundary',
        'Separate client and API deployments on Render',
      ],
      outcome: [
        'A durable home for student proposals and discussion.',
        'Reusable patterns for communities, classrooms and hackathons.',
        'A fifth production system maintained after launch.',
      ],
    },
  },
  {
    slug: 'ishuri',
    name: 'Ishuri',
    tagline: 'Multi-tenant school operations for Rwanda.',
    description:
      'A MERN school management SaaS covering students, staff, attendance, grading, report cards, finance and add-on modules.',
    category: 'SaaS',
    status: 'In development',
    year: '2026',
    accent: '#9FC8FF',
    repos: [{ label: 'Repository', url: gh('ishuri') }],
    stack: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'SaaS'],
    featured: false,
    highlights: ['Multi-tenancy', 'Modules & subscriptions', 'Reporting'],
    caseStudy: {
      overview:
        'A broader school operations platform designed around tenants, roles and modular capabilities rather than a one-size-fits-all product.',
      problem:
        'Schools need different combinations of features. Hard-coding every workflow creates a product that is difficult to maintain and expensive to adapt.',
      approach: [
        { title: 'Tenant isolation', detail: 'Designed data boundaries so each school sees only its own records and configuration.' },
        { title: 'Modular domains', detail: 'Split attendance, grading, finance and reporting into independently evolving modules.' },
        { title: 'Subscription-ready', detail: 'Modelled add-on access so plans can change without rebuilding the product.' },
      ],
      architecture: [
        'TypeScript across client and server',
        'MongoDB with tenant-scoped queries',
        'Role-based authorisation middleware',
        'Module registry for optional capabilities',
      ],
      outcome: [
        'A clear architecture for a complex domain.',
        'Reusable patterns for future product lines.',
      ],
    },
  },
  {
    slug: 'menya',
    name: 'Menya',
    tagline: 'A focused place for learning material.',
    description: 'A student learning platform repository exploring structured content and accessible delivery.',
    category: 'Education',
    status: 'Open source',
    year: '2026',
    accent: '#FFD27A',
    repos: [{ label: 'Repository', url: gh('menya') }],
    stack: ['TypeScript', 'React', 'Web'],
    featured: false,
    highlights: ['Learning content', 'Student experience', 'Open source'],
    caseStudy: {
      overview: 'An experiment in making learning material easier to navigate and revisit.',
      problem: 'Course content is often scattered across documents and chats, which makes review difficult.',
      approach: [{ title: 'Structure first', detail: 'Organised content so a learner can move from overview to detail without losing context.' }],
      architecture: ['TypeScript client', 'Component-driven content views', 'Static-friendly delivery'],
      outcome: ['A reusable learning interface pattern.', 'A public repository for collaboration.'],
    },
  },
  {
    slug: 'agri-connect',
    name: 'Agri Connect',
    tagline: 'Connecting agricultural information to people who need it.',
    description: 'An early full-stack exploration of market and information workflows for agricultural communities.',
    category: 'Platforms',
    status: 'Open source',
    year: '2025',
    accent: '#A8E6A3',
    repos: [{ label: 'Repository', url: gh('agri-connect') }],
    stack: ['JavaScript', 'Node.js', 'Web'],
    featured: false,
    highlights: ['Information design', 'Community tool', 'Open source'],
    caseStudy: {
      overview: 'A learning project that turned a real information problem into a working web product.',
      problem: 'Useful agricultural information is often hard to find and harder to compare.',
      approach: [{ title: 'Keep it usable', detail: 'Focused on a small number of clear flows rather than a broad feature list.' }],
      architecture: ['JavaScript client', 'Node.js service layer', 'Simple data contracts'],
      outcome: ['Practice translating domain needs into software.', 'A public, iterable codebase.'],
    },
  },
  {
    slug: 'kosora',
    name: 'Kosora',
    tagline: 'Results and exam administration.',
    description: 'A system concept for managing student results and examination workflows.',
    category: 'Education',
    status: 'Open source',
    year: '2025',
    accent: '#FFA8B9',
    repos: [{ label: 'Repository', url: gh('KOSORA-APP') }],
    stack: ['JavaScript', 'Web', 'Data'],
    featured: false,
    highlights: ['Exam data', 'Result workflows', 'Open source'],
    caseStudy: {
      overview: 'An exploration of how results can be captured, checked and published with fewer manual steps.',
      problem: 'Manual result handling is slow and prone to transcription errors.',
      approach: [{ title: 'Validate at entry', detail: 'Designed checks close to data entry so mistakes surface early.' }],
      architecture: ['JavaScript client', 'Structured result records', 'Validation layer'],
      outcome: ['A concrete approach to result integrity.', 'A public repository to build on.'],
    },
  },
];

export const projectCategories: ('All' | ProjectCategory)[] = ['All', 'SaaS', 'Education', 'Collaboration', 'Platforms'];

export const featuredProjects = projects.filter((p) => p.featured);
