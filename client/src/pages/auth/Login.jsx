import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../utils/api.js';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({ email: '', password: '', rememberMe: false });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.email.trim() || !form.password.trim()) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await api.post('/auth/login', {
        email: form.email.trim(),
        password: form.password,
        rememberMe: form.rememberMe,
      });

      const { token, user } = res.data;

      // Persist auth via context
      login(user, token);

      showToast('Welcome back! You are now logged in.', 'success');

      // Redirect based on role
      if (user?.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        'Login failed. Please check your credentials and try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">

      {/* ── LEFT — Branding Panel ────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#0B1827] flex-col items-center justify-center p-12 overflow-hidden">

        {/* Gradient mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0369A1]/40 via-[#0B1827] to-[#EA580C]/20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#EA580C]/20 rounded-full blur-3xl pointer-events-none -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0369A1]/30 rounded-full blur-3xl pointer-events-none translate-y-1/4 -translate-x-1/4" />

        {/* Content */}
        <div className="relative z-10 text-center max-w-md">
          {/* Logo / Icon */}
          <div className="text-6xl mb-6 select-none">🕊️</div>
          <h1 className="font-display text-4xl font-bold text-white mb-3 leading-tight">
            Naye<span className="text-[#EA580C]">Pankh</span>
            <br />Foundation
          </h1>
          <div className="w-16 h-1 bg-gradient-to-r from-[#EA580C] to-amber-400 rounded-full mx-auto my-5" />
          <blockquote className="font-body text-blue-100/90 text-lg italic leading-relaxed mb-8">
            "Every dream deserves wings. Join us in giving flight to a brighter tomorrow."
          </blockquote>

          {/* Stats chips */}
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: 'Lives Touched', value: '10,000+' },
              { label: 'Volunteers', value: '500+' },
              { label: 'Cities', value: '20+' },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-2.5 text-center min-w-[90px]"
              >
                <div className="font-numbers text-xl font-bold text-[#EA580C]">{s.value}</div>
                <div className="font-body text-xs text-blue-200 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT — Login Form ───────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-[#0B1827] p-6">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <span className="text-4xl select-none">🕊️</span>
            <h1 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white mt-2">
              NayePankh Foundation
            </h1>
          </div>

          {/* Card */}
          <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl shadow-xl border border-gray-100 dark:border-white/10 p-8">

            <h2 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white mb-1">
              Welcome Back
            </h2>
            <p className="font-body text-sm text-gray-500 dark:text-gray-400 mb-6">
              Sign in to your account to continue
            </p>

            {/* Demo credentials notice */}
            <div className="mb-5 p-4 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 rounded-xl">
              <p className="text-xs font-semibold font-body text-amber-800 dark:text-amber-300 mb-1.5 uppercase tracking-wide">
                🔑 Demo Credentials
              </p>
              <p className="text-xs font-body text-amber-700 dark:text-amber-200 leading-relaxed">
                <strong>Admin:</strong> admin@nayepankh.com / Admin@123
              </p>
              <p className="text-xs font-body text-amber-700 dark:text-amber-200 leading-relaxed mt-0.5">
                <strong>Volunteer:</strong> volunteer1@nayepankh.com / Volunteer@123
              </p>
            </div>

            {/* Error message */}
            {error && (
              <div className="mb-5 p-3.5 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-xl flex items-start gap-2.5">
                <svg className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-sm font-body text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold font-body text-gray-700 dark:text-gray-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 font-body text-sm focus:outline-none focus:ring-2 focus:ring-[#0369A1] focus:border-transparent transition"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-semibold font-body text-gray-700 dark:text-gray-300">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-body text-[#0369A1] dark:text-sky-400 hover:text-[#EA580C] dark:hover:text-orange-400 transition-colors"
                  >
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-300 dark:border-white/20 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 font-body text-sm focus:outline-none focus:ring-2 focus:ring-[#0369A1] focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <label className="flex items-center gap-3 cursor-pointer select-none group">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={form.rememberMe}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-gray-300 text-[#0369A1] focus:ring-[#0369A1] accent-[#0369A1]"
                />
                <span className="text-sm font-body text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">
                  Remember me for 30 days
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0369A1] hover:bg-[#025a8b] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold font-body py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Signing In…
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            {/* Register link */}
            <p className="font-body text-sm text-center text-gray-500 dark:text-gray-400 mt-6">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="font-semibold text-[#EA580C] hover:text-[#c94f0a] dark:hover:text-orange-400 transition-colors"
              >
                Register as Volunteer
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
