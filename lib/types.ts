export interface Author {
  name: string;
  bio: string;
  avatar: string;
  twitter?: string;
  github?: string;
  website?: string;
}

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  author: Author;
  coverImage?: string;
  readingTime: string;
}

export interface PostFrontmatter {
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  author: Author;
  coverImage?: string;
}

export interface TocItem {
  id: string;
  text: string;
  level: number;
}
