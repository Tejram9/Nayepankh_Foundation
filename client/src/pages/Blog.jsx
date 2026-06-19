import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api.js';

const CATEGORIES = ['All', 'News', 'Events', 'Success Stories', 'Announcements'];

/* ─── Skeleton Card ─────────────────────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl overflow-hidden shadow animate-pulse">
      <div className="w-full h-48 bg-gray-200 dark:bg-gray-700" />
      <div className="p-5 space-y-3">
        <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded-full" />
        <div className="h-5 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="h-4 w-5/6 bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="flex items-center gap-3 pt-2">
          <div className="h-3 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
      </div>
    </div>
  );
}

/* ─── Blog Card ─────────────────────────────────────────────────────────── */
function BlogCard({ post }) {
  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

  return (
    <article className="group bg-white dark:bg-[#0B1827]/80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-white/5 flex flex-col">
      {/* Thumbnail */}
      <div className="relative overflow-hidden h-48 bg-gray-100 dark:bg-gray-800 flex-shrink-0">
        {post.thumbnail ? (
          <img
            src={post.thumbnail}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl select-none">
            📰
          </div>
        )}
        {/* Category Badge */}
        {post.category && (
          <span className="absolute top-3 left-3 bg-[#EA580C] text-white text-xs font-semibold font-body px-3 py-1 rounded-full shadow">
            {post.category}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-grow">
        <h2 className="font-display text-lg font-bold text-[#1E3A5F] dark:text-white mb-2 line-clamp-2 leading-snug group-hover:text-[#0369A1] dark:group-hover:text-sky-400 transition-colors">
          {post.title}
        </h2>
        <p className="font-body text-sm text-gray-500 dark:text-gray-400 line-clamp-3 mb-4 flex-grow">
          {post.metaDescription || post.excerpt || ''}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500 mb-4">
          <span className="font-body truncate max-w-[55%]">
            ✍️ {post.author?.name || post.authorName || 'NayePankh Team'}
          </span>
          <span className="font-numbers">{formattedDate}</span>
        </div>

        {/* Read More */}
        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 text-sm font-semibold font-body text-[#0369A1] dark:text-sky-400 hover:text-[#EA580C] dark:hover:text-orange-400 transition-colors group/link"
        >
          Read More
          <svg
            className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

/* ─── Empty State ────────────────────────────────────────────────────────── */
function EmptyState({ query, category }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
      <div className="text-6xl mb-4 select-none">🔍</div>
      <h3 className="font-display text-xl font-bold text-[#1E3A5F] dark:text-white mb-2">
        No posts found
      </h3>
      <p className="font-body text-gray-500 dark:text-gray-400 max-w-sm">
        {query
          ? `No results for "${query}"${category !== 'All' ? ` in ${category}` : ''}.`
          : `No posts in "${category}" yet. Check back soon!`}
      </p>
    </div>
  );
}

/* ─── Main Page ─────────────────────────────────────────────────────────── */
export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    api
      .get('/blog')
      .then((res) => {
        if (!cancelled) {
          const data = Array.isArray(res.data) ? res.data : res.data?.posts || [];
          setPosts(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err?.response?.data?.message || 'Failed to load blog posts. Please try again.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  /* Client-side filter */
  const filteredPosts = useMemo(() => {
    let result = posts;

    if (activeCategory !== 'All') {
      result = result.filter(
        (p) => p.category?.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          p.metaDescription?.toLowerCase().includes(q) ||
          p.excerpt?.toLowerCase().includes(q) ||
          p.author?.name?.toLowerCase().includes(q) ||
          p.authorName?.toLowerCase().includes(q)
      );
    }

    return result;
  }, [posts, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B1827] transition-colors duration-300">

      {/* ── Hero Banner ──────────────────────────────────────────────────── */}
      <section className="relative bg-[#0369A1] dark:bg-[#0B1827] py-20 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#EA580C]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />
        <div className="absolute inset-0 border-b border-white/10" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block bg-[#EA580C] text-white text-xs font-semibold font-body tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
            Our Blog
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Stories that{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-amber-200">
              Inspire Change
            </span>
          </h1>
          <p className="font-body text-blue-100 text-lg max-w-xl mx-auto">
            News, events, success stories and announcements from NayePankh Foundation —
            giving wings to every dream.
          </p>
        </div>
      </section>

      {/* ── Filters & Search ─────────────────────────────────────────────── */}
      <section className="sticky top-0 z-20 bg-white/95 dark:bg-[#0B1827]/95 backdrop-blur border-b border-gray-200 dark:border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row gap-4 items-center justify-between">

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold font-body transition-all duration-200 border ${
                  activeCategory === cat
                    ? 'bg-[#0369A1] text-white border-[#0369A1] shadow'
                    : 'bg-transparent text-gray-600 dark:text-gray-300 border-gray-300 dark:border-white/20 hover:border-[#0369A1] hover:text-[#0369A1] dark:hover:text-sky-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts…"
              className="w-full pl-10 pr-10 py-2 rounded-full border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-white/5 text-sm font-body text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0369A1] transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Post Grid ────────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* Error */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-xl text-red-600 dark:text-red-400 font-body text-sm text-center">
            {error}
          </div>
        )}

        {/* Result count */}
        {!loading && !error && (
          <p className="font-body text-sm text-gray-500 dark:text-gray-400 mb-6">
            {filteredPosts.length === 0
              ? 'No posts found'
              : `Showing ${filteredPosts.length} post${filteredPosts.length !== 1 ? 's' : ''}${activeCategory !== 'All' ? ` in "${activeCategory}"` : ''}${searchQuery ? ` for "${searchQuery}"` : ''}`}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : filteredPosts.length > 0
            ? filteredPosts.map((post) => <BlogCard key={post.id || post.slug} post={post} />)
            : !error && <EmptyState query={searchQuery} category={activeCategory} />}
        </div>
      </main>
    </div>
  );
}
