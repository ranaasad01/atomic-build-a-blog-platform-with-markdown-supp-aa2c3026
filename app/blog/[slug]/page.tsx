export const dynamic = "force-dynamic";
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllSlugs, getPostBySlug } from '@/lib/posts';
import { serializeMarkdown } from '@/lib/mdx';
import { extractToc } from '@/lib/toc';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Calendar, Clock, ArrowLeft, Code2 as Github, MessageCircle as Twitter, List } from 'lucide-react';
import type { TocItem } from '@/lib/types';

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title, description: post.excerpt, type: 'article',
      publishedTime: post.date, authors: [post.author.name],
      images: post.coverImage ? [{ url: post.coverImage }] : [],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt },
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function TocSidebar({ items }: { items: TocItem[] }) {
  if (!items.length) return null;
  return (
    <nav className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-5">
      <div className="flex items-center gap-2 mb-4">
        <List size={16} className="text-slate-400" />
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">On this page</span>
      </div>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id} style={{ paddingLeft: item.level === 3 ? '0.75rem' : '0' }}>
            <a href={'#' + item.id}
              className="block text-sm py-1 leading-snug text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const toc = extractToc(post.content);

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen">
      {post.coverImage && (
        <div className="w-full h-64 md:h-96 overflow-hidden">
          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mb-8">
          <ArrowLeft size={16} /> Back to all posts
        </Link>
        <div className="lg:grid lg:grid-cols-[1fr_260px] lg:gap-12">
          <article>
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <Link key={tag} href={'/tags/' + encodeURIComponent(tag.toLowerCase())} className="tag-pill">{tag}</Link>
              ))}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight tracking-tight mb-6">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-8 pb-8 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full object-cover bg-slate-200 dark:bg-slate-700" />
                <span className="font-medium text-slate-700 dark:text-slate-300">{post.author.name}</span>
              </div>
              <span className="flex items-center gap-1.5"><Calendar size={14} />{formatDate(post.date)}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} />{post.readingTime}</span>
            </div>
            <div className="prose-blog">
              <MDXRemote source={post.content} />
            </div>
            <div className="mt-16 p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="flex items-start gap-4">
                <img src={post.author.avatar} alt={post.author.name} className="w-16 h-16 rounded-full object-cover bg-slate-200 dark:bg-slate-700 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Written by</p>
                  <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-2">{post.author.name}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-3">{post.author.bio}</p>
                  <div className="flex gap-3">
                    {post.author.github && (
                      <a href={'https://github.com/' + post.author.github} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        <Github size={14} /> @{post.author.github}
                      </a>
                    )}
                    {post.author.twitter && (
                      <a href={'https://twitter.com/' + post.author.twitter} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        <Twitter size={14} /> @{post.author.twitter}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </article>
          {toc.length > 0 && (
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <TocSidebar items={toc} />
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
