import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../utils/api.js';

const CITIES = ['Kanpur', 'Ghaziabad', 'Delhi', 'Mumbai', 'Other'];

const SKILLS_OPTIONS = [
  'Teaching',
  'Design',
  'Coding',
  'Photography',
  'Management',
  'Social Media',
  'Other',
];

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  password: '',
  confirmPassword: '',
  skills: [],
  terms: false,
};

const initialErrors = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  password: '',
  confirmPassword: '',
  skills: '',
  terms: '',
};

function validate(form) {
  const errors = { ...initialErrors };
  let valid = true;

  if (!form.fullName.trim()) {
    errors.fullName = 'Full name is required.';
    valid = false;
  }

  if (!form.email.trim()) {
    errors.email = 'Email is required.';
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
    valid = false;
  }

  if (!form.phone.trim()) {
    errors.phone = 'Phone number is required.';
    valid = false;
  } else if (!/^\d{10}$/.test(form.phone.trim())) {
    errors.phone = 'Phone number must be exactly 10 digits.';
    valid = false;
  }

  if (!form.city) {
    errors.city = 'Please select your city.';
    valid = false;
  }

  if (!form.password) {
    errors.password = 'Password is required.';
    valid = false;
  } else if (form.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
    valid = false;
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
    valid = false;
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
    valid = false;
  }

  if (form.skills.length === 0) {
    errors.skills = 'Please select at least one skill.';
    valid = false;
  }

  if (!form.terms) {
    errors.terms = 'You must accept the terms and conditions.';
    valid = false;
  }

  return { errors, valid };
}

