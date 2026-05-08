import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { Post, PostFrontmatter } from './types';

const postsDirectory = path.join(process.cwd(), 'content/posts');

function getPostFiles(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  return fs.readdirSync(postsDirectory).filter(function(f) {
    return f.endsWith('.md');
  });
}

export function getAllPosts(): Post[] {
  const files = getPostFiles();

  const posts: Post[] = [];
  for (const filename of files) {
    const slug = filename.replace(/\.md$/, '');
    const post = getPostBySlug(slug);
    if (post !== null) {
      posts.push(post);
    }
  }

  return posts.sort(function(a, b) {
    return a.date < b.date ? 1 : -1;
  });
}

export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(postsDirectory, slug + '.md');
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const parsed = matter(fileContents);
  const frontmatter = parsed.data as PostFrontmatter;
  const content = parsed.content;
  const stats = readingTime(content);

  return {
    slug,
    title: frontmatter.title,
    date: frontmatter.date,
    excerpt: frontmatter.excerpt,
    content,
    tags: frontmatter.tags || [],
    author: frontmatter.author,
    coverImage: frontmatter.coverImage,
    readingTime: stats.text,
  };
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter(function(post) {
    return post.tags.some(function(t) {
      return t.toLowerCase() === tag.toLowerCase();
    });
  });
}

export function getAllTags(): Array<{ tag: string; count: number }> {
  const posts = getAllPosts();
  const tagMap = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.tags) {
      const current = tagMap.get(tag) || 0;
      tagMap.set(tag, current + 1);
    }
  }

  const result: Array<{ tag: string; count: number }> = [];
  tagMap.forEach(function(count, tag) {
    result.push({ tag, count });
  });

  return result.sort(function(a, b) {
    return b.count - a.count;
  });
}

export function searchPosts(query: string): Post[] {
  const q = query.toLowerCase().trim();
  if (!q) {
    return getAllPosts();
  }

  return getAllPosts().filter(function(post) {
    return (
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.content.toLowerCase().includes(q) ||
      post.tags.some(function(tag) {
        return tag.toLowerCase().includes(q);
      })
    );
  });
}

export function getAllSlugs(): string[] {
  return getPostFiles().map(function(f) {
    return f.replace(/\.md$/, '');
  });
}
