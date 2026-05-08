export const dynamic = "force-dynamic";
import type { Metadata } from 'next';
import Link from 'next/link';
import { Code2 as Github, MessageCircle as Twitter, ArrowRight, FileText, Star, Users, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Inkwell — a developer blog covering Next.js, TypeScript, React, and modern web development.',
};

const authors = [
  {
    name: 'Alex Rivera',
    role: 'Lead Author & Full-Stack Developer',
    bio: 'Full-stack developer with 8 years of experience building production React and Node.js applications. Passionate about TypeScript, developer tooling, and writing about the craft of software engineering.',
    avatar: '/images/author-alex-rivera.jpg',
    github: 'alexrivera',
    twitter: 'alexrivera_dev',
    posts: ['Getting Started with Next.js 14', 'Web Performance Optimization', 'Mastering TypeScript'],
  },
  {
    name: 'Sam Chen',
    role: 'UI Engineer & Design Systems',
    bio: 'UI/UX engineer specializing in design systems, accessibility, and frontend performance. Believes great software is as much about the experience as the code underneath.',
    avatar: '/images/author-sam-chen.jpg',
    github: 'samchen',
    twitter: 'samchen_ui',
    posts: ['Tailwind CSS Tips', 'React Server Components'],
  },
  {
    name: 'Jordan Lee',
    role: 'Technical Writer & Developer Advocate',
    bio: 'Technical writer and developer advocate who loves making complex topics accessible through clear documentation and practical examples.',
    avatar: '/images/author-jordan-lee.jpg',
    github: 'jordanlee',
    twitter: 'jordanlee_writes',
    posts: ['The Complete Markdown Guide'],
  },
];

const stats = [
  { icon: FileText, label: 'Articles published', value: '24+' },
  { icon: Users, label: 'Monthly readers', value: '12k+' },
  { icon: Star, label: 'GitHub stars', value: '800+' },
  { icon: BookOpen, label: 'Topics covered', value: '15+' },
];

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileText size={28} className="text-white" />
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
            About Inkwell
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto mb-8">
            Inkwell is a developer-focused blog dedicated to in-depth, practical writing about modern web development. We believe the best technical content is honest, thorough, and written by people who build things every day.
          </p>
          <Link href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors">
            Read the blog <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="text-center p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
              <Icon size={24} className="text-indigo-600 dark:text-indigo-400 mx-auto mb-3" />
              <div className="font-serif text-3xl font-bold text-slate-900 dark:text-white mb-1">{value}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white mb-6">Our mission</h2>
          <div className="grid md:grid-cols-2 gap-8 text-slate-600 dark:text-slate-400 leading-relaxed">
            <div>
              <p className="mb-4">
                The web moves fast. New frameworks, patterns, and tools emerge constantly — and it can be hard to separate signal from noise. Inkwell exists to cut through the hype and deliver content that actually helps you build better software.
              </p>
              <p>
                Every article we publish is written from real-world experience. We don't write about things we haven't shipped. We test our code, we question our assumptions, and we update articles when things change.
              </p>
            </div>
            <div>
              <p className="mb-4">
                We cover the full stack of modern web development: from React Server Components and Next.js App Router to TypeScript patterns, CSS architecture, performance optimization, and developer tooling.
              </p>
              <p>
                Whether you're a senior engineer looking for deep dives or a developer just getting started with a new technology, you'll find something useful here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Authors */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-2 mb-10">
          <span className="w-1.5 h-6 bg-indigo-600 rounded-full" />
          <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">Meet the authors</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {authors.map((author) => (
            <div key={author.name} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg transition-all">
              <img src={author.avatar} alt={author.name}
                className="w-20 h-20 rounded-2xl object-cover bg-slate-200 dark:bg-slate-700 mb-4" />
              <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-1">{author.name}</h3>
              <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mb-3">{author.role}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{author.bio}</p>
              <div className="flex gap-3 mb-4">
                <a href={'https://github.com/' + author.github} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  <Github size={14} /> {author.github}
                </a>
                <a href={'https://twitter.com/' + author.twitter} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  <Twitter size={14} /> @{author.twitter}
                </a>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Recent articles</p>
                <ul className="space-y-1">
                  {author.posts.map((p) => (
                    <li key={p} className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <span className="w-1 h-1 bg-indigo-400 rounded-full flex-shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-indigo-600 dark:bg-indigo-700 rounded-3xl px-8 py-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-3">Start reading</h2>
          <p className="text-indigo-200 mb-6 max-w-lg mx-auto">
            Explore our full archive of articles on Next.js, TypeScript, React, performance, and more.
          </p>
          <Link href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors">
            Browse all posts <ArrowRight size={16} />
          </Link>
        </div>
      </section>

    </div>
  );
}
