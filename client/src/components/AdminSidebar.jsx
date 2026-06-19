import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  BarChart2, Users, CreditCard, Calendar, FileText,
  Award, Briefcase, Image, Settings, LogOut, Bell,
  ChevronLeft, ChevronRight, Menu
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const navLinks = [
  { to: '/admin',            label: 'Overview',     icon: BarChart2,  exact: true },
  { to: '/admin/volunteers', label: 'Volunteers',   icon: Users },
  { to: '/admin/donations',  label: 'Donations',    icon: CreditCard },
  { to: '/admin/events',     label: 'Events',       icon: Calendar },
  { to: '/admin/blog',       label: 'Blog',         icon: FileText },
  { to: '/admin/certificates',label:'Certificates', icon: Award },
  { to: '/admin/internships',label: 'Internships',  icon: Briefcase },
  { to: '/admin/gallery',    label: 'Gallery',      icon: Image },
  { to: '/admin/settings',   label: 'Settings',     icon: Settings },
];

export default function AdminSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const sidebarWidth = collapsed ? 'w-16' : 'w-64';

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#0B1827] text-white">
      {/* Logo + Collapse Toggle */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#EA580C] rounded-full flex items-center justify-center font-bold text-white text-sm font-display">
              N
            </div>
            <span className="font-display text-lg font-bold text-white">NayePankh</span>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 bg-[#EA580C] rounded-full flex items-center justify-center font-bold text-white text-sm mx-auto">
            N
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex items-center justify-center w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Admin Info */}
      {!collapsed && (
        <div className="px-4 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#0369A1] flex items-center justify-center font-bold text-white text-sm font-numbers">
              {user?.name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <div>
              <p className="font-body font-semibold text-sm text-white truncate max-w-[130px]">
                {user?.name || 'Admin'}
              </p>
              <span className="inline-block bg-[#EA580C] text-white text-xs px-2 py-0.5 rounded-full font-body font-medium mt-0.5">
                Super Admin
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Nav Links */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navLinks.map(({ to, label, icon: Icon, exact }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 font-body text-sm font-medium group ${
                isActive
                  ? 'bg-[#EA580C] text-white shadow-lg shadow-orange-900/30'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-2 py-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/70 hover:bg-red-500/20 hover:text-red-400 transition-all duration-150 font-body text-sm font-medium w-full"
        >
          <LogOut size={18} className="flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed top-0 left-0 h-screen ${sidebarWidth} transition-all duration-300 z-30 shadow-2xl`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 p-2 bg-[#0B1827] text-white rounded-lg shadow-lg"
      >
        <Menu size={20} />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/60"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`lg:hidden fixed top-0 left-0 h-screen w-64 z-50 shadow-2xl transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Top Bar */}
      <div
        className={`fixed top-0 right-0 z-20 h-16 bg-white border-b border-gray-200 flex items-center justify-end px-6 gap-4 shadow-sm transition-all duration-300 ${
          collapsed ? 'lg:left-16' : 'lg:left-64'
        } left-0`}
      >
        <button className="relative p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EA580C] rounded-full"></span>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#0369A1] flex items-center justify-center text-white text-sm font-bold font-numbers">
            {user?.name?.charAt(0)?.toUpperCase() || 'A'}
          </div>
          <span className="font-body text-sm font-medium text-[#1E3A5F] hidden sm:block">
            {user?.name || 'Admin'}
          </span>
        </div>
      </div>
    </>
  );
}
