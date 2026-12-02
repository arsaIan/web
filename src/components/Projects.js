import React from 'react';
import { PROJECTS } from '../data';

const Projects = () => {
  const last = String(PROJECTS.length).padStart(2, '0');

  return (
    <section className="view-section space-y-8">
      <div className="flex items-baseline justify-between border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
        <div>
          <h2 className="text-[18px] font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            projects
          </h2>
          <p className="text-[12.5px] mt-1" style={{ color: 'var(--text-muted)' }}>
            architectural index of selected builds & experiments.
          </p>
        </div>
        <span className="text-[11.5px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
          [01 — {last}]
        </span>
      </div>

      <div>
        {PROJECTS.map((project, index) => {
          const id = String(index + 1).padStart(2, '0');
          return (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-left group py-4 px-3 -mx-3 border-b cursor-pointer block shadow-none"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-3.5 min-w-0">
                  <span className="text-[11px] tabular-nums shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {id}
                  </span>
                  <span
                    className="text-[14.5px] font-medium group-hover:text-[var(--accent-kashmir)] transition-colors"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </span>
                  <div className="hidden md:flex items-center gap-1.5">
                    {project.stack.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10.5px] px-1.5 py-0.5 rounded border"
                        style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span
                  className="text-[12px] opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all pl-7 sm:pl-0 shadow-none"
                  style={{ color: 'var(--text-primary)' }}
                >
                  ↗
                </span>
              </div>
              <p className="text-[13px] mt-1.5 pl-7 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {project.summary || project.description}
              </p>
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
