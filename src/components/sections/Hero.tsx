import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Download, MapPin, Sparkles } from 'lucide-react';
import { profile } from '@/data/profile';
import { Button } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const scrollToWork = () => document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__photo-bg" aria-hidden="true" />
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />
      <div className="hero__outline" aria-hidden="true">
        IRUMVA
      </div>

      <div className="container hero__inner">
        <motion.div className="hero__content" variants={container} initial="hidden" animate="visible">
          <motion.div variants={item} className="hero__status">
            <img className="hero__status-avatar" src="/images/profile/avatar.webp" alt="" aria-hidden="true" width="24" height="24" />
            <span className="pulse-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
            <span className="hero__status-divider" aria-hidden="true" />
            <span>{profile.location}</span>
          </motion.div>

          <h1 id="hero-title" className="hero__title">
            <motion.span variants={item} className="hero__title-line">
              {profile.heroLineOne}
            </motion.span>
            <motion.span variants={item} className="hero__title-line hero__title-line--accent">
              {profile.heroLineTwo}
              <span className="hero__title-cursor" aria-hidden="true" />
            </motion.span>
          </h1>

          <motion.p variants={item} className="hero__statement">
            {profile.heroStatement}
          </motion.p>

          <motion.p variants={item} className="hero__role">
            <Sparkles size={15} aria-hidden="true" />
            React · Node.js · TypeScript · Production systems
          </motion.p>

          <motion.div variants={item} className="hero__actions">
            <Button size="lg" onClick={scrollToWork} iconRight={<ArrowDownRight size={18} />}>
              View selected work
            </Button>
            <Button
              size="lg"
              variant="secondary"
              href={profile.cvUrl}
              download="Irumva-Hirwa-Moses-CV.pdf"
              icon={<Download size={17} />}
            >
              Download CV
            </Button>
          </motion.div>

          <motion.div variants={item} className="hero__socials">
            <span className="hero__socials-label">Find me</span>
            {profile.socials.slice(0, 5).map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                <SocialIcon name={social.icon} size={17} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__orbit" aria-hidden="true" />
          <div className="hero__orbit hero__orbit--inner" aria-hidden="true" />

          <motion.div
            className="hero-card hero-card--main"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="hero-card__bar">
              <span className="hero-card__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>profile.ts</span>
              <span className="hero-card__status">● connected</span>
            </div>
            <pre className="hero-card__code" aria-hidden="true">
              <code>
                <span className="tok-key">const</span> engineer = {'{'}
                {'\n'}  <span className="tok-prop">name</span>: <span className="tok-str">&apos;Irumva Hirwa Moses&apos;</span>,{'\n'}
                {'  '}<span className="tok-prop">role</span>: <span className="tok-str">&apos;Full-Stack Developer&apos;</span>,{'\n'}
                {'  '}<span className="tok-prop">ships</span>: <span className="tok-num">5</span> + <span className="tok-str">&apos;production apps&apos;</span>,{'\n'}
                {'  '}<span className="tok-prop">stack</span>: [<span className="tok-str">&apos;React&apos;</span>, <span className="tok-str">&apos;Node&apos;</span>, <span className="tok-str">&apos;TS&apos;</span>],{'\n'}
                {'  '}<span className="tok-prop">available</span>: <span className="tok-bool">true</span>,{'\n'}
                {'}'};
              </code>
            </pre>
            <button type="button" className="hero-card__cta" onClick={onOpenTerminal}>
              <span>Run a command</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </motion.div>

          <motion.div
            className="hero-card hero-card--floating hero-card--stack"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <span className="hero-card__icon">⌘</span>
            <div>
              <strong>Built end to end</strong>
              <span>Schema → API → UI → deploy</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-card hero-card--floating hero-card--location"
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <MapPin size={16} aria-hidden="true" />
            <div>
              <strong>Based in Rwanda</strong>
              <span>Working remotely worldwide</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="container hero__footer">
        <div className="hero__stats">
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <button type="button" className="hero__scroll" onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}>
          <span>Scroll to explore</span>
          <ArrowDownRight size={16} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
