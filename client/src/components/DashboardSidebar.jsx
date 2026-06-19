import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Home,
  User,
  Calendar,
  CreditCard,
  Award,
  Briefcase,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const navLinks = [
  { to: '/dashboard', icon: Home, label: 'Home', end: true },
  { to: '/dashboard/profile', icon: User, label: 'Profile' },
  { to: '/dashboard/activities', icon: Calendar, label: 'Activities' },
  { to: '/dashboard/donations', icon: CreditCard, label: 'Donations' },
  { to: '/dashboard/certificate', icon: Award, label: 'Certificate' },
  { to: '/dashboard/internship', icon: Briefcase, label: 'Internship' },
];

export default function DashboardSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'VP';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header / Brand */}
      <div className="px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#EA580C] flex items-center justify-center">
            <span className="text-white font-bold text-xs font-display">NP</span>
          </div>
          <span className="text-white font-display font-bold text-lg tracking-wide">
            NayePankh
          </span>
        </div>
      </div>

      {/* User Info */}
      <div className="px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          {user?.profilePhoto ? (
            <img
              src={user.profilePhoto}
              alt={user.name}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-[#EA580C]"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#EA580C] to-[#0369A1] flex items-center justify-center ring-2 ring-[#EA580C]/50 flex-shrink-0">
              <span className="text-white font-bold text-sm font-numbers">{initials}</span>
            </div>
          )}
          <div className="min-w-0">
            <p className="text-white font-semibold font-body text-sm truncate">
              {user?.name || 'Volunteer'}
            </p>
            <p className="text-blue-300 text-xs font-body truncate">{user?.email || ''}</p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium bg-[#EA580C]/20 text-[#EA580C] border border-[#EA580C]/30 font-numbers">
              Volunteer
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navLinks.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl font-body text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-[#EA580C] text-white shadow-lg shadow-[#EA580C]/20'
                  : 'text-blue-200 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={18}
                  className={`flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-blue-300 group-hover:text-white'
                  }`}
                />
                <span>{label}</span>
                {isActive && (
                  <ChevronRight size={14} className="ml-auto text-white/70" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-4 py-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl font-body text-sm font-medium text-red-300 hover:bg-red-500/10 hover:text-red-200 transition-all duration-200 group"
        >
          <LogOut
            size={18}
            className="flex-shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
          />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-[#0B1827] text-white shadow-lg border border-white/10"
        onClick={() => setMobileOpen((v) => !v)}
        aria-label="Toggle sidebar"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar drawer */}
      <aside
        className={`md:hidden fixed top-0 left-0 h-full w-64 bg-[#0B1827] z-50 transform transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-64 min-h-screen bg-[#0B1827] flex-shrink-0 sticky top-0 h-screen overflow-y-auto">
        <SidebarContent />
      </aside>
    </>
  );
}
