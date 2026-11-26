export type PostBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'code'; language: string; code: string; caption?: string }
  | { type: 'quote'; text: string };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
  content: PostBlock[];
}

export const posts: Post[] = [
  {
    slug: 'multi-tenant-saas-express-mongodb',
    title: 'Designing multi-tenant SaaS with Express and MongoDB',
    excerpt:
      'Tenant isolation is an architectural decision, not a middleware afterthought. Here is the pattern I reach for when a school product needs to serve many organisations safely.',
    date: '2026-10-18',
    readTime: '8 min read',
    tags: ['Architecture', 'Node.js', 'SaaS'],
    featured: true,
    content: [
      { type: 'p', text: 'Multi-tenancy sounds simple until a query forgets one filter and one school sees another school’s records. The safest approach is to make tenant context unavoidable in the data layer rather than hoping every route remembers it.' },
      { type: 'h2', text: 'Start with the boundary' },
      { type: 'p', text: 'Every request should carry a tenant context that is resolved once — from a subdomain, a token claim or a session — and then threaded through the request. Routes should never accept a tenant id from the client body.' },
      {
        type: 'code',
        language: 'typescript',
        caption: 'Resolve tenant context once, at the edge of the request.',
        code: `import type { Request, Response, NextFunction } from 'express';

declare global {
  namespace Express {
    interface Request { tenantId: string }
  }
}

export function resolveTenant(req: Request, res: Response, next: NextFunction) {
  const tenant = req.header('x-tenant-id');

  if (!tenant) {
    return res.status(400).json({ error: 'Tenant context is required' });
  }

  req.tenantId = tenant;
  next();
}`,
      },
      { type: 'h2', text: 'Make the safe path the easy path' },
      { type: 'p', text: 'Instead of remembering to add tenantId to every query, wrap the model layer. A small repository function scopes every read and write automatically.' },
      {
        type: 'code',
        language: 'typescript',
        caption: 'One function keeps tenant scope consistent across reads and writes.',
        code: `export function scoped<T extends { tenantId: string }>(
  model: Model<T>,
  tenantId: string,
) {
  return {
    find: (filter: FilterQuery<T> = {}) =>
      model.find({ ...filter, tenantId }),
    findOne: (filter: FilterQuery<T>) =>
      model.findOne({ ...filter, tenantId }),
    create: (data: Omit<T, 'tenantId'>) =>
      model.create({ ...data, tenantId }),
  };
}`,
      },
      { type: 'ul', items: ['Never trust a tenant id from a request body.', 'Index every collection by tenantId plus its common query fields.', 'Log the tenant id on errors — without logging personal data.', 'Test cross-tenant access explicitly, not just happy paths.'] },
      { type: 'quote', text: 'Good architecture is the set of decisions that are hard to get wrong.' },
      { type: 'p', text: 'The point is not the code above; it is the constraint. When isolation is a property of the system instead of a convention, the product can grow without turning security into a daily checklist.' },
    ],
  },
  {
    slug: 'shipping-node-api-on-render',
    title: 'From localhost to production: shipping a Node API on Render',
    excerpt: 'A practical checklist for deploying a Node service without surprises: health checks, environment boundaries, logs and a rollback plan.',
    date: '2026-09-27',
    readTime: '6 min read',
    tags: ['DevOps', 'Node.js', 'Render'],
    content: [
      { type: 'p', text: 'Deployment stops being stressful when the service can tell you it is healthy and the environment is explicit. These are the basics I set up before any Node API goes live.' },
      { type: 'h2', text: 'Give the platform a health check' },
      { type: 'p', text: 'A health endpoint should answer quickly and check only what matters. If it depends on a slow database call, a small database hiccup looks like a dead service.' },
      {
        type: 'code',
        language: 'javascript',
        caption: 'A fast, boring health endpoint is a feature.',
        code: `app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: Math.floor(process.uptime()),
    version: process.env.APP_VERSION ?? 'dev',
  });
});`,
      },
      { type: 'h2', text: 'Separate configuration from code' },
      { type: 'p', text: 'Read configuration from the environment once at startup and fail early when something required is missing. Silent fallbacks create production-only bugs.' },
      {
        type: 'code',
        language: 'javascript',
        caption: 'Fail fast instead of running with an invisible misconfiguration.',
        code: `const required = ['PORT', 'MONGO_URI', 'JWT_SECRET'];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(\`Missing required environment variable: \${key}\`);
  }
}`,
      },
      { type: 'ul', items: ['Set NODE_ENV and never log secrets.', 'Use a start command that matches the deployed build output.', 'Confirm CORS allows only the domains you control.', 'Keep a previous deploy ready to roll back.'] },
      { type: 'p', text: 'With those pieces in place, shipping becomes a routine event instead of a moment of panic.' },
    ],
  },
  {
    slug: 'react-renders-without-guessing',
    title: 'Understanding React renders without guessing',
    excerpt: 'A short mental model for when to memoise, when to lift state, and when the real problem is a component doing too much.',
    date: '2026-08-12',
    readTime: '7 min read',
    tags: ['React', 'Performance', 'Frontend'],
    content: [
      { type: 'p', text: 'Most React performance work is not about adding memo everywhere. It starts with knowing why a component rendered in the first place.' },
      { type: 'h2', text: 'Ask three questions first' },
      { type: 'ul', items: ['Did the component’s own state change?', 'Did a parent render and pass new props?', 'Did a context value change?'] },
      { type: 'p', text: 'If none of those happened, look elsewhere. If a parent re-rendered with identical values, the fix is usually structure, not caching.' },
      {
        type: 'code',
        language: 'tsx',
        caption: 'Stable handlers and isolated state avoid most unnecessary work.',
        code: `function ProjectFilters({ categories, active, onChange }: Props) {
  const handleChange = useCallback(
    (value: string) => onChange(value),
    [onChange],
  );

  return categories.map((category) => (
    <FilterChip
      key={category}
      active={category === active}
      onClick={handleChange}
    />
  ));
}`,
      },
      { type: 'quote', text: 'Profile first. A fast component that renders four times is still fast.' },
      { type: 'p', text: 'Once the component tree is calm, memoisation becomes a targeted tool instead of a ritual. The result is code that is both faster and easier to read.' },
    ],
  },
  {
    slug: 'rest-api-conventions-that-survive',
    title: 'REST API conventions that survive real projects',
    excerpt: 'Nouns, consistent errors and predictable status codes — the small agreements that make an API pleasant to build against.',
    date: '2026-07-05',
    readTime: '5 min read',
    tags: ['API', 'Backend', 'Express'],
    content: [
      { type: 'p', text: 'An API is a contract with its future consumers. Good conventions reduce the number of questions a developer has to ask before they can use it.' },
      { type: 'h2', text: 'Use nouns for resources' },
      { type: 'p', text: 'Routes describe things, not actions. The HTTP verb carries the action.' },
      {
        type: 'code',
        language: 'text',
        caption: 'Predictable routes are self-documenting.',
        code: `GET    /api/v1/books
GET    /api/v1/books/:id
POST   /api/v1/books
PATCH  /api/v1/books/:id
DELETE /api/v1/books/:id`,
      },
      { type: 'h2', text: 'Make errors boring' },
      {
        type: 'code',
        language: 'javascript',
        caption: 'The same error shape everywhere.',
        code: `res.status(422).json({
  error: {
    code: 'VALIDATION_FAILED',
    message: 'Due date must be after checkout date',
    fields: { dueDate: 'Invalid range' },
  },
});`,
      },
      { type: 'ul', items: ['200 for reads, 201 for creates, 204 for deletes.', '400 for malformed requests, 401 unauthenticated, 403 unauthorised.', 'Keep pagination and filtering names consistent across endpoints.'] },
      { type: 'p', text: 'None of this is glamorous, but it compounds. A predictable API makes clients simpler, debugging faster and onboarding almost effortless.' },
    ],
  },
  {
    slug: 'details-that-make-dashboards-feel-premium',
    title: 'The details that make dashboards feel premium',
    excerpt: 'Spacing, states, motion and typography: how small interface decisions change the perceived quality of a product.',
    date: '2026-06-14',
    readTime: '6 min read',
    tags: ['Design', 'CSS', 'Frontend'],
    featured: true,
    content: [
      { type: 'p', text: 'Premium interfaces rarely announce themselves. They feel calm because the important thing is obvious and every state has been considered.' },
      { type: 'h2', text: 'Design the empty state first' },
      { type: 'p', text: 'The first thing a new user sees is often nothing at all. A good empty state explains what belongs there and offers the next action.' },
      {
        type: 'code',
        language: 'css',
        caption: 'Subtle surfaces beat loud decoration.',
        code: `.card {
  background: color-mix(in oklab, var(--surface) 88%, transparent);
  border: 1px solid var(--border);
  border-radius: 20px;
  box-shadow: 0 18px 50px -28px rgb(0 0 0 / 0.55);
  transition: transform 180ms ease, border-color 180ms ease;
}

.card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
}`,
      },
      { type: 'ul', items: ['Use one accent colour with intention, not five competing ones.', 'Keep motion short — around 150–250 ms for interactions.', 'Make loading, empty, error and success states equally designed.', 'Respect prefers-reduced-motion.'] },
      { type: 'quote', text: 'Polish is the absence of unfinished states.' },
      { type: 'p', text: 'When those details are consistent, users trust the product before they have tested a single feature.' },
    ],
  },
];

export const postTags = ['All', ...Array.from(new Set(posts.flatMap((p) => p.tags)))];
