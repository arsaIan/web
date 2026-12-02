import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadBlogIndex } from '../blog';

const Blogs = () => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    loadBlogIndex()
      .then(setPosts)
      .catch(() => setError('could not load posts'));
  }, []);

  return (
    <section className="view-section space-y-8">
      <div className="flex items-baseline justify-between border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
        <div>
          <h2 className="text-[18px] font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            blog
          </h2>
          <p className="text-[12.5px] mt-1" style={{ color: 'var(--text-muted)' }}>
            field notes on software, cinema, and quiet places.
          </p>
        </div>
        <span className="text-[11.5px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
          {String(posts.length).padStart(2, '0')} {posts.length === 1 ? 'essay' : 'essays'}
        </span>
      </div>

      {error && (
        <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>{error}</p>
      )}

      {!error && posts.length === 0 && (
        <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>coming soon...</p>
      )}

      <div>
        {posts.map((post) => (
          <Link
            key={post.slug}
            to={`/blogs/${post.slug}`}
            className="w-full text-left group py-4 px-3 -mx-3 border-b cursor-pointer flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 shadow-none"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div className="space-y-1">
              <div className="text-[14px] font-medium group-hover:text-[var(--accent-kashmir)] transition-colors" style={{ color: 'var(--text-primary)' }}>
                {post.title}
              </div>
              {post.subtitle && (
                <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>{post.subtitle}</div>
              )}
            </div>
            <div className="text-[11.5px] shrink-0 tabular-nums sm:text-right" style={{ color: 'var(--text-muted)' }}>
              {post.date}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Blogs;
