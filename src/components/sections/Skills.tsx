import { useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Layers3 } from 'lucide-react';
import { skillCategories, stackMarquee } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

export function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const active = skillCategories.find((category) => category.id === activeId) ?? skillCategories[0];

  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...stackMarquee, ...stackMarquee].map((tech, index) => (
            <span key={`${tech}-${index}`}>
              {tech}
              <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <SectionHeading
          eyebrow="02 / Toolkit"
          title={
            <span id="skills-title">
              Tools I use to <span className="text-accent">build the whole thing.</span>
            </span>
          }
          description="From the first schema to the final deploy — a practical, battle-tested stack."
        />

        <div className="skills__layout">
          <div className="skills__rail" role="tablist" aria-label="Skill categories">
            {skillCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeId === category.id}
                className={cn('skills__rail-btn', activeId === category.id && 'skills__rail-btn--active')}
                onClick={() => setActiveId(category.id)}
                style={{ '--cat-accent': category.accent } as CSSProperties}
              >
                <span className="skills__rail-dot" aria-hidden="true" />
                <span>
                  <strong>{category.label}</strong>
                  <small>{category.skills.length} technologies</small>
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            ))}

            <div className="skills__note">
              <Layers3 size={18} aria-hidden="true" />
              <p>
                I pick tools for the problem, not the trend. The through-line is simple systems, typed contracts and fast feedback.
              </p>
            </div>
          </div>

          <div className="skills__panel" role="tabpanel" aria-label={`${active.label} skills`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
              >
                <div className="skills__panel-head">
                  <div>
                    <span className="mini-label" style={{ color: active.accent }}>{active.label} / stack</span>
                    <h3>{active.description}</h3>
                  </div>
                  <span className="skills__count">0{active.skills.length}</span>
                </div>
                <div className="skills__cards">
                  {active.skills.map((skill, index) => (
                    <motion.article
                      key={skill.name}
                      className="skill-card"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                      style={{ '--cat-accent': active.accent } as CSSProperties}
                      whileHover={{ y: -4 }}
                    >
                      <div className="skill-card__top">
                        <span className="skill-card__index">0{index + 1}</span>
                        <span className="skill-card__level">{skill.level}/5</span>
                      </div>
                      <h4>{skill.name}</h4>
                      <p>{skill.detail}</p>
                      <div className="skill-card__bar" aria-label={`${skill.name} proficiency: ${skill.level} out of 5`}>
                        <span style={{ width: `${skill.level * 20}%` }} />
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
