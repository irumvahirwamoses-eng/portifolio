import { ArrowUpRight, Boxes, GitCommitHorizontal, Star, Users } from 'lucide-react';
import { GithubIcon as Github } from '@/components/ui/BrandIcons';
import { useGitHub } from '@/hooks/useGitHub';
import { languageStats, relativeTime, eventDescription, type GitHubRepo } from '@/lib/github';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Skeleton } from '@/components/ui/Skeleton';
import { ContributionGraph } from '@/components/features/ContributionGraph';

function RepoRow({ repo }: { repo: GitHubRepo }) {
  return (
    <a className="repo-row" href={repo.html_url} target="_blank" rel="noopener noreferrer">
      <span className="repo-row__icon">
        <Boxes size={16} aria-hidden="true" />
      </span>
      <span className="repo-row__main">
        <strong>{repo.name}</strong>
        <span>{repo.description ?? 'No description provided'}</span>
      </span>
      <span className="repo-row__lang">
        {repo.language && <i style={{ background: languageColor(repo.language) }} aria-hidden="true" />}
        {repo.language ?? '—'}
      </span>
      <span className="repo-row__updated">{relativeTime(repo.updated_at)}</span>
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

function languageColor(language: string) {
  const colors: Record<string, string> = {
    TypeScript: '#3178C6',
    JavaScript: '#F1E05A',
    HTML: '#E34C26',
    CSS: '#563D7C',
    PHP: '#4F5D95',
  };
  return colors[language] ?? '#858B98';
}

export function GitHubSection() {
  const { data, loading } = useGitHub();

  return (
    <section className="section github-section" id="github" aria-labelledby="github-title">
      <div className="container">
        <SectionHeading
          eyebrow="04 / Open source"
          title={
            <span id="github-title">
              Built in the open, <span className="text-accent">live from GitHub.</span>
            </span>
          }
          description="Repositories, language mix and recent public activity pulled straight from the GitHub API."
        />

        <div className="github__top">
          <div className="github__profile card-surface">
            {loading || !data ? (
              <>
                <Skeleton className="skeleton--avatar" />
                <Skeleton className="skeleton--line skeleton--lg" />
                <Skeleton className="skeleton--line" />
              </>
            ) : (
              <>
                <img src={data.profile.avatar_url} alt="" width={56} height={56} loading="lazy" />
                <div>
                  <strong>@{data.profile.login}</strong>
                  <span>{data.live ? 'Live profile data' : 'Cached profile snapshot'}</span>
                </div>
                <div className="github__profile-stats">
                  <span>
                    <Boxes size={14} aria-hidden="true" /> {data.profile.public_repos} repos
                  </span>
                  <span>
                    <Users size={14} aria-hidden="true" /> {data.profile.followers} followers
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="github__contrib card-surface">
            {loading || !data ? (
              <div className="github__contrib-loading">
                <Skeleton className="skeleton--line skeleton--lg" />
                <Skeleton className="skeleton--chart" />
              </div>
            ) : data.events.length ? (
              <ContributionGraph events={data.events} />
            ) : (
              <div className="github__contrib-empty">
                <GitCommitHorizontal size={22} aria-hidden="true" />
                <div>
                  <strong>Contribution data is unavailable right now</strong>
                  <span>The public activity endpoint is rate-limited. View the full graph on GitHub.</span>
                </div>
                <a href={`${data.profile.html_url}?tab=overview`} target="_blank" rel="noopener noreferrer">
                  Open profile <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="github__bottom">
          <div className="github__repos card-surface">
            <div className="card-heading">
              <span className="card-heading__icon">
                <Github size={17} aria-hidden="true" />
              </span>
              <div>
                <span className="mini-label">Public code</span>
                <h3>Repositories</h3>
              </div>
            </div>
            {loading || !data ? (
              <div className="github__repo-loading">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div key={index} className="repo-row repo-row--skeleton">
                    <Skeleton className="skeleton--line" />
                    <Skeleton className="skeleton--line skeleton--sm" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="github__repo-list">
                {data.repos.slice(0, 6).map((repo) => (
                  <RepoRow key={repo.id} repo={repo} />
                ))}
              </div>
            )}
            <a className="github__all" href="https://github.com/irumvahirwamoses-eng?tab=repositories" target="_blank" rel="noopener noreferrer">
              View all repositories <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="github__side">
            <div className="card-surface github__languages">
              <div className="card-heading">
                <span className="card-heading__icon">
                  <GitCommitHorizontal size={17} aria-hidden="true" />
                </span>
                <div>
                  <span className="mini-label">Language mix</span>
                  <h3>What I write</h3>
                </div>
              </div>
              {loading || !data ? (
                <Skeleton className="skeleton--line" />
              ) : (
                <>
                  <div className="language-bar" aria-hidden="true">
                    {languageStats(data.repos).map((lang) => (
                      <span key={lang.name} style={{ width: `${lang.percent}%`, background: languageColor(lang.name) }} />
                    ))}
                  </div>
                  <ul className="language-list">
                    {languageStats(data.repos).map((lang) => (
                      <li key={lang.name}>
                        <i style={{ background: languageColor(lang.name) }} aria-hidden="true" />
                        {lang.name}
                        <strong>{lang.percent}%</strong>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="card-surface github__activity">
              <div className="card-heading">
                <span className="card-heading__icon">
                  <Star size={17} aria-hidden="true" />
                </span>
                <div>
                  <span className="mini-label">Recent activity</span>
                  <h3>Latest pushes</h3>
                </div>
              </div>
              {loading || !data ? (
                <div className="github__activity-loading">
                  <Skeleton className="skeleton--line" />
                  <Skeleton className="skeleton--line" />
                </div>
              ) : data.events.length ? (
                <ul>
                  {data.events.slice(0, 5).map((event) => (
                    <li key={event.id}>
                      <span className="github__activity-dot" aria-hidden="true" />
                      <span>{eventDescription(event)}</span>
                      <time>{relativeTime(event.created_at)}</time>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="github__activity-empty">Activity feed is temporarily unavailable. Follow the profile on GitHub instead.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
