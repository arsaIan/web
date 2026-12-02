import React from 'react';

const MarkdownBlog = ({ html }) => {
  return <div className="blog-md" dangerouslySetInnerHTML={{ __html: html }} />;
};

export default MarkdownBlog;
