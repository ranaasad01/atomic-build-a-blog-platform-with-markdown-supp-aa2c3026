import type { TocItem } from './types';

function slugify(text: string): string {
  const noMarkdown = text.split('*').join('').split('_').join('').split('`').join('');
  const lower = noMarkdown.toLowerCase();
  const words = lower.split(/\s+/);
  const dashed = words.join('-');
  let result = '';
  for (let i = 0; i < dashed.length; i++) {
    const c = dashed[i];
    const code = dashed.charCodeAt(i);
    const isLower = code >= 97 && code <= 122;
    const isDigit = code >= 48 && code <= 57;
    const isDash = c === '-';
    if (isLower || isDigit || isDash) {
      result += c;
    }
  }
  return result.replace(/-+/g, '-').trim();
}

export function extractToc(content: string): TocItem[] {
  const items: TocItem[] = [];
  const lines = content.split('\n');

  for (const line of lines) {
    if (line.startsWith('### ')) {
      const text = line.slice(4).trim();
      items.push({ id: slugify(text), text, level: 3 });
    } else if (line.startsWith('## ')) {
      const text = line.slice(3).trim();
      items.push({ id: slugify(text), text, level: 2 });
    }
  }

  return items;
}
