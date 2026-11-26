import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { BackToTop } from '@/components/layout/BackToTop';
import { CommandPalette } from '@/components/features/CommandPalette';
import { Terminal } from '@/components/features/Terminal';
import { Assistant } from '@/components/features/Assistant';
import { Home } from '@/pages/Home';
import { ProjectDetail } from '@/pages/ProjectDetail';
import { BlogPost } from '@/pages/BlogPost';
import { NotFound } from '@/pages/NotFound';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

function Shell() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
      if (event.key === 'Escape') setPaletteOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openTerminal = useCallback(() => {
    setPaletteOpen(false);
    setTerminalOpen(true);
  }, []);

  return (
    <>
      <div className="site-backdrop" aria-hidden="true" />
      <ScrollManager />
      <ScrollProgress />
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar onOpenCommand={() => setPaletteOpen(true)} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home onOpenTerminal={openTerminal} />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
      <Assistant open={assistantOpen} onOpenChange={setAssistantOpen} />
      <Terminal open={terminalOpen} onClose={() => setTerminalOpen(false)} onOpenAssistant={() => setAssistantOpen(true)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenTerminal={openTerminal}
        onOpenAssistant={() => setAssistantOpen(true)}
      />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <Shell />
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
