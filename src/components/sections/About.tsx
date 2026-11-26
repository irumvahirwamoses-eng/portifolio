import { Award, BookOpen, Compass, Quote, Sparkles } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          eyebrow="01 / About"
          title={
            <span id="about-title">
              Engineer by practice, <span className="text-accent">curious by default.</span>
            </span>
          }
          description="A little context on how I work, what I have built, and where I am heading next."
        />

        <div className="bento about__grid">
          <Reveal className="bento__card about__bio">
            <div className="about__bio-top">
              <div className="about__monogram" aria-hidden="true">
                {profile.initials}
              </div>
              <div>
                <span className="mini-label">Currently</span>
                <h3>{profile.name}</h3>
                <p>{profile.role} · {profile.location}</p>
              </div>
            </div>
            <div className="about__bio-copy">
              {profile.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
            <div className="about__tags">
              {profile.stackSummary.slice(0, 9).map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </Reveal>

          <Reveal className="bento__card about__journey" delay={0.08}>
            <div className="card-heading">
              <span className="card-heading__icon">
                <Compass size={17} aria-hidden="true" />
              </span>
              <div>
                <span className="mini-label">The path so far</span>
                <h3>Career journey</h3>
              </div>
            </div>
            <ol className="journey-list">
              {profile.journey.map((step) => (
                <li key={step.chapter}>
                  <span className="journey-list__index">{step.chapter}</span>
                  <div>
                    <div className="journey-list__head">
                      <strong>{step.title}</strong>
                      <span>{step.period}</span>
                    </div>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="bento__card about__education" delay={0.12}>
            <div className="card-heading">
              <span className="card-heading__icon">
                <BookOpen size={17} aria-hidden="true" />
              </span>
              <div>
                <span className="mini-label">Always learning</span>
                <h3>Education</h3>
              </div>
            </div>
            <div className="education-list">
              {profile.education.map((entry) => (
                <div key={entry.title} className="education-list__item">
                  <strong>{entry.title}</strong>
                  <span>{entry.org}</span>
                  <p>{entry.description}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="bento__card about__achievements" delay={0.16}>
            <div className="card-heading">
              <span className="card-heading__icon">
                <Sparkles size={17} aria-hidden="true" />
              </span>
              <div>
                <span className="mini-label">Proof of work</span>
                <h3>Achievements</h3>
              </div>
            </div>
            <ul className="achievement-list">
              {profile.achievements.slice(0, 4).map((achievement) => (
                <li key={achievement}>
                  <span aria-hidden="true">↗</span>
                  {achievement}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="bento__card about__cert" delay={0.2}>
            <div className="about__cert-top">
              <Award size={22} aria-hidden="true" />
              <span className="badge badge--live">
                <span className="badge__dot" aria-hidden="true" /> Verified
              </span>
            </div>
            <h3>{profile.certifications[0].title}</h3>
            <p>{profile.certifications[0].org} · {profile.certifications[0].detail}</p>
            <a href={profile.certifications[0].href} target="_blank" rel="noopener noreferrer">
              View issuer <span aria-hidden="true">↗</span>
            </a>
          </Reveal>

          <Reveal className="bento__card about__quote" delay={0.24}>
            <Quote size={20} aria-hidden="true" />
            <blockquote>“Ship it, learn from it, then make the next one better.”</blockquote>
            <span>— How I work</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
