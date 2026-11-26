import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, TerminalSquare, X } from 'lucide-react';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { skillCategories } from '@/data/skills';
import { useTheme } from '@/context/ThemeContext';
import { useToast } from '@/context/ToastContext';
import { cn } from '@/lib/utils';

interface Line {
  id: number;
  type: 'input' | 'output' | 'error' | 'accent';
  text: string;
}

const commands = [
  'help', 'about', 'whoami', 'skills', 'projects', 'open', 'experience', 'contact',
  'github', 'theme', 'cv', 'clear', 'date', 'echo', 'ls', 'cat', 'assistant', 'exit',
];

const welcome: Line[] = [
  { id: 1, type: 'accent', text: 'Irumva Terminal v1.0 — portfolio shell' },
  { id: 2, type: 'output', text: 'Type "help" for available commands. Try "projects" or "open isomero".' },
];

interface TerminalProps {
  open: boolean;
  onClose: () => void;
  onOpenAssistant: () => void;
}

export function Terminal({ open, onClose, onOpenAssistant }: TerminalProps) {
  const [lines, setLines] = useState<Line[]>(welcome);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(3);
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 120);
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [lines]);

  const push = (text: string, type: Line['type'] = 'output') => {
    setLines((current) => [...current, { id: nextId.current++, text, type }]);
  };

  const run = (raw: string) => {
    const input = raw.trim();
    if (!input) return;
    push(`visitor@irumva:~$ ${input}`, 'input');
    const [command, ...args] = input.toLowerCase().split(/\s+/);
    const argument = args.join(' ');

    switch (command) {
      case 'help':
        push(`Available: ${commands.join(', ')}`, 'accent');
        push('Tip: use ↑ / ↓ for history and Tab to autocomplete.', 'output');
        break;
      case 'about':
      case 'whoami':
        push(`${profile.name} — ${profile.role}. ${profile.bio[0]}`, 'output');
        break;
      case 'skills': {
        const category = skillCategories.find((item) => item.id === argument);
        if (category) push(`${category.label}: ${category.skills.map((s) => s.name).join(' · ')}`, 'accent');
        else push(`Categories: ${skillCategories.map((item) => item.id).join(', ')} — try "skills frontend".`, 'output');
        break;
      }
      case 'projects':
        projects.slice(0, 5).forEach((project) => push(`${project.name.padEnd(12)} ${project.status.padEnd(14)} ${project.liveUrl ?? 'source only'}`));
        push('Run "open <name>" to read a case study.', 'accent');
        break;
      case 'open': {
        const project = projects.find((item) => item.slug === argument || item.name.toLowerCase() === argument);
        if (project) {
          push(`Opening case study: ${project.name}...`, 'accent');
          onClose();
          navigate(`/projects/${project.slug}`);
        } else push(`Unknown project "${argument}". Try "projects".`, 'error');
        break;
      }
      case 'experience':
        push(`${profile.experience[0].role} · ${profile.experience[0].org} · ${profile.experience[0].period}`, 'accent');
        profile.experience[0].highlights.forEach((item) => push(`  — ${item}`));
        break;
      case 'contact':
        push(`Email: ${profile.email}`, 'accent');
        push(`WhatsApp: ${profile.phone}`, 'output');
        push(`GitHub: ${profile.socials[0].href}`, 'output');
        break;
      case 'github':
        push(profile.socials[0].href, 'accent');
        window.open(profile.socials[0].href, '_blank', 'noopener,noreferrer');
        break;
      case 'theme':
        if (argument === 'dark' || argument === 'light') {
          if (theme !== argument) toggleTheme();
          push(`Theme set to ${argument}.`, 'accent');
        } else {
          toggleTheme();
          push(`Theme switched to ${theme === 'dark' ? 'light' : 'dark'}.`, 'accent');
        }
        break;
      case 'cv':
        window.open(profile.cvUrl, '_blank', 'noopener,noreferrer');
        push('Opening CV in a new tab.', 'accent');
        break;
      case 'date':
        push(new Date().toLocaleString(), 'output');
        break;
      case 'echo':
        push(argument || '', 'output');
        break;
      case 'ls':
        push(['about', 'work', 'skills', 'github', 'experience', 'architecture', 'writing', 'contact'].join('   '), 'accent');
        break;
      case 'cat': {
        const files: Record<string, string> = {
          'profile.txt': `${profile.name}\n${profile.role}\n${profile.location}`,
          'stack.txt': profile.stackSummary.join(', '),
          'status.txt': 'available for new opportunities',
        };
        if (files[argument]) files[argument].split('\n').forEach((line) => push(line));
        else push(`cat: ${argument || 'missing file'}: No such file`, 'error');
        break;
      }
      case 'assistant':
        push('Opening the portfolio assistant...', 'accent');
        onOpenAssistant();
        break;
      case 'clear':
        setLines([]);
        break;
      case 'exit':
      case 'close':
        onClose();
        break;
      case 'sudo':
        push('Nice try. Permissions denied: you are already the main character.', 'error');
        toast({ title: 'Permission denied', description: 'This terminal runs on good vibes only.', variant: 'info' });
        break;
      default:
        push(`Command not found: ${command}. Type "help".`, 'error');
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      run(value);
      if (value.trim()) {
        setHistory((current) => [value.trim(), ...current].slice(0, 30));
        setHistoryIndex(-1);
      }
      setValue('');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      if (next >= 0) {
        setHistoryIndex(next);
        setValue(history[next]);
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setValue(next >= 0 ? history[next] : '');
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const match = commands.find((command) => command.startsWith(value.toLowerCase()));
      if (match) setValue(match);
    } else if (event.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="terminal-window"
          role="dialog"
          aria-label="Interactive developer terminal"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        >
          <div className="terminal-window__bar">
            <span className="terminal-window__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="terminal-window__title">
              <TerminalSquare size={14} aria-hidden="true" /> visitor@irumva — zsh
            </span>
            <div>
              <button type="button" onClick={onClose} aria-label="Minimize terminal"><Minus size={15} aria-hidden="true" /></button>
              <button type="button" onClick={onClose} aria-label="Close terminal"><X size={15} aria-hidden="true" /></button>
            </div>
          </div>
          <div className="terminal-window__body" ref={bodyRef} onClick={() => inputRef.current?.focus()}>
            {lines.map((line) => (
              <div key={line.id} className={cn('terminal-line', `terminal-line--${line.type}`)}>
                {line.text}
              </div>
            ))}
            <div className="terminal-prompt">
              <span>visitor@irumva:~$</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                onKeyDown={onKeyDown}
                aria-label="Terminal command"
                autoComplete="off"
                spellCheck={false}
              />
              <span className="terminal-cursor" aria-hidden="true" />
            </div>
          </div>
          <div className="terminal-window__foot">
            <span>↑↓ history</span>
            <span>Tab complete</span>
            <span>Esc close</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