export default function Register() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState(initialErrors);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setServerError('');
  }

  function handleSkillToggle(skill) {
    setForm((prev) => {
      const already = prev.skills.includes(skill);
      return {
        ...prev,
        skills: already ? prev.skills.filter((s) => s !== skill) : [...prev.skills, skill],
      };
    });
    setErrors((prev) => ({ ...prev, skills: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const { errors: validationErrors, valid } = validate(form);
    setErrors(validationErrors);
    if (!valid) return;

    setLoading(true);
    setServerError('');

    try {
      await api.post('/auth/register', {
        name: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city,
        password: form.password,
        skills: form.skills,
      });

      showToast(
        'Registration successful! Please log in to continue.',
        'success'
      );
      navigate('/login', { replace: true });
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        'Registration failed. Please try again.';
      setServerError(msg);
    } finally {
      setLoading(false);
    }
  }

  /* Reusable input field renderer */
  function Field({ id, label, type = 'text', placeholder, autoComplete, children }) {
    return (
      <div>
        <label
          htmlFor={id}
          className="block text-sm font-semibold font-body text-gray-700 dark:text-gray-300 mb-1.5"
        >
          {label}
        </label>
        {children}
        {errors[id] && (
          <p className="mt-1 text-xs font-body text-red-500 dark:text-red-400 flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors[id]}
          </p>
        )}
      </div>
    );
  }

  const inputClass = (fieldName) =>
    `w-full px-4 py-3 rounded-xl border font-body text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 bg-gray-50 dark:bg-white/5 focus:outline-none focus:ring-2 transition ${
      errors[fieldName]
        ? 'border-red-400 dark:border-red-500 focus:ring-red-400'
        : 'border-gray-300 dark:border-white/20 focus:ring-[#0369A1] focus:border-transparent'
    }`;

  return (
    <div className="min-h-screen flex">

      {/* ── LEFT — Branding Panel ────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[42%] relative bg-[#0B1827] flex-col items-center justify-center p-12 overflow-hidden flex-shrink-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0369A1]/40 via-[#0B1827] to-[#EA580C]/20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#EA580C]/20 rounded-full blur-3xl pointer-events-none -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0369A1]/30 rounded-full blur-3xl pointer-events-none translate-y-1/4 -translate-x-1/4" />

        <div className="relative z-10 text-center max-w-sm">
          <div className="text-6xl mb-6 select-none">🕊️</div>
          <h1 className="font-display text-4xl font-bold text-white mb-3 leading-tight">
            Join Naye<span className="text-[#EA580C]">Pankh</span>
          </h1>
          <div className="w-16 h-1 bg-gradient-to-r from-[#EA580C] to-amber-400 rounded-full mx-auto my-5" />
          <p className="font-body text-blue-100/90 text-base leading-relaxed mb-8">
            Become a volunteer and help us give wings to thousands of dreams across India.
          </p>
          <ul className="space-y-3 text-left">
            {[
              'Make a real difference in communities',
              'Develop skills & gain experience',
              'Connect with like-minded changemakers',
              'Receive certificates & recognition',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 font-body text-sm text-blue-100">
                <span className="text-[#EA580C] mt-0.5 flex-shrink-0">✦</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── RIGHT — Form ─────────────────────────────────────────────────── */}
      <div className="flex-1 flex items-start justify-center bg-gray-50 dark:bg-[#0B1827] p-6 overflow-y-auto">
        <div className="w-full max-w-lg py-8">

          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-6">
            <span className="text-4xl select-none">🕊️</span>
            <h1 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white mt-2">
              NayePankh Foundation
            </h1>
          </div>

          <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl shadow-xl border border-gray-100 dark:border-white/10 p-8">

            <h2 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white mb-1">
              Volunteer Registration
            </h2>
            <p className="font-body text-sm text-gray-500 dark:text-gray-400 mb-6">
              Fill in the details below to create your volunteer account
            </p>

            {/* Server Error */}
            {serverError && (
              <div className="mb-5 p-3.5 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-xl flex items-start gap-2.5">
                <svg className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-sm font-body text-red-600 dark:text-red-400">{serverError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>

              {/* Full Name */}
              <Field id="fullName" label="Full Name *">
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  className={inputClass('fullName')}
                />
              </Field>

              {/* Email */}
              <Field id="email" label="Email Address *">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className={inputClass('email')}
                />
              </Field>

              {/* Phone */}
              <Field id="phone" label="Phone Number *">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  autoComplete="tel"
                  maxLength={10}
                  className={inputClass('phone')}
                />
              </Field>

              {/* City */}
              <Field id="city" label="City *">
                <select
                  id="city"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className={inputClass('city') + ' cursor-pointer'}
                >
                  <option value="" disabled>Select your city</option>
                  {CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>

              {/* Password */}
              <Field id="password" label="Password * (min 8 characters)">
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                    className={inputClass('password') + ' pr-12'}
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
                {errors.password && (
                  <p className="mt-1 text-xs font-body text-red-500 dark:text-red-400 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.password}
                  </p>
                )}
              </Field>

              {/* Confirm Password */}
              <Field id="confirmPassword" label="Confirm Password *">
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    className={inputClass('confirmPassword') + ' pr-12'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0369A1] dark:hover:text-sky-400 transition-colors"
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                  >
                    {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs font-body text-red-500 dark:text-red-400 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.confirmPassword}
                  </p>
                )}
              </Field>

              {/* Skills Multi-select */}
              <div>
                <label className="block text-sm font-semibold font-body text-gray-700 dark:text-gray-300 mb-2">
                  Skills *
                </label>
                <div className="flex flex-wrap gap-2">
                  {SKILLS_OPTIONS.map((skill) => {
                    const selected = form.skills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => handleSkillToggle(skill)}
                        className={`px-3 py-1.5 rounded-full text-sm font-body font-medium border transition-all duration-150 ${
                          selected
                            ? 'bg-[#0369A1] text-white border-[#0369A1] shadow-sm'
                            : 'bg-transparent text-gray-600 dark:text-gray-300 border-gray-300 dark:border-white/20 hover:border-[#0369A1] hover:text-[#0369A1] dark:hover:text-sky-400'
                        }`}
                      >
                        {selected && '✓ '}{skill}
                      </button>
                    );
                  })}
                </div>
                {errors.skills && (
                  <p className="mt-1.5 text-xs font-body text-red-500 dark:text-red-400 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.skills}
                  </p>
                )}
              </div>

              {/* Terms */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={form.terms}
                    onChange={handleChange}
                    className="w-4 h-4 mt-0.5 rounded border-gray-300 text-[#0369A1] focus:ring-[#0369A1] accent-[#0369A1] flex-shrink-0"
                  />
                  <span className="text-sm font-body text-gray-600 dark:text-gray-400 leading-snug">
                    I agree to the{' '}
                    <Link to="/terms" className="text-[#0369A1] dark:text-sky-400 hover:underline">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-[#0369A1] dark:text-sky-400 hover:underline">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                {errors.terms && (
                  <p className="mt-1.5 ml-7 text-xs font-body text-red-500 dark:text-red-400 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.terms}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#EA580C] hover:bg-[#c94f0a] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold font-body py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Creating Account…
                  </>
                ) : (
                  'Create Volunteer Account'
                )}
              </button>
            </form>

            <p className="font-body text-sm text-center text-gray-500 dark:text-gray-400 mt-6">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-[#0369A1] dark:text-sky-400 hover:text-[#EA580C] dark:hover:text-orange-400 transition-colors"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
