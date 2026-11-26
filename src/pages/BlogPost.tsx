import { Link, useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Clock3, Link2 } from 'lucide-react';
import { posts, type PostBlock } from '@/data/posts';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { useCopy } from '@/hooks/useCopy';
import { formatDate } from '@/lib/utils';
import { NotFound } from '@/pages/NotFound';

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>;
    case 'p':
      return <p>{block.text}</p>;
    case 'ul':
      return (
        <ul>
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      );
    case 'quote':
      return <blockquote>{block.text}</blockquote>;
    case 'code':
      return <CodeBlock code={block.code} language={block.language} caption={block.caption} />;
  }
}

export function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const { copy } = useCopy();

  if (!post) return <NotFound />;

  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <article className="article">
      <motion.div className="article__progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="container article__container">
        <Link to="/#writing" className="case-study__back">
          <ArrowLeft size={15} aria-hidden="true" /> Back to writing
        </Link>

        <header className="article__header">
          <div className="article__meta">
            <span>{formatDate(post.date)}</span>
            <span>·</span>
            <span><Clock3 size={13} aria-hidden="true" /> {post.readTime}</span>
          </div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="article__tags">
            {post.tags.map((tag) => <span key={tag}>{tag}</span>)}
            <button type="button" onClick={() => void copy(window.location.href, 'Article link copied')}>
              <Link2 size={14} aria-hidden="true" /> Copy link
            </button>
          </div>
        </header>

        <div className="article__body">
          {post.content.map((block, index) => (
            <Block key={index} block={block} />
          ))}
        </div>

        <div className="article__end">
          <span>Thanks for reading.</span>
          <p>Have a different approach? I would love to hear it.</p>
          <a href="mailto:irumvahirwamoses001@gmail.com">Send me a note <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>

        <div className="article__related">
          <span className="mini-label">Keep reading</span>
          <div>
            {related.map((item) => (
              <Link key={item.slug} to={`/blog/${item.slug}`}>
                <span>{item.readTime}</span>
                <strong>{item.title}</strong>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
