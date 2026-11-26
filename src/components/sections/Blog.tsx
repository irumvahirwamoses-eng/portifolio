import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, BookOpenText, Search, X } from 'lucide-react';
import { posts, postTags } from '@/data/posts';
import { cn, formatDate } from '@/lib/utils';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Blog() {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('All');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag = tag === 'All' || post.tags.includes(tag);
      const matchesQuery =
        !needle ||
        post.title.toLowerCase().includes(needle) ||
        post.excerpt.toLowerCase().includes(needle) ||
        post.tags.some((item) => item.toLowerCase().includes(needle));
      return matchesTag && matchesQuery;
    });
  }, [query, tag]);

  const featured = filtered.find((post) => post.featured) ?? filtered[0];
  const rest = filtered.filter((post) => post.slug !== featured?.slug);

  return (
    <section className="section blog" id="writing" aria-labelledby="writing-title">
      <div className="container">
        <SectionHeading
          eyebrow="07 / Writing"
          title={
            <span id="writing-title">
              Notes from <span className="text-accent">the terminal.</span>
            </span>
          }
          description="Practical writing about architecture, APIs, React and the craft of building products that last."
        />

        <div className="blog__toolbar">
          <label className="blog__search">
            <Search size={16} aria-hidden="true" />
            <span className="sr-only">Search articles</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles, topics, tags..."
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </label>
          <div className="filter-chips filter-chips--small" role="group" aria-label="Filter articles by tag">
            {postTags.slice(0, 7).map((item) => (
              <button
                key={item}
                type="button"
                className={cn('filter-chip', tag === item && 'filter-chip--active')}
                onClick={() => setTag(item)}
                aria-pressed={tag === item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              className="blog__empty card-surface"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <BookOpenText size={24} aria-hidden="true" />
              <h3>No articles found</h3>
              <p>Try a different search term or clear the tag filter.</p>
              <button type="button" onClick={() => { setQuery(''); setTag('All'); }}>
                Reset filters
              </button>
            </motion.div>
          ) : (
            <motion.div key={`${query}-${tag}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {featured && (
                <Link to={`/blog/${featured.slug}`} className="blog__featured card-surface">
                  <div className="blog__featured-top">
                    <span className="badge badge--accent">Featured</span>
                    <span>{formatDate(featured.date)}</span>
                  </div>
                  <h3>{featured.title}</h3>
                  <p>{featured.excerpt}</p>
                  <div className="blog__featured-foot">
                    <div className="blog__tags">
                      {featured.tags.map((item) => <span key={item}>{item}</span>)}
                    </div>
                    <span className="blog__read">
                      {featured.readTime} <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              )}

              <div className="blog__list">
                {rest.map((post, index) => (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link to={`/blog/${post.slug}`} className="blog__row card-surface">
                      <span className="blog__row-index">0{index + 2}</span>
                      <div>
                        <div className="blog__row-meta">
                          <span>{formatDate(post.date)}</span>
                          <span>·</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3>{post.title}</h3>
                        <p>{post.excerpt}</p>
                        <div className="blog__tags">
                          {post.tags.map((item) => <span key={item}>{item}</span>)}
                        </div>
                      </div>
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
