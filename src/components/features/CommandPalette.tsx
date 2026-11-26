import { useEffect, useMemo, useRef, useState, type ComponentType, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Bot, Download, Mail, Moon, Search, Sun, TerminalSquare } from 'lucide-react';
import { GithubIcon as Github } from '@/components/ui/BrandIcons';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { useTheme } from '@/context/ThemeContext';
import { useCopy } from '@/hooks/useCopy';
import { cn } from '@/lib/utils';

interface Action {
  id: string;
  label: string;
  group: string;
  hint?: string;
  icon: ComponentType<{ size?: number }>;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
  onOpenAssistant: () => void;
}

export function CommandPalette({ open, onClose, onOpenTerminal, onOpenAssistant }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { theme, toggleTheme } = useTheme();
  const { copy } = useCopy();
  const navigate = useNavigate();

  const goTo = (hash: string) => {
    onClose();
    if (window.location.pathname !== '/') {
      window.location.href = `/${hash}`;
      return;
    }
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
  };

  const actions = useMemo<Action[]>(() => [
    { id: 'about', label: 'Go to About', group: 'Navigate', icon: ArrowRight, run: () => goTo('#about') },
    { id: 'work', label: 'Go to Selected work', group: 'Navigate', icon: ArrowRight, run: () => goTo('#work') },
    { id: 'skills', label: 'Go to Toolkit', group: 'Navigate', icon: ArrowRight, run: () => goTo('#skills') },
    { id: 'github', label: 'Go to GitHub activity', group: 'Navigate', icon: Github, run: () => goTo('#github') },
    { id: 'experience', label: 'Go to Experience', group: 'Navigate', icon: ArrowRight, run: () => goTo('#experience') },
    { id: 'architecture', label: 'Go to Architecture explorer', group: 'Navigate', icon: ArrowRight, run: () => goTo('#architecture') },
    { id: 'writing', label: 'Go to Writing', group: 'Navigate', icon: ArrowRight, run: () => goTo('#writing') },
    { id: 'contact', label: 'Go to Contact', group: 'Navigate', icon: Mail, run: () => goTo('#contact') },
    { id: 'terminal', label: 'Open developer terminal', group: 'Actions', hint: 'interactive shell', icon: TerminalSquare, run: () => { onClose(); onOpenTerminal(); } },
    { id: 'assistant', label: 'Ask the portfolio assistant', group: 'Actions', icon: Bot, run: () => { onClose(); onOpenAssistant(); } },
    { id: 'theme', label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`, group: 'Actions', icon: theme === 'dark' ? Sun : Moon, run: () => { toggleTheme(); onClose(); } },
    { id: 'email', label: 'Copy email address', group: 'Actions', hint: profile.email, icon: Mail, run: () => { copy(profile.email, 'Email copied'); onClose(); } },
    { id: 'cv', label: 'Download CV', group: 'Actions', icon: Download, run: () => { window.open(profile.cvUrl, '_blank', 'noopener,noreferrer'); onClose(); } },
    ...projects.filter((project) => project.featured).map<Action>((project) => ({
      id: `project-${project.slug}`,
      label: `Open case study: ${project.name}`,
      group: 'Case studies',
      icon: ArrowRight,
      run: () => { navigate(`/projects/${project.slug}`); onClose(); },
    })),
  ], [theme, copy, navigate, onClose, onOpenAssistant, onOpenTerminal, toggleTheme]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return actions;
    return actions.filter((action) => `${action.label} ${action.group} ${action.hint ?? ''}`.toLowerCase().includes(needle));
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onClose();
      }
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % Math.max(results.length, 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + Math.max(results.length, 1)) % Math.max(results.length, 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      results[activeIndex]?.run();
    } else if (event.key === 'Escape') {
      onClose();
    }
  };

  let lastGroup = '';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          >
            <div className="palette__input">
              <Search size={18} aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search pages, actions, projects..."
                aria-label="Search commands"
              />
              <kbd>ESC</kbd>
            </div>
            <div className="palette__results">
              {results.length === 0 ? (
                <p className="palette__empty">No commands match “{query}”.</p>
              ) : (
                results.map((action, index) => {
                  const showGroup = action.group !== lastGroup;
                  lastGroup = action.group;
                  const Icon = action.icon;
                  return (
                    <div key={action.id}>
                      {showGroup && <span className="palette__group">{action.group}</span>}
                      <button
                        type="button"
                        className={cn('palette__item', index === activeIndex && 'palette__item--active')}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={action.run}
                      >
                        <span className="palette__item-icon"><Icon size={15} aria-hidden="true" /></span>
                        <span>{action.label}</span>
                        {action.hint && <small>{action.hint}</small>}
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
            <div className="palette__foot">
              <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
              <span><kbd>↵</kbd> select</span>
              <span><kbd>Ctrl</kbd><kbd>K</kbd> toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
