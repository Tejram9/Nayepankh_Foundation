import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import api from '../../utils/api.js';

export default function VerifyEmail() {
  const { token } = useParams();
  const [status, setStatus] = useState('loading'); // 'loading', 'success', 'error'
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function verify() {
      try {
        const res = await api.get(`/auth/verify-email/${token}`);
        setStatus('success');
        setMessage(res?.message || 'Your email has been verified successfully!');
      } catch (err) {
        setStatus('error');
        setMessage(
          err?.message || 'Verification link is invalid or has expired.'
        );
      }
    }
    verify();
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#0B1827] p-6">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl shadow-xl border border-gray-100 dark:border-white/10 p-8 text-center space-y-6">
          <div className="text-4xl select-none">🕊️</div>
          <h1 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white mt-2">
            NayePankh Foundation
          </h1>
          <div className="w-12 h-1 bg-[#EA580C] rounded-full mx-auto" />

          {status === 'loading' && (
            <div className="py-8 space-y-4 flex flex-col items-center justify-center">
              <Loader2 size={40} className="animate-spin text-[#0369A1]" />
              <p className="font-body text-sm text-gray-500 dark:text-gray-400">
                Verifying your email address, please wait...
              </p>
            </div>
          )}

          {status === 'success' && (
            <div className="py-6 space-y-4">
              <div className="flex justify-center text-emerald-500">
                <CheckCircle2 size={56} />
              </div>
              <h3 className="font-display font-bold text-lg text-emerald-600 dark:text-emerald-450">
                Email Verified!
              </h3>
              <p className="font-body text-sm text-gray-600 dark:text-gray-300 px-2 leading-relaxed">
                {message}
              </p>
              <div className="pt-6">
                <Link
                  to="/login"
                  className="inline-block bg-[#0369A1] hover:bg-[#025a8b] text-white font-semibold font-body px-8 py-3 rounded-xl transition shadow-md"
                >
                  Proceed to Sign In
                </Link>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="py-6 space-y-4">
              <div className="flex justify-center text-red-500">
                <AlertTriangle size={56} />
              </div>
              <h3 className="font-display font-bold text-lg text-red-600 dark:text-red-400">
                Verification Failed
              </h3>
              <p className="font-body text-sm text-gray-600 dark:text-gray-300 px-2 leading-relaxed">
                {message}
              </p>
              <div className="pt-6 flex flex-col space-y-3">
                <Link
                  to="/login"
                  className="inline-block bg-[#0369A1] hover:bg-[#025a8b] text-white font-semibold font-body px-8 py-3 rounded-xl transition shadow-md"
                >
                  Return to Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-block text-xs font-body text-[#EA580C] hover:underline"
                >
                  Create another account
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
