import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bot, LoaderCircle, Send, Sparkles, X } from 'lucide-react';
import { getLocalAnswer } from '@/lib/assistant';
import { cn, serverApiAvailable } from '@/lib/utils';

interface Message {
  id: number;
  role: 'assistant' | 'user';
  text: string;
}

const suggestions = [
  'What have you built?',
  'What is your stack?',
  'How can I contact you?',
  'Tell me about your certification',
];

const greeting: Message = {
  id: 0,
  role: 'assistant',
  text: 'Hey — I’m Irumva’s portfolio assistant. Ask me about projects, stack, experience or how to get in touch.',
};

export function Assistant({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [value, setValue] = useState('');
  const [thinking, setThinking] = useState(false);
  const nextId = useRef(1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 160);
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, thinking]);

  const ask = async (question: string) => {
    const clean = question.trim();
    if (!clean || thinking) return;
    setMessages((current) => [...current, { id: nextId.current++, role: 'user', text: clean }]);
    setValue('');
    setThinking(true);

    let answer = getLocalAnswer(clean);
    if (serverApiAvailable) {
      try {
        const response = await fetch('/api/assistant', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: clean }),
        });
        if (response.ok) {
          const data = (await response.json()) as { answer?: string };
          if (data.answer) answer = data.answer;
        }
      } catch {
        /* the local knowledge engine is always available */
      }
    }

    window.setTimeout(() => {
      setMessages((current) => [...current, { id: nextId.current++, role: 'assistant', text: answer }]);
      setThinking(false);
    }, 420);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void ask(value);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="assistant"
            role="dialog"
            aria-label="Portfolio assistant"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 330, damping: 28 }}
          >
            <div className="assistant__header">
              <span className="assistant__avatar"><Bot size={18} aria-hidden="true" /></span>
              <div>
                <strong>Portfolio assistant</strong>
                <span><i aria-hidden="true" /> Online · knows this portfolio</span>
              </div>
              <button type="button" onClick={() => onOpenChange(false)} aria-label="Close assistant">
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="assistant__body" ref={bodyRef}>
              {messages.map((message) => (
                <div key={message.id} className={cn('assistant__message', `assistant__message--${message.role}`)}>
                  {message.role === 'assistant' && <span className="assistant__message-icon"><Sparkles size={12} aria-hidden="true" /></span>}
                  <p>{message.text}</p>
                </div>
              ))}
              {thinking && (
                <div className="assistant__message assistant__message--assistant">
                  <span className="assistant__message-icon"><LoaderCircle className="spin" size={12} aria-hidden="true" /></span>
                  <p className="assistant__thinking">Thinking…</p>
                </div>
              )}
            </div>

            {messages.length <= 1 && (
              <div className="assistant__suggestions">
                {suggestions.map((suggestion) => (
                  <button key={suggestion} type="button" onClick={() => void ask(suggestion)}>
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            <form className="assistant__input" onSubmit={onSubmit}>
              <input
                ref={inputRef}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Ask anything about my work..."
                aria-label="Ask the assistant"
                maxLength={300}
              />
              <button type="submit" disabled={!value.trim() || thinking} aria-label="Send message">
                <Send size={15} aria-hidden="true" />
              </button>
            </form>
            <span className="assistant__note">Answers are grounded in this portfolio. AI answers available when configured.</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="assistant__launcher"
        onClick={() => onOpenChange(!open)}
        aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? 'close' : 'bot'} initial={{ opacity: 0, rotate: -40 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 40 }}>
            {open ? <X size={20} aria-hidden="true" /> : <Bot size={20} aria-hidden="true" />}
          </motion.span>
        </AnimatePresence>
        {!open && <span className="assistant__launcher-label">Ask AI</span>}
      </motion.button>
    </>
  );
}
