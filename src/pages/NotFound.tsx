import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, TerminalSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function NotFound() {
  return (
    <section className="notfound">
      <div className="container notfound__inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="notfound__terminal">
            <span className="notfound__dots" aria-hidden="true"><i /><i /><i /></span>
            <span><TerminalSquare size={13} aria-hidden="true" /> notfound — zsh</span>
          </div>
          <div className="notfound__window">
            <p><span>visitor@irumva:~$</span> cd {location.pathname}</p>
            <p className="notfound__error">bash: cd: no such file or directory</p>
            <p><span>visitor@irumva:~$</span> <b className="notfound__cursor" /></p>
          </div>

          <span className="notfound__number" aria-hidden="true">404</span>
          <h1>This route took a wrong turn.</h1>
          <p>The page you are looking for does not exist — but the good stuff is one click away.</p>
          <div className="notfound__actions">
            <Button href="/" icon={<ArrowLeft size={16} />}>Back to home</Button>
            <Button href="/#work" variant="secondary" iconRight={<ArrowUpRight size={16} />}>See the work</Button>
          </div>
          <Link to="/" className="notfound__brand">IRUMVA<span>.</span></Link>
        </motion.div>
      </div>
    </section>
  );
}
