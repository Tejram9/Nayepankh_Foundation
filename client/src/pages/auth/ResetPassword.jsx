import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../utils/api.js';

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!password) {
      setError('Password is required.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await api.post(`/auth/reset-password/${token}`, { password });
      showToast('Your password has been reset successfully! Please sign in.', 'success');
      navigate('/login', { replace: true });
    } catch (err) {
      const msg =
        err?.message ||
        'Failed to reset password. The recovery link may have expired or is invalid.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* LEFT — Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#0B1827] flex-col items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0369A1]/40 via-[#0B1827] to-[#EA580C]/20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#EA580C]/20 rounded-full blur-3xl pointer-events-none -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0369A1]/30 rounded-full blur-3xl pointer-events-none translate-y-1/4 -translate-x-1/4" />

        <div className="relative z-10 text-center max-w-md">
          <div className="text-6xl mb-6 select-none">🕊️</div>
          <h1 className="font-display text-4xl font-bold text-white mb-3 leading-tight">
            Naye<span className="text-[#EA580C]">Pankh</span>
            <br />Foundation
          </h1>
          <div className="w-16 h-1 bg-gradient-to-r from-[#EA580C] to-amber-400 rounded-full mx-auto my-5" />
          <p className="font-body text-blue-100/95 text-base leading-relaxed">
            Enter a new password below to recover your volunteer account.
          </p>
        </div>
      </div>

      {/* RIGHT — Reset Password Form */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-[#0B1827] p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <span className="text-4xl select-none">🕊️</span>
            <h1 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white mt-2">
              NayePankh Foundation
            </h1>
          </div>

          <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl shadow-xl border border-gray-100 dark:border-white/10 p-8">
            <h2 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white mb-1">
              New Password
            </h2>
            <p className="font-body text-sm text-gray-500 dark:text-gray-400 mb-6">
              Create a strong new password for your account
            </p>

            {error && (
              <div className="mb-5 p-3.5 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-xl flex items-start gap-2.5">
                <svg className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-sm font-body text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* New Password */}
              <div>
                <label className="block text-sm font-semibold font-body text-gray-700 dark:text-gray-300 mb-1.5">
                  New Password (min 8 characters)
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    placeholder="Enter new password"
                    required
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 font-body text-sm focus:outline-none focus:ring-2 focus:ring-[#0369A1] focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold font-body text-gray-700 dark:text-gray-300 mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    name="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setError('');
                    }}
                    placeholder="Repeat new password"
                    required
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 font-body text-sm focus:outline-none focus:ring-2 focus:ring-[#0369A1] focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors"
                  >
                    {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0369A1] hover:bg-[#025a8b] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold font-body py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Resetting Password…
                  </>
                ) : (
                  'Reset Password'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
