import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api.js';

/* ─── Reading Progress Bar ─────────────────────────────────────────────── */
function ReadingProgressBar({ progress }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gray-200 dark:bg-gray-800">
      <div
        className="h-full bg-gradient-to-r from-[#EA580C] to-amber-400 transition-all duration-100 ease-linear"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/* ─── Loading Spinner ────────────────────────────────────────────────────── */
function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div className="w-12 h-12 rounded-full border-4 border-[#0369A1]/20 border-t-[#0369A1] animate-spin" />
      <p className="font-body text-gray-500 dark:text-gray-400 text-sm">Loading article…</p>
    </div>
  );
}

/* ─── 404 State ──────────────────────────────────────────────────────────── */
function NotFoundState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center px-6">
      <div className="text-7xl select-none">📄</div>
      <h2 className="font-display text-3xl font-bold text-[#1E3A5F] dark:text-white">
        Post Not Found
      </h2>
      <p className="font-body text-gray-500 dark:text-gray-400 max-w-md">
        The blog post you are looking for doesn't exist or may have been removed.
      </p>
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 bg-[#0369A1] hover:bg-[#025a8b] text-white font-semibold font-body px-6 py-3 rounded-full transition-colors"
      >
        ← Back to Blog
      </Link>
    </div>
  );
}

/* ─── Main Page ─────────────────────────────────────────────────────────── */
export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [progress, setProgress] = useState(0);
  const articleRef = useRef(null);

  /* Fetch post */
  useEffect(() => {
    if (!slug) return;
    let cancelled = false;

    setLoading(true);
    setNotFound(false);
    setPost(null);
    setProgress(0);

    api
      .get(`/blog/${slug}`)
      .then((res) => {
        if (!cancelled) {
          setPost(res.data?.post || res.data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          if (err?.response?.status === 404) {
            setNotFound(true);
          } else {
            setNotFound(true); // fallback
          }
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  /* Scroll progress tracker */
  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    setProgress(pct);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  /* Reset scroll on mount */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  /* ── Format date ─────────── */
  const formattedDate = post?.createdAt
    ? new Date(post.createdAt).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

  /* ── Split content into paragraphs ── */
  const paragraphs = post?.content
    ? post.content.split(/\n+/).filter((p) => p.trim() !== '')
    : [];

  /* ── Estimated reading time ── */
  const wordCount = post?.content?.split(/\s+/)?.length || 0;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B1827] transition-colors duration-300">
      {/* Reading Progress Bar */}
      <ReadingProgressBar progress={progress} />

      {/* Back link (top) */}
      {!loading && !notFound && (
        <div className="max-w-4xl mx-auto px-6 pt-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-body font-medium text-[#0369A1] dark:text-sky-400 hover:text-[#EA580C] dark:hover:text-orange-400 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>
        </div>
      )}

      {/* Content */}
      {loading ? (
        <LoadingSpinner />
      ) : notFound ? (
        <NotFoundState />
      ) : post ? (
        <>
          {/* ── Hero Section ───────────────────────────────────────────── */}
          <header className="max-w-4xl mx-auto px-6 py-8">
            {/* Category */}
            {post.category && (
              <span className="inline-block bg-[#EA580C] text-white text-xs font-semibold font-body px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
                {post.category}
              </span>
            )}

            {/* Title */}
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E3A5F] dark:text-white leading-tight mb-6">
              {post.title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 mb-8 pb-6 border-b border-gray-200 dark:border-white/10">
              {/* Author avatar */}
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0369A1] to-[#EA580C] flex items-center justify-center text-white font-bold text-sm select-none flex-shrink-0">
                  {(post.author?.name || post.authorName || 'N')[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-body text-sm font-semibold text-[#1E3A5F] dark:text-white leading-tight">
                    {post.author?.name || post.authorName || 'NayePankh Team'}
                  </p>
                  <p className="font-body text-xs text-gray-400 dark:text-gray-500 leading-tight">
                    {post.author?.role || 'Contributor'}
                  </p>
                </div>
              </div>

              <span className="text-gray-300 dark:text-gray-600 hidden sm:inline">|</span>

              <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-sm font-numbers">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {formattedDate}
              </div>

              <span className="text-gray-300 dark:text-gray-600 hidden sm:inline">|</span>

              <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-sm font-body">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {readingTime} min read
              </div>
            </div>

            {/* Thumbnail */}
            {post.thumbnail && (
              <div className="relative rounded-2xl overflow-hidden shadow-xl mb-10 aspect-video bg-gray-200 dark:bg-gray-800">
                <img
                  src={post.thumbnail}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </header>

          {/* ── Article Content ─────────────────────────────────────────── */}
          <article
            ref={articleRef}
            className="max-w-3xl mx-auto px-6 pb-16"
          >
            {/* Meta Description / Excerpt */}
            {(post.metaDescription || post.excerpt) && (
              <p className="font-body text-lg text-gray-600 dark:text-gray-300 mb-8 p-5 bg-blue-50 dark:bg-[#0369A1]/10 border-l-4 border-[#0369A1] rounded-r-xl italic leading-relaxed">
                {post.metaDescription || post.excerpt}
              </p>
            )}

            {/* Body paragraphs */}
            <div className="space-y-5">
              {paragraphs.length > 0 ? (
                paragraphs.map((para, i) => (
                  <p
                    key={i}
                    className="font-body text-base text-gray-700 dark:text-gray-300 leading-relaxed"
                  >
                    {para}
                  </p>
                ))
              ) : (
                <p className="font-body text-gray-500 dark:text-gray-400 italic text-center py-8">
                  No content available for this post.
                </p>
              )}
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-gray-200 dark:border-white/10">
                <p className="font-body text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3">
                  Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 text-xs font-body px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Back Link */}
            <div className="mt-12 flex justify-center">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 bg-[#0369A1] hover:bg-[#025a8b] text-white font-semibold font-body px-8 py-3 rounded-full transition-colors shadow-lg hover:shadow-xl"
              >
                ← Back to All Posts
              </Link>
            </div>
          </article>
        </>
      ) : null}
    </div>
  );
}
