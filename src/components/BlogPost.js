import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { loadBlogIndex } from '../blog';
import MarkdownBlog from './MarkdownBlog';

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    loadBlogIndex()
      .then((posts) => {
        const match = posts.find((item) => item.slug === slug);
        if (!match) {
          setError('not found');
          return;
        }
        setPost(match);
      })
      .catch(() => setError('could not load post'));
  }, [slug]);

  if (error) {
    return (
      <section className="view-section space-y-6">
        <Link to="/blogs" className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
          ← all notes
        </Link>
        <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>{error}</p>
      </section>
    );
  }

  if (!post) {
    return (
      <section className="view-section">
        <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>loading...</p>
      </section>
    );
  }

  return (
    <article className="view-section space-y-8 max-w-[640px]">
      <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 text-[12.5px] hover:text-[var(--text-primary)] transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <span>←</span>
          <span>all notes</span>
        </Link>
        <span className="text-[11.5px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
          {post.date}
        </span>
      </div>

      <header className="space-y-3">
        <h1 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-snug" style={{ color: 'var(--text-primary)' }}>
          {post.title}
        </h1>
        {post.subtitle && (
          <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{post.subtitle}</p>
        )}
      </header>

      <MarkdownBlog html={post.html} />

      <div className="pt-8 border-t flex items-center justify-between text-[12px]" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
        <span>written by arsalan</span>
        <Link to="/blogs" className="hover:text-[var(--text-primary)] transition-colors">
          return to index ↑
        </Link>
      </div>
    </article>
  );
};

export default BlogPost;
