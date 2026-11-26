import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Check, Globe2, Layers3 } from 'lucide-react';
import { GithubIcon as Github } from '@/components/ui/BrandIcons';
import { projects } from '@/data/projects';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { NotFound } from '@/pages/NotFound';

export function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];

  if (!project) return <NotFound />;

  const next = projects[(index + 1) % projects.length];

  return (
    <article className="case-study">
      <div className="container">
        <Link to="/#work" className="case-study__back">
          <ArrowLeft size={15} aria-hidden="true" /> Back to selected work
        </Link>

        <motion.header
          className="case-study__header"
          style={{ '--project-accent': project.accent } as CSSProperties}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="case-study__meta">
            <span className="mini-label">Case study · {project.category}</span>
            <Badge variant="live" dot={project.status.includes('Live')}>{project.status}</Badge>
            <span className="case-study__year">{project.year}</span>
          </div>
          <h1>{project.name}</h1>
          <p className="case-study__tagline">{project.tagline}</p>
          <p className="case-study__intro">{project.description}</p>
          <div className="case-study__actions">
            {project.liveUrl && (
              <Button href={project.liveUrl} external iconRight={<Globe2 size={16} />} variant="primary">
                View live app
              </Button>
            )}
            {project.repos[0] && (
              <Button href={project.repos[0].url} external variant="secondary" icon={<Github size={16} />}>
                Source code
              </Button>
            )}
          </div>
        </motion.header>

        <motion.div
          className="case-study__hero-media"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          {project.image ? (
            <img src={project.image} alt={`${project.name} interface`} width={1440} height={720} />
          ) : (
            <div className="case-study__media-fallback">
              <Layers3 size={48} aria-hidden="true" />
              <span>{project.name} · {project.category}</span>
            </div>
          )}
        </motion.div>

        <div className="case-study__facts">
          <div><span className="mini-label">Role</span><strong>Full-stack development</strong></div>
          <div><span className="mini-label">Stack</span><strong>{project.stack.join(' · ')}</strong></div>
          <div><span className="mini-label">Highlights</span><strong>{project.highlights.join(' · ')}</strong></div>
        </div>

        <div className="case-study__content">
          <section>
            <span className="case-study__number">01</span>
            <h2>Overview</h2>
            <p>{project.caseStudy.overview}</p>
          </section>
          <section>
            <span className="case-study__number">02</span>
            <h2>The problem</h2>
            <p>{project.caseStudy.problem}</p>
          </section>
          <section className="case-study__approach">
            <span className="case-study__number">03</span>
            <h2>How I approached it</h2>
            <div className="case-study__approach-grid">
              {project.caseStudy.approach.map((step, stepIndex) => (
                <div key={step.title} className="case-study__step">
                  <span>0{stepIndex + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="case-study__split">
            <div>
              <span className="case-study__number">04</span>
              <h2>Architecture</h2>
              <ul className="case-study__list">
                {project.caseStudy.architecture.map((item) => (
                  <li key={item}><Check size={14} aria-hidden="true" />{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="case-study__number">05</span>
              <h2>Outcome</h2>
              <ul className="case-study__list">
                {project.caseStudy.outcome.map((item) => (
                  <li key={item}><Check size={14} aria-hidden="true" />{item}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <div className="case-study__links card-surface">
          <div>
            <span className="mini-label">Explore further</span>
            <h3>Open the real thing</h3>
          </div>
          <div className="case-study__links-row">
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live app <ArrowUpRight size={14} aria-hidden="true" /></a>}
            {project.repos.map((repo) => (
              <a key={repo.url} href={repo.url} target="_blank" rel="noopener noreferrer">{repo.label} <ArrowUpRight size={14} aria-hidden="true" /></a>
            ))}
          </div>
        </div>

        <Link to={`/projects/${next.slug}`} className="case-study__next">
          <span>Next case study</span>
          <strong>{next.name} <ArrowUpRight size={20} aria-hidden="true" /></strong>
        </Link>
      </div>
    </article>
  );
}
