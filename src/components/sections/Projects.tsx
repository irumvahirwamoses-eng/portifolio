import { useMemo, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import { GithubIcon as Github } from '@/components/ui/BrandIcons';
import { featuredProjects, projectCategories, type Project, type ProjectCategory } from '@/data/projects';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      className="project-card"
      style={{ '--project-accent': project.accent } as CSSProperties}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      whileHover={{ y: -5 }}
    >
      <Link to={`/projects/${project.slug}`} className="project-card__media" aria-label={`View ${project.name} case study`}>
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} application interface`}
            loading="lazy"
            decoding="async"
            width={1440}
            height={720}
            style={{ backgroundImage: project.tiny ? `url(${project.tiny})` : undefined }}
          />
        ) : (
          <div className="project-card__placeholder">
            <span>{project.name.charAt(0)}</span>
          </div>
        )}
        <span className="project-card__media-overlay" aria-hidden="true" />
        <span className="project-card__view">Case study <ArrowUpRight size={14} aria-hidden="true" /></span>
      </Link>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__category">{project.category}</span>
          <Badge variant="live" dot={project.status.includes('Live')}>
            {project.status}
          </Badge>
        </div>
        <h3>
          <Link to={`/projects/${project.slug}`}>{project.name}</Link>
          <span className="project-card__year">{project.year}</span>
        </h3>
        <p className="project-card__tagline">{project.tagline}</p>
        <p className="project-card__description">{project.description}</p>
        <div className="project-card__stack">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
          {project.stack.length > 4 && <span>+{project.stack.length - 4}</span>}
        </div>
        <div className="project-card__links">
          <Link to={`/projects/${project.slug}`} className="project-card__link">
            Case study <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <div>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live demo`} title="Live demo">
                <Globe2 size={16} aria-hidden="true" />
              </a>
            )}
            {project.repos[0] && (
              <a href={project.repos[0].url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} source code`} title="Source code">
                <Github size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const visible = useMemo(
    () => (filter === 'All' ? featuredProjects : featuredProjects.filter((project) => project.category === filter)),
    [filter],
  );

  return (
    <section className="section projects" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          eyebrow="03 / Selected work"
          title={
            <span id="work-title">
              Products that are <span className="text-accent">actually in use.</span>
            </span>
          }
          description="Five live applications across libraries, schools and collaboration — plus a few experiments that shaped how I work."
        />

        <div className="projects__toolbar">
          <div className="filter-chips" role="group" aria-label="Filter projects">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={cn('filter-chip', filter === category && 'filter-chip--active')}
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
              >
                {category}
                <span>{category === 'All' ? featuredProjects.length : featuredProjects.filter((p) => p.category === category).length}</span>
              </button>
            ))}
          </div>
          <span className="projects__hint">Click a card for the full case study</span>
        </div>

        <motion.div className="projects__grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="projects__more">
          <p>More repositories, including Ishuri, Menya and Agri Connect, are available on GitHub.</p>
          <a href="https://github.com/irumvahirwamoses-eng?tab=repositories" target="_blank" rel="noopener noreferrer">
            Browse all repositories <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
