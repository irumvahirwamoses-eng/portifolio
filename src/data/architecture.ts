export type NodeKind = 'folder' | 'service' | 'file' | 'data' | 'infra' | 'flow';

export interface ArchNode {
  id: string;
  label: string;
  kind: NodeKind;
  detail: string;
  tech?: string;
  children?: ArchNode[];
}

export interface Architecture {
  project: string;
  headline: string;
  summary: string;
  layers: string[];
  root: ArchNode;
}

export const architectures: Architecture[] = [
  {
    project: 'Isomero',
    headline: 'Library SaaS · client / API / data',
    summary:
      'A separated client and API so lending rules live in one place and the interface can evolve without touching persistence.',
    layers: ['Client', 'Edge', 'API', 'Data'],
    root: {
      id: 'isomero',
      label: 'isomero',
      kind: 'folder',
      detail: 'Root workspace with two independent deployables: the React client and the Express API.',
      children: [
        {
          id: 'client',
          label: 'client/',
          kind: 'folder',
          detail: 'React single-page application delivered through Vercel.',
          tech: 'React · TypeScript',
          children: [
            { id: 'pages', label: 'pages/', kind: 'folder', detail: 'Catalogue, members, loans and dashboard views.', tech: 'React Router' },
            { id: 'components', label: 'components/', kind: 'folder', detail: 'Reusable tables, forms, dialogs and status badges.', tech: 'Tailwind CSS' },
            { id: 'api-client', label: 'lib/api.ts', kind: 'file', detail: 'Typed fetch wrapper with auth headers and consistent error parsing.', tech: 'Fetch' },
          ],
        },
        {
          id: 'gateway',
          label: 'edge / Vercel',
          kind: 'infra',
          detail: 'Global delivery, HTTPS and preview deployments for every pull request.',
          tech: 'Vercel',
        },
        {
          id: 'server',
          label: 'api/',
          kind: 'service',
          detail: 'Express service that owns validation, authorisation and business rules.',
          tech: 'Node.js · Express',
          children: [
            { id: 'routes', label: 'routes/', kind: 'folder', detail: 'Resource-oriented routes for books, copies, members and loans.', tech: 'REST' },
            { id: 'middleware', label: 'middleware/', kind: 'folder', detail: 'Authentication, role checks and centralised error handling.', tech: 'JWT' },
            { id: 'services', label: 'services/', kind: 'folder', detail: 'Domain logic: availability, due dates and loan state transitions.', tech: 'TypeScript' },
          ],
        },
        {
          id: 'mongo',
          label: 'mongodb',
          kind: 'data',
          detail: 'Document collections modelled around copies and loans so history is preserved.',
          tech: 'MongoDB',
          children: [
            { id: 'books', label: 'books / copies', kind: 'data', detail: 'A title can own several physical copies with independent status.' },
            { id: 'loans', label: 'loans', kind: 'data', detail: 'Checkout, due date, return and overdue history.' },
            { id: 'members', label: 'members', kind: 'data', detail: 'Member records, roles and borrowing limits.' },
          ],
        },
        {
          id: 'flow',
          label: 'Request flow',
          kind: 'flow',
          detail: 'Browser → Vercel → Express API → MongoDB → typed JSON response.',
          tech: 'End to end',
        },
      ],
    },
  },
  {
    project: 'Printinga',
    headline: 'Print workflow · typed contracts',
    summary:
      'A single-service deployment with explicit request states, designed so an operator always knows what happens next.',
    layers: ['Client', 'API', 'State', 'Render'],
    root: {
      id: 'printinga',
      label: 'printinga',
      kind: 'folder',
      detail: 'Monorepo-style structure with shared TypeScript shapes and one deployed service.',
      children: [
        {
          id: 'ui',
          label: 'src/client/',
          kind: 'folder',
          detail: 'Student submission flow and operator queue view.',
          tech: 'React · TypeScript',
          children: [
            { id: 'submit', label: 'SubmitRequest.tsx', kind: 'file', detail: 'Validated submission form with document metadata.', tech: 'React Hook Form' },
            { id: 'queue', label: 'OperatorQueue.tsx', kind: 'file', detail: 'Filterable queue ordered by status and urgency.', tech: 'Data table' },
          ],
        },
        {
          id: 'server',
          label: 'src/server/',
          kind: 'service',
          detail: 'API handlers that validate inputs before any state transition.',
          tech: 'Node.js',
          children: [
            { id: 'requests', label: 'requests.routes.ts', kind: 'file', detail: 'Create, list and update request endpoints.' },
            { id: 'status', label: 'status.ts', kind: 'file', detail: 'Allowed transitions: submitted → printing → ready → completed.' },
          ],
        },
        {
          id: 'shared',
          label: 'src/shared/',
          kind: 'folder',
          detail: 'Shared types keep client expectations and API responses aligned.',
          tech: 'TypeScript',
        },
        {
          id: 'deploy',
          label: 'render.yaml',
          kind: 'infra',
          detail: 'Single managed web service with environment-based configuration.',
          tech: 'Render',
        },
      ],
    },
  },
  {
    project: 'Wchat',
    headline: 'Circle chat · scoped conversations',
    summary:
      'Conversation, membership and identity organised around a Circle so context never leaks between communities.',
    layers: ['Client', 'API', 'Auth', 'Realtime'],
    root: {
      id: 'wchat',
      label: 'wchat',
      kind: 'folder',
      detail: 'Group-based social application with Circle-scoped data.',
      children: [
        {
          id: 'circles',
          label: 'domains/circles/',
          kind: 'folder',
          detail: 'Circle creation, membership and role management.',
          tech: 'React',
          children: [
            { id: 'circle-view', label: 'CircleView.tsx', kind: 'file', detail: 'Conversation surface for one community.' },
            { id: 'members', label: 'MembersPanel.tsx', kind: 'file', detail: 'Who belongs to this circle and what they can do.' },
          ],
        },
        {
          id: 'messages',
          label: 'domains/messages/',
          kind: 'service',
          detail: 'Message endpoints scoped by circle membership on every read and write.',
          tech: 'Node.js · REST',
        },
        {
          id: 'auth',
          label: 'auth/',
          kind: 'service',
          detail: 'Identity, sessions and permission checks before data access.',
          tech: 'JWT',
        },
        {
          id: 'edge',
          label: 'Vercel',
          kind: 'infra',
          detail: 'Client delivery with fast global caching for static assets.',
          tech: 'Vercel',
        },
      ],
    },
  },
  {
    project: 'Korana',
    headline: 'Collaboration · ideas and threads',
    summary:
      'A React client and Express/MongoDB API deployed separately on Render, with ideas as the central entity.',
    layers: ['Client', 'API', 'Data', 'Deploy'],
    root: {
      id: 'korana',
      label: 'korana',
      kind: 'folder',
      detail: 'Student collaboration platform split into client, API and shared contracts.',
      children: [
        {
          id: 'ideas',
          label: 'features/ideas/',
          kind: 'folder',
          detail: 'Idea creation, detail view and discussion threads.',
          tech: 'React',
          children: [
            { id: 'idea-card', label: 'IdeaCard.tsx', kind: 'file', detail: 'Compact summary with author, topic and response count.' },
            { id: 'thread', label: 'Thread.tsx', kind: 'file', detail: 'Discussion attached to a single idea.' },
          ],
        },
        {
          id: 'api',
          label: 'api/',
          kind: 'service',
          detail: 'Express routes for ideas, users and responses with validation.',
          tech: 'Express',
        },
        {
          id: 'db',
          label: 'db/',
          kind: 'data',
          detail: 'MongoDB collections linked by references rather than duplication.',
          tech: 'MongoDB',
        },
        {
          id: 'render',
          label: 'deploy/',
          kind: 'infra',
          detail: 'Two managed services: web client and API, plus a database instance.',
          tech: 'Render',
        },
      ],
    },
  },
];
