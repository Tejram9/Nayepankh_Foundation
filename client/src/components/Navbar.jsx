import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/#about' },
    { name: 'Programs', path: '/#programs' },
    { name: 'Impact', path: '/#impact' },
    { name: 'Volunteer', path: '/#volunteer' },
    { name: 'Gallery', path: '/#gallery' },
    { name: 'Donate', path: '/donate' },
    { name: 'Contact', path: '/#contact' },
  ];

  const isActive = (path) => {
    if (path.includes('#')) {
      const [route, hash] = path.split('#');
      return location.pathname === route && location.hash === '#' + hash;
    }
    if (path === '/') {
      return location.pathname === '/' && !location.hash;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-bgDark/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <span className="text-3xl">🕊️</span>
            <span className="font-display font-bold text-2xl tracking-tight text-primary dark:text-sky-400">
              Naye<span className="text-accent">Pankh</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-body text-sm font-semibold transition-colors ${
                  isActive(link.path)
                    ? 'text-accent dark:text-accent'
                    : 'text-textColor hover:text-accent dark:text-gray-300 dark:hover:text-accent'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Controls */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-sky-100 dark:hover:bg-slate-800 text-textColor dark:text-gray-300 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
            </button>

            {/* Dashboard / Login Button */}
            {user ? (
              <Link
                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                className="flex items-center space-x-1 border border-primary text-primary hover:bg-primary hover:text-white dark:border-sky-400 dark:text-sky-400 dark:hover:bg-sky-400 dark:hover:text-bgDark font-body text-sm font-bold px-4 py-2 rounded-full transition-all"
              >
                <User size={16} />
                <span>Dashboard</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="border border-primary text-primary hover:bg-primary hover:text-white dark:border-sky-400 dark:text-sky-400 dark:hover:bg-sky-400 dark:hover:text-bgDark font-body text-sm font-bold px-5 py-2 rounded-full transition-all"
              >
                Login
              </Link>
            )}

            {/* Donate Now Button */}
            <Link
              to="/donate"
              className="bg-gradient-to-r from-accent to-orange-500 hover:from-orange-500 hover:to-accent text-white font-body text-sm font-bold px-6 py-2.5 rounded-full shadow-lg hover:shadow-orange-500/20 hover-lift transition-all"
            >
              ❤️ Donate Now
            </Link>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex lg:hidden items-center space-x-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-sky-100 dark:hover:bg-slate-800 text-textColor dark:text-gray-300 transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-textColor dark:text-gray-300 hover:bg-sky-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white dark:bg-bgDark border-b border-sky-100 dark:border-slate-800 ${
          isOpen ? 'max-h-screen py-4 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`block px-3 py-2.5 rounded-lg text-base font-semibold font-body transition-colors ${
                isActive(link.path)
                  ? 'bg-sky-50 text-accent dark:bg-slate-800'
                  : 'text-textColor hover:bg-sky-50 dark:text-gray-300 dark:hover:bg-slate-800'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-sky-100 dark:border-slate-800 flex flex-col space-y-3">
            {user ? (
              <Link
                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                className="flex items-center justify-center space-x-2 border border-primary text-primary dark:border-sky-400 dark:text-sky-400 font-body font-bold py-2.5 rounded-lg"
              >
                <User size={18} />
                <span>My Dashboard</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-center border border-primary text-primary dark:border-sky-400 dark:text-sky-400 font-body font-bold py-2.5 rounded-lg"
              >
                Login
              </Link>
            )}

            <Link
              to="/donate"
              className="text-center bg-gradient-to-r from-accent to-orange-500 text-white font-body font-bold py-3 rounded-lg shadow-lg"
            >
              ❤️ Donate Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
