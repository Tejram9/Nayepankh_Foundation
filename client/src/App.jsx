import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

// Contexts
import { ThemeProvider } from './context/ThemeContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';

// Components
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// Public Pages
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Programs from './pages/Programs.jsx';
import Gallery from './pages/Gallery.jsx';
import NgoCertificates from './pages/NgoCertificates.jsx';
import Recognition from './pages/Recognition.jsx';
import Donate from './pages/Donate.jsx';
import Internship from './pages/Internship.jsx';
import Contact from './pages/Contact.jsx';
import Blog from './pages/Blog.jsx';
import BlogPost from './pages/BlogPost.jsx';

// Auth Pages
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import ForgotPassword from './pages/auth/ForgotPassword.jsx';
import ResetPassword from './pages/auth/ResetPassword.jsx';
import VerifyEmail from './pages/auth/VerifyEmail.jsx';

// Volunteer Dashboard Pages
import DashboardHome from './pages/dashboard/DashboardHome.jsx';
import Profile from './pages/dashboard/Profile.jsx';
import Activities from './pages/dashboard/Activities.jsx';
import Donations from './pages/dashboard/Donations.jsx';
import Certificate from './pages/dashboard/Certificate.jsx';
import InternshipStatus from './pages/dashboard/InternshipStatus.jsx';

// Admin Dashboard Pages
import AdminOverview from './pages/admin/AdminOverview.jsx';
import Volunteers from './pages/admin/Volunteers.jsx';
import AdminDonations from './pages/admin/AdminDonations.jsx';
import Events from './pages/admin/Events.jsx';
import BlogManager from './pages/admin/BlogManager.jsx';
import Certificates from './pages/admin/Certificates.jsx';
import Internships from './pages/admin/Internships.jsx';
import GalleryManager from './pages/admin/GalleryManager.jsx';
import Settings from './pages/admin/Settings.jsx';

// 404 Page
import NotFound from './pages/NotFound.jsx';

function LayoutWrapper({ children }) {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen">
      {!isDashboard && <Navbar />}
      <main className={`flex-grow ${!isDashboard ? 'pt-[72px]' : ''}`}>
        {children}
      </main>
      {!isDashboard && <Footer />}
    </div>
  );
}

function GlobalFeatures() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showCookieConsent, setShowCookieConsent] = useState(false);

  useEffect(() => {
    // Scroll event listener for Back-to-Top button
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);

    // Check cookie consent
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setShowCookieConsent(true);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowCookieConsent(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Back-to-Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-40 bg-accent text-white p-3 rounded-full shadow-lg hover:bg-orange-600 transition-colors duration-200"
          aria-label="Back to Top"
        >
          <ArrowUp size={20} />
        </button>
      )}

      {/* Cookie Consent Banner */}
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0B1827] text-gray-200 p-4 border-t border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between font-body text-sm">
          <p className="mb-3 md:mb-0 md:mr-8 text-center md:text-left">
            🍪 We use cookies to verify sessions and optimize your experience. By continuing to browse, you agree to our use of cookies.
          </p>
          <button
            onClick={acceptCookies}
            className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-2 rounded-full transition-all"
          >
            Accept Cookies
          </button>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider>
            <ScrollToTop />
            <LayoutWrapper>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/programs" element={<Programs />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/certificates" element={<NgoCertificates />} />
                <Route path="/recognition" element={<Recognition />} />
                <Route path="/donate" element={<Donate />} />
                <Route path="/internship" element={<Internship />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />

                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password/:token" element={<ResetPassword />} />
                <Route path="/verify-email/:token" element={<VerifyEmail />} />

                {/* Volunteer Dashboard Routes (Login Required - Role: volunteer) */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['volunteer']}>
                      <DashboardHome />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/profile"
                  element={
                    <ProtectedRoute allowedRoles={['volunteer']}>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/activities"
                  element={
                    <ProtectedRoute allowedRoles={['volunteer']}>
                      <Activities />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/donations"
                  element={
                    <ProtectedRoute allowedRoles={['volunteer']}>
                      <Donations />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/certificate"
                  element={
                    <ProtectedRoute allowedRoles={['volunteer']}>
                      <Certificate />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/internship"
                  element={
                    <ProtectedRoute allowedRoles={['volunteer']}>
                      <InternshipStatus />
                    </ProtectedRoute>
                  }
                />

                {/* Admin Dashboard Routes (Login Required - Role: admin) */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminOverview />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/volunteers"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <Volunteers />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/donations"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminDonations />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/events"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <Events />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/blog"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <BlogManager />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/certificates"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <Certificates />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/internships"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <Internships />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/gallery"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <GalleryManager />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/settings"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <Settings />
                    </ProtectedRoute>
                  }
                />

                {/* 404 Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </LayoutWrapper>
            <GlobalFeatures />
          </ToastProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}
