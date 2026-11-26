export const GITHUB_USER = 'irumvahirwamoses-eng';

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  updated_at: string;
  topics?: string[];
  fork: boolean;
}

export interface GitHubEvent {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload?: { commits?: { message: string }[]; action?: string };
}

export interface GitHubProfile {
  login: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubData {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  events: GitHubEvent[];
  live: boolean;
}

const fallbackProfile: GitHubProfile = {
  login: GITHUB_USER,
  avatar_url: `https://avatars.githubusercontent.com/u/276038629?v=4`,
  html_url: `https://github.com/${GITHUB_USER}`,
  public_repos: 15,
  followers: 0,
  following: 1,
  created_at: '2026-04-14T15:00:54Z',
};

const fallbackRepos: GitHubRepo[] = [
  ['menya', 'TypeScript', 'repository for the student learning platform'],
  ['printinga', 'TypeScript', null],
  ['wchat', null, 'Wchat - group-based social network built around Circles'],
  ['ishuri', 'TypeScript', 'Multi-tenant MERN school management SaaS for Rwanda'],
  ['pc-managent-system', 'JavaScript', null],
  ['library-management-system-frontend', 'JavaScript', null],
  ['korana-full-project', 'JavaScript', null],
  ['agri-connect', 'JavaScript', null],
].map(([name, language, description], index) => ({
  id: 1000 + index,
  name: name as string,
  full_name: `${GITHUB_USER}/${name}`,
  description: description as string | null,
  html_url: `https://github.com/${GITHUB_USER}/${name}`,
  language: language as string | null,
  stargazers_count: 0,
  forks_count: 0,
  open_issues_count: 0,
  updated_at: '2026-11-20T08:25:50Z',
  fork: false,
}));

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);
  return (await response.json()) as T;
}

export async function fetchGitHubData(): Promise<GitHubData> {
  try {
    const [profile, repos, events] = await Promise.all([
      getJson<GitHubProfile>(`https://api.github.com/users/${GITHUB_USER}`),
      getJson<GitHubRepo[]>(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`),
      getJson<GitHubEvent[]>(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=100`),
    ]);
    return { profile, repos, events, live: true };
  } catch {
    return { profile: fallbackProfile, repos: fallbackRepos, events: [], live: false };
  }
}

export interface ContributionDay {
  date: Date;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionWeek {
  days: ContributionDay[];
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function dateKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function buildContributionWeeks(events: GitHubEvent[], weeks = 26): ContributionWeek[] {
  const counts = new Map<string, number>();
  for (const event of events) {
    const key = dateKey(startOfDay(new Date(event.created_at)));
    const amount = event.type === 'PushEvent' ? Math.max(1, event.payload?.commits?.length ?? 1) : 1;
    counts.set(key, (counts.get(key) ?? 0) + amount);
  }

  const today = startOfDay(new Date());
  const dayOfWeek = today.getDay();
  const end = addDays(today, 6 - dayOfWeek);
  const start = addDays(end, -(weeks * 7 - 1));

  const result: ContributionWeek[] = [];
  for (let week = 0; week < weeks; week++) {
    const days: ContributionDay[] = [];
    for (let day = 0; day < 7; day++) {
      const date = addDays(start, week * 7 + day);
      const count = counts.get(dateKey(date)) ?? 0;
      const level: ContributionDay['level'] = count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 9 ? 3 : 4;
      days.push({ date, count, level });
    }
    result.push({ days });
  }
  return result;
}

export function languageStats(repos: GitHubRepo[]) {
  const totals = new Map<string, number>();
  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    totals.set(repo.language, (totals.get(repo.language) ?? 0) + 1);
  }
  const total = Array.from(totals.values()).reduce((sum, n) => sum + n, 0) || 1;
  return Array.from(totals.entries())
    .map(([name, count]) => ({ name, count, percent: Math.round((count / total) * 100) }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}

export function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86_400_000);
  if (days < 1) return 'today';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export function eventDescription(event: GitHubEvent) {
  const repo = event.repo.name.split('/')[1];
  switch (event.type) {
    case 'PushEvent':
      return `Pushed ${event.payload?.commits?.length ?? 1} commit${event.payload?.commits?.length === 1 ? '' : 's'} to ${repo}`;
    case 'CreateEvent':
      return `Created ${repo}`;
    case 'IssuesEvent':
      return `${event.payload?.action === 'opened' ? 'Opened' : 'Updated'} an issue in ${repo}`;
    case 'PullRequestEvent':
      return `${event.payload?.action === 'opened' ? 'Opened' : 'Updated'} a pull request in ${repo}`;
    case 'WatchEvent':
      return `Starred ${repo}`;
    case 'ForkEvent':
      return `Forked ${repo}`;
    default:
      return `Activity in ${repo}`;
  }
}
