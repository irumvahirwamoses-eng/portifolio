import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '@/data/profile';
import { SocialIcon } from '@/components/ui/SocialIcon';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <span className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              Say hello
            </span>
            <h2 className="footer__headline">
              Let&apos;s make something <span>worth shipping.</span>
            </h2>
          </div>
          <a className="footer__mail" href={`mailto:${profile.email}`}>
            <Mail size={18} aria-hidden="true" />
            {profile.email}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          IRUMVA<span>.</span>
        </div>

        <div className="footer__bottom">
          <div className="footer__identity">
            <span className="brand__mark">IM</span>
            <div>
              <strong>{profile.name}</strong>
              <span>
                <MapPin size={12} aria-hidden="true" /> {profile.location}
              </span>
            </div>
          </div>

          <nav className="footer__links" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <a href="/#work">Work</a>
            <a href="/#writing">Writing</a>
            <a href={profile.cvUrl} download>
              Résumé
            </a>
          </nav>

          <div className="footer__socials">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                <SocialIcon name={social.icon} size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer__legal">
          <span>© {new Date().getFullYear()} {profile.name}. Built with intention.</span>
          <span>Designed &amp; engineered from scratch · React · TypeScript · Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
