import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Command, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { profile } from '@/data/profile';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((element): element is HTMLElement => Boolean(element));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      window.location.href = `/${href}`;
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={cn('navbar', scrolled && 'navbar--scrolled')}>
      <div className="container navbar__inner">
        <Link to="/" className="brand" aria-label="Irumva Hirwa Moses — home">
          <span className="brand__mark">
            <img src="/images/profile/avatar.webp" alt="" aria-hidden="true" width="34" height="34" />
          </span>
          <span className="brand__name">
            IRUMVA<span className="brand__dot">.</span>
          </span>
          <span className="brand__card">
            <span className="brand__card-head">
              <img src="/images/profile/avatar.webp" alt="" aria-hidden="true" width="42" height="42" />
              <span>
                <strong>{profile.name}</strong>
                <span>
                  {profile.role} · {profile.location}
                </span>
              </span>
            </span>
            <span className="brand__card-bio">
              {profile.bio.map((paragraph) => (
                <span key={paragraph}>{paragraph}</span>
              ))}
            </span>
            <span className="brand__card-stack">
              {profile.stackSummary.slice(0, 7).map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </span>
          </span>
        </Link>

        <nav className="navbar__links" aria-label="Primary navigation">
          {links.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => scrollTo(link.href)}
              className={cn('navbar__link', active === link.href && 'navbar__link--active')}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="navbar__actions">
          <span className="navbar__availability" title={profile.availability}>
            <span className="pulse-dot" aria-hidden="true" />
            Available
          </span>
          <button
            type="button"
            className="icon-btn navbar__command"
            onClick={onOpenCommand}
            aria-label="Open command palette (Ctrl or Command + K)"
            title="Command palette · ⌘K"
          >
            <Command size={17} aria-hidden="true" />
          </button>
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -60, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 60, scale: 0.7 }}
                transition={{ duration: 0.2 }}
              >
                {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
          <Button className="navbar__cta" size="sm" onClick={() => scrollTo('#contact')} iconRight={<ArrowUpRight size={15} />}>
            Let&apos;s talk
          </Button>
          <button
            type="button"
            className="icon-btn navbar__menu"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container mobile-menu__inner">
              {links.map((link, index) => (
                <motion.button
                  key={link.href}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <span className="mobile-menu__index">0{index + 1}</span>
                  {link.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </motion.button>
              ))}
              <div className="mobile-menu__foot">
                <span className="pulse-dot" aria-hidden="true" /> Open to new opportunities
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
