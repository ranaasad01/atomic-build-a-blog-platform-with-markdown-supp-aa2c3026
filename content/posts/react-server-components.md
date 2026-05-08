---
title: "React Server Components: The Mental Model You Need"
date: "2024-04-10"
excerpt: "Understanding React Server Components from first principles — when to use them, how they differ from client components, and patterns for building hybrid applications."
tags: ["React", "Next.js", "Performance", "Web Development"]
coverImage: "/images/react-server-components-explained.jpg"
author:
  name: "Sam Chen"
  bio: "UI/UX engineer specializing in design systems, accessibility, and frontend performance."
  avatar: "/images/author-sam-chen.jpg"
  twitter: "samchen_ui"
  github: "samchen"
---

# React Server Components: The Mental Model You Need

React Server Components (RSC) represent the most significant shift in React's architecture since hooks. Understanding them deeply will change how you think about building React applications.

## The Core Distinction

The fundamental question is: **where does this component render?**

```
Server Components          Client Components
─────────────────          ─────────────────
Run on server only         Run on client (and server for SSR)
Can be async               Cannot be async
Access server resources    Access browser APIs
No event handlers          Can use event handlers
No useState/useEffect      Can use all hooks
Zero JS sent to client     JS bundle included
```

## When to Use Each

### Use Server Components for:

```tsx
// ✅ Data fetching
async function PostList() {
  const posts = await db.posts.findMany(); // Direct DB access!
  return <ul>{posts.map(p => <PostItem key={p.id} post={p} />)}</ul>;
}

// ✅ Static content
function PrivacyPolicy() {
  return <article>...</article>; // No interactivity needed
}

// ✅ Large dependencies
import { marked } from 'marked'; // 50KB — stays on server!
async function MarkdownPost({ content }: { content: string }) {
  const html = marked(content);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
```

### Use Client Components for:

```tsx
'use client';

// ✅ Interactivity
function LikeButton({ postId }: { postId: string }) {
  const [liked, setLiked] = useState(false);
  return (
    <button onClick={() => setLiked(!liked)}>
      {liked ? '❤️' : '🤍'} Like
    </button>
  );
}

// ✅ Browser APIs
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      setProgress((window.scrollY / total) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <div style={{ width: `${progress}%` }} className="progress-bar" />;
}
```

## The Composition Pattern

The key insight: **Server Components can render Client Components, but not vice versa** (directly). Use the "children" pattern to compose them:

```tsx
// ✅ Server Component wraps Client Component
async function PostPage({ slug }: { slug: string }) {
  const post = await getPost(slug); // Server-side data fetch
  
  return (
    <article>
      <PostHeader post={post} />
      {/* Client component receives serializable data */}
      <InteractiveContent initialContent={post.content} />
    </article>
  );
}

// ✅ Pass Server Components as children to Client Components
async function Layout({ children }: { children: React.ReactNode }) {
  const user = await getUser(); // Server-side
  
  return (
    <Sidebar user={user}> {/* Client component */}
      {children} {/* Can be Server Components! */}
    </Sidebar>
  );
}
```

## Data Fetching Patterns

### Colocate Data with Components

```tsx
// ✅ Each component fetches its own data
async function AuthorBio({ authorId }: { authorId: string }) {
  const author = await getAuthor(authorId); // Fetched here, not passed down
  return (
    <div>
      <img src={author.avatar} alt={author.name} />
      <p>{author.bio}</p>
    </div>
  );
}
```

### Parallel Fetching

```tsx
async function PostPage({ slug }: { slug: string }) {
  // These run in parallel!
  const [post, relatedPosts, author] = await Promise.all([
    getPost(slug),
    getRelatedPosts(slug),
    getAuthor(slug),
  ]);

  return (
    <div>
      <PostContent post={post} />
      <AuthorCard author={author} />
      <RelatedPosts posts={relatedPosts} />
    </div>
  );
}
```

## Common Mistakes to Avoid

```tsx
// ❌ Don't: Passing non-serializable data to Client Components
<ClientComponent onClick={serverFunction} /> // Functions aren't serializable

// ✅ Do: Use Server Actions for server-side mutations
<ClientComponent action={serverAction} /> // Server Actions are special

// ❌ Don't: Importing Client Components in Server Components unnecessarily
import { useState } from 'react'; // Error! Can't use in Server Components

// ✅ Do: Keep the boundary explicit
'use client'; // At the top of the file
```

## Conclusion

React Server Components aren't just an optimization — they're a new way to think about the client-server boundary. By keeping heavy computation, data fetching, and large dependencies on the server, you can build applications that are both more capable and faster for users.

The mental model shift takes time, but once it clicks, you'll wonder how you built React apps without it.
