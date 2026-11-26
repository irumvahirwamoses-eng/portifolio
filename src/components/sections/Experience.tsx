import { Award, BookOpen, BriefcaseBusiness, Rocket, Target } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

const principles = [
  { icon: Target, title: 'Clarity over cleverness', detail: 'The right abstraction is the one the next developer can understand.' },
  { icon: Rocket, title: 'Ship, then sharpen', detail: 'Real feedback beats another week of hypothetical refinement.' },
  { icon: BriefcaseBusiness, title: 'Own the outcome', detail: 'From schema to deploy, I stay accountable for how it behaves.' },
];

export function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          eyebrow="05 / Experience"
          title={
            <span id="experience-title">
              The work behind <span className="text-accent">the work.</span>
            </span>
          }
          description="Roles, credentials and milestones — the context behind the products you just saw."
        />

        <div className="experience__layout">
          <div className="timeline">
            <Reveal className="timeline__item">
              <div className="timeline__marker">
                <BriefcaseBusiness size={17} aria-hidden="true" />
              </div>
              <div className="timeline__content card-surface">
                <span className="timeline__period">{profile.experience[0].period}</span>
                <h3>{profile.experience[0].role}</h3>
                <span className="timeline__org">{profile.experience[0].org}</span>
                <p>{profile.experience[0].description}</p>
                <ul>
                  {profile.experience[0].highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal className="timeline__item" delay={0.08}>
              <div className="timeline__marker timeline__marker--accent">
                <Award size={17} aria-hidden="true" />
              </div>
              <div className="timeline__content card-surface">
                <span className="timeline__period">{profile.certifications[0].year} · Certification</span>
                <h3>{profile.certifications[0].title}</h3>
                <span className="timeline__org">{profile.certifications[0].org}</span>
                <p>{profile.certifications[0].detail}. A verified credential from the Sixcode platform for full-stack development.</p>
                <a href={profile.certifications[0].href} target="_blank" rel="noopener noreferrer">
                  Verify credential <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>

            <Reveal className="timeline__item" delay={0.12}>
              <div className="timeline__marker">
                <BookOpen size={17} aria-hidden="true" />
              </div>
              <div className="timeline__content card-surface">
                <span className="timeline__period">Foundations · Ongoing</span>
                <h3>Education &amp; professional development</h3>
                <span className="timeline__org">Programming · Web · Databases · Systems</span>
                <p>
                  Focused study in programming, web application development, databases and software engineering principles,
                  with continuous self-directed work in cloud technologies and system architecture.
                </p>
              </div>
            </Reveal>

            <Reveal className="timeline__item" delay={0.16}>
              <div className="timeline__marker timeline__marker--accent">
                <Rocket size={17} aria-hidden="true" />
              </div>
              <div className="timeline__content card-surface">
                <span className="timeline__period">2025 — 2026 · Milestones</span>
                <h3>Five products, live and maintained</h3>
                <span className="timeline__org">Isomero · Bika · Printinga · Wchat · Korana</span>
                <p>{profile.achievements[0]}</p>
                <div className="timeline__chips">
                  {profile.stackSummary.slice(0, 6).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="experience__aside">
            <div className="principles card-surface">
              <span className="mini-label">How I work</span>
              <h3>Three rules I keep.</h3>
              {principles.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="principle">
                  <span className="principle__icon"><Icon size={16} aria-hidden="true" /></span>
                  <div>
                    <strong>{title}</strong>
                    <p>{detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="experience__quote card-surface">
              <span className="experience__quote-mark" aria-hidden="true">“</span>
              <p>I would rather build one tool that people use every day than ten demos that sit in a folder.</p>
              <span>— Irumva</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
