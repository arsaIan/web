const escapeHtml = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const safeUrl = (href) => (/^(https?:|mailto:|\/|#)/i.test(href) ? href : '#');

const inline = (value) =>
  escapeHtml(value)
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, href) => `<img alt="${alt}" src="${safeUrl(href)}" />`)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => `<a href="${safeUrl(href)}">${label}</a>`)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');

export const markdownToHtml = (markdown) => {
  const fences = [];
  const source = markdown.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const token = `%%FENCE${fences.length}%%`;
    const className = lang ? ` class="language-${escapeHtml(lang)}"` : '';
    fences.push(`<pre><code${className}>${escapeHtml(code.replace(/\n$/, ''))}</code></pre>`);
    return token;
  });

  const blocks = source.split(/\n{2,}/);
  const html = blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      if (/^%%FENCE\d+%%$/.test(trimmed)) return trimmed;
      if (/^---$/.test(trimmed) || /^\*\*\*$/.test(trimmed)) return '<hr />';
      if (/^### /.test(trimmed)) return `<h3>${inline(trimmed.slice(4))}</h3>`;
      if (/^## /.test(trimmed)) return `<h2>${inline(trimmed.slice(3))}</h2>`;
      if (/^# /.test(trimmed)) return `<h1>${inline(trimmed.slice(2))}</h1>`;
      if (/^> /.test(trimmed)) {
        const quote = trimmed
          .split('\n')
          .map((line) => line.replace(/^>\s?/, ''))
          .join(' ');
        return `<blockquote><p>${inline(quote)}</p></blockquote>`;
      }
      if (/^[-*] /.test(trimmed)) {
        const items = trimmed
          .split('\n')
          .filter((line) => /^[-*] /.test(line))
          .map((line) => `<li>${inline(line.replace(/^[-*] /, ''))}</li>`)
          .join('');
        return `<ul>${items}</ul>`;
      }
      if (/^\d+\. /.test(trimmed)) {
        const items = trimmed
          .split('\n')
          .filter((line) => /^\d+\. /.test(line))
          .map((line) => `<li>${inline(line.replace(/^\d+\. /, ''))}</li>`)
          .join('');
        return `<ol>${items}</ol>`;
      }
      return `<p>${inline(trimmed.replace(/\n/g, ' '))}</p>`;
    })
    .join('\n');

  return html.replace(/%%FENCE(\d+)%%/g, (_, index) => fences[Number(index)]);
};

export const parseMarkdown = (raw) => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: raw.trim() };
  }

  const meta = {};
  match[1].split(/\r?\n/).forEach((line) => {
    const index = line.indexOf(':');
    if (index === -1) return;
    const key = line.slice(0, index).trim();
    const value = line.slice(index + 1).trim().replace(/^["']|["']$/g, '');
    meta[key] = value;
  });

  return { meta, body: match[2].trim() };
};

export const slugFromFile = (filename) => filename.replace(/\.md$/i, '');

export const loadBlogIndex = async () => {
  const response = await fetch('/blogs/index.json');
  if (!response.ok) {
    throw new Error('could not load blog index');
  }
  const files = await response.json();
  const posts = await Promise.all(
    files.map(async (file) => {
      const markdownResponse = await fetch(`/blogs/${file}`);
      if (!markdownResponse.ok) {
        throw new Error(`could not load ${file}`);
      }
      const raw = await markdownResponse.text();
      const { meta, body } = parseMarkdown(raw);
      const slug = slugFromFile(file);
      return {
        file,
        slug,
        title: meta.title || slug,
        date: meta.date || '',
        subtitle: meta.subtitle || '',
        body,
        html: markdownToHtml(body),
      };
    })
  );
  return posts;
};
