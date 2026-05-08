'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { getAllPosts, getAllTags } from '@/lib/posts';
import { ArrowRight, Sparkles, FileText, Tag, Search, X, Clock, Calendar } from 'lucide-react';

// ── inline helpers ──────────────────────────────────────────────────────────

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

// ── PostCard (inline) ───────────────────────────────────────────────────────

function PostCard({ post }: { post: ReturnType<typeof getAllPosts>[number] }) {
  return (
    <article className="post-card group flex flex-col overflow-hidden">
      {post.coverImage && (
        <Link href={'/blog/' + post.slug} className="block overflow-hidden aspect-video">
          <img src={post.coverImage} alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </Link>
      )}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {post.tags.slice(0, 3).map((tag) => (
            <Link key={tag} href={'/tags/' + encodeURIComponent(tag.toLowerCase())} className="tag-pill">{tag}</Link>
          ))}
        </div>
        <Link href={'/blog/' + post.slug}>
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
            {post.title}
          </h2>
        </Link>
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-4 text-xs text-slate-400 dark:text-slate-500 pt-4 border-t border-slate-100 dark:border-slate-700">
          <span className="flex items-center gap-1.5"><Calendar size={13} />{formatDate(post.date)}</span>
          <span className="flex items-center gap-1.5"><Clock size={13} />{post.readingTime}</span>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <img src={post.author.avatar} alt={post.author.name}
            className="w-7 h-7 rounded-full object-cover bg-slate-200 dark:bg-slate-700" />
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{post.author.name}</span>
        </div>
      </div>
    </article>
  );
}

// ── PostsSection (client search + filter) ──────────────────────────────────

function PostsSection({
  posts,
  tags,
}: {
  posts: ReturnType<typeof getAllPosts>;
  tags: ReturnType<typeof getAllTags>;
}) {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = posts;
    if (activeTag) {
      result = result.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase())
      );
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return result;
  }, [posts, query, activeTag]);

  return (
    <div>
      {/* Search + tag filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative sm:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts…"
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
          {query && (
            <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
              <X size={14} />
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTag(null)}
            className={'px-3 py-1.5 rounded-full text-sm font-medium transition-colors ' + (activeTag === null ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700')}
          >All</button>
          {tags.map(({ tag, count }) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag === activeTag ? null : tag)}
              className={'px-3 py-1.5 rounded-full text-sm font-medium transition-colors ' + (activeTag === tag ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700')}
            >
              {tag} <span className="ml-1 opacity-60 text-xs">({count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      {(query || activeTag) && (
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          {filtered.length} post{filtered.length !== 1 ? 's' : ''} found
          {activeTag ? ' in "' + activeTag + '"' : ''}
          {query ? ' matching "' + query + '"' : ''}
        </p>
      )}

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
            <FileText size={28} className="text-slate-400" />
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">No posts found</p>
          <button onClick={() => { setQuery(''); setActiveTag(null); }}
            className="mt-4 text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => <PostCard key={post.slug} post={post} />)}
        </div>
      )}
    </div>
  );
}

// ── Page (server data + client sections) ───────────────────────────────────

export default function HomePage() {
  const allPosts = getAllPosts();
  const allTags = getAllTags();
  const featured = allPosts[0];

  return (
    <div className="bg-white dark:bg-slate-900">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-6">
              <Sparkles size={14} /> Developer-focused writing
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white leading-tight tracking-tight mb-6">
              Ideas worth{' '}
              <span className="text-indigo-600 dark:text-indigo-400">reading.</span>
            </h1>
            <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed mb-8 max-w-2xl">
              In-depth articles on Next.js, TypeScript, React, and the craft of building modern web applications. Written by developers, for developers.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#posts"
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors">
                Browse all posts <ArrowRight size={16} />
              </a>
              <Link href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                About this blog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED POST ── */}
      {featured && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">Featured Post</h2>
          </div>
          <Link href={'/blog/' + featured.slug} className="group block">
            <div className="grid md:grid-cols-2 gap-0 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-indigo-950/30 rounded-3xl overflow-hidden border border-indigo-100 dark:border-indigo-900/50 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all hover:shadow-xl">
              {featured.coverImage && (
                <div className="overflow-hidden aspect-video md:aspect-auto min-h-[220px]">
                  <img src={featured.coverImage} alt={featured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="flex flex-col justify-center p-8 md:p-10">
                <div className="flex flex-wrap gap-2 mb-4">
                  {featured.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {featured.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6 line-clamp-3">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-3 text-sm text-slate-400 dark:text-slate-500">
                  <img src={featured.author.avatar} alt={featured.author.name}
                    className="w-7 h-7 rounded-full object-cover bg-slate-200 dark:bg-slate-700" />
                  <span className="font-medium text-slate-600 dark:text-slate-400">{featured.author.name}</span>
                  <span>·</span>
                  <span>{formatDate(featured.date)}</span>
                  <span>·</span>
                  <span>{featured.readingTime}</span>
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* ── ALL POSTS (search + filter) ── */}
      <section id="posts" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-center gap-2 mb-8">
          <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">All Posts</h2>
          <span className="ml-2 px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-sm font-medium">
            {allPosts.length}
          </span>
        </div>
        <PostsSection posts={allPosts} tags={allTags} />
      </section>

      {/* ── BROWSE BY TOPIC ── */}
      <section className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-2 mb-8">
            <Tag size={20} className="text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">Browse by Topic</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {allTags.map(({ tag, count }) => (
              <Link key={tag} href={'/tags/' + encodeURIComponent(tag.toLowerCase())}
                className="group flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-indigo-400 dark:hover:border-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all">
                <span className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{tag}</span>
                <span className="text-xs text-slate-400 bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded-full">{count}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER CTA ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative overflow-hidden bg-indigo-600 dark:bg-indigo-700 rounded-3xl px-8 py-14 text-center">
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
            <div className="absolute -top-16 left-1/4 w-64 h-64 bg-white rounded-full" />
            <div className="absolute -bottom-16 right-1/4 w-48 h-48 bg-white rounded-full" />
          </div>
          <div className="relative">
            <FileText size={36} className="text-indigo-200 mx-auto mb-4" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3">Stay in the loop</h2>
            <p className="text-indigo-200 text-lg mb-8 max-w-xl mx-auto">
              Get the latest articles on Next.js, TypeScript, and modern web development delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="you@example.com"
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm" />
              <button className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors text-sm whitespace-nowrap">
                Subscribe free
              </button>
            </div>
            <p className="text-indigo-300 text-xs mt-4">No spam, ever. Unsubscribe at any time.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
