import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';
import type { Post } from '@/lib/types';

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

export default function PostCard({ post }: { post: Post }) {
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
