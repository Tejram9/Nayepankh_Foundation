import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B1827] flex items-center justify-center px-6 transition-colors duration-300 relative overflow-hidden">

      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-[#EA580C]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#0369A1]/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />
      <div className="absolute top-1/2 right-20 w-32 h-32 bg-amber-200/20 dark:bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-lg w-full text-center">

        {/* Wing / Dove decoration */}
        <div className="text-7xl mb-2 select-none animate-bounce" aria-hidden="true">
          🕊️
        </div>

        {/* 404 */}
        <h1 className="font-display font-extrabold text-[clamp(6rem,20vw,9rem)] leading-none tracking-tighter mb-0">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] via-amber-400 to-[#0369A1]">
            404
          </span>
        </h1>

        {/* Divider wing */}
        <div className="flex items-center gap-3 justify-center my-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#EA580C]/40 dark:to-[#EA580C]/30" />
          <span className="text-2xl select-none">🪶</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#0369A1]/40 dark:to-[#0369A1]/30" />
        </div>

        {/* Heading */}
        <h2 className="font-display text-2xl md:text-3xl font-bold text-[#1E3A5F] dark:text-white mb-4">
          Page Not Found
        </h2>

        {/* Subtext */}
        <p className="font-body text-gray-500 dark:text-gray-400 text-base mb-10 leading-relaxed max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's
          help you find your way back.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#0369A1] hover:bg-[#025a8b] active:scale-95 text-white font-semibold font-body px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 w-full sm:w-auto justify-center"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Go Home
          </Link>

          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 bg-white dark:bg-white/10 hover:bg-gray-50 dark:hover:bg-white/15 active:scale-95 text-[#1E3A5F] dark:text-white font-semibold font-body px-8 py-3.5 rounded-full border border-gray-200 dark:border-white/20 shadow hover:shadow-md transition-all duration-200 w-full sm:w-auto justify-center"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Go Back
          </button>
        </div>

        {/* Bottom hint */}
        <p className="font-body text-xs text-gray-400 dark:text-gray-600 mt-10">
          NayePankh Foundation — giving wings to every dream 🕊️
        </p>
      </div>
    </div>
  );
}
