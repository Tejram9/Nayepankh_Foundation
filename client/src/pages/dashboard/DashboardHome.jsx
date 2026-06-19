import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  CalendarCheck,
  IndianRupee,
  Award,
  Briefcase,
  FileText,
  UserCog,
  ArrowRight,
  Activity,
  Loader2,
} from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import api from '../../utils/api.js';

const StatCard = ({ icon: Icon, label, value, sub, color, bg }) => (
  <div
    className={`relative overflow-hidden rounded-2xl p-5 shadow-sm border border-white/60 bg-white flex flex-col gap-2 group hover:shadow-md transition-shadow duration-200`}
  >
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${bg}`}>
      <Icon size={20} className={color} />
    </div>
    <p className="text-[#1E3A5F]/60 text-xs font-body font-medium uppercase tracking-wide mt-1">
      {label}
    </p>
    <p className="text-[#1E3A5F] text-2xl font-bold font-numbers leading-none">{value}</p>
    {sub && <p className="text-[#1E3A5F]/40 text-xs font-body">{sub}</p>}
    <div
      className={`absolute -right-4 -bottom-4 w-20 h-20 rounded-full opacity-10 ${bg}`}
    />
  </div>
);

const QuickAction = ({ icon: Icon, label, to, colorClass }) => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      className={`flex items-center gap-3 px-5 py-3 rounded-xl font-body text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-sm ${colorClass}`}
    >
      <Icon size={18} />
      <span>{label}</span>
      <ArrowRight size={15} className="ml-auto opacity-60" />
    </button>
  );
};

const statusColor = {
  Attended: 'bg-emerald-100 text-emerald-700',
  Registered: 'bg-blue-100 text-blue-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function DashboardHome() {
  const { user } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [donations, setDonations] = useState([]);
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;
      try {
        const [userRes, donRes, certRes] = await Promise.allSettled([
          api.get(`/users/${user.id}`),
          api.get('/donations/my'),
          api.get('/certificates/my'),
        ]);

        if (userRes.status === 'fulfilled') {
          setRegistrations(userRes.value.data?.eventRegistrations || []);
        }
        if (donRes.status === 'fulfilled') {
          setDonations(donRes.value.data || []);
        }
        if (certRes.status === 'fulfilled') {
          const certs = certRes.value.data;
          if (Array.isArray(certs) && certs.length > 0) setCertificate(certs[0]);
          else if (certs && !Array.isArray(certs)) setCertificate(certs);
        }
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const totalHours = registrations.reduce((sum, r) => sum + (r.hours || 0), 0);
  const eventsAttended = registrations.filter(
    (r) => r.status === 'Attended'
  ).length;
  const totalDonated = donations.reduce((sum, d) => sum + (d.amount || 0), 0);
  const certStatus = certificate ? 'Issued' : 'Locked';

  const recentActivity = [...registrations]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const firstName = user?.name?.split(' ')[0] || 'Volunteer';

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#F0F9FF]">
      <DashboardSidebar />

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8 md:ml-0 pt-16 md:pt-8 overflow-x-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 size={36} className="animate-spin text-[#0369A1]" />
          </div>
        ) : (
          <div className="max-w-5xl mx-auto space-y-8">
            {/* Welcome Banner */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#EA580C] via-[#f97316] to-[#fb923c] px-6 py-8 shadow-lg">
              <div className="relative z-10">
                <h1 className="text-white font-display text-2xl md:text-3xl font-bold">
                  Welcome back, {firstName}! 👋
                </h1>
                <p className="text-orange-100 font-body text-sm mt-1">
                  Here's an overview of your volunteer journey with NayePankh Foundation.
                </p>
              </div>
              {/* Decorative circles */}
              <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10" />
              <div className="absolute -right-4 -bottom-12 w-36 h-36 rounded-full bg-white/5" />
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                icon={Clock}
                label="Total Hours"
                value={totalHours}
                sub="volunteer hours logged"
                color="text-[#0369A1]"
                bg="bg-[#0369A1]/10"
              />
              <StatCard
                icon={CalendarCheck}
                label="Events Attended"
                value={eventsAttended}
                sub={`${registrations.length} total registrations`}
                color="text-[#EA580C]"
                bg="bg-[#EA580C]/10"
              />
              <StatCard
                icon={IndianRupee}
                label="Total Donated"
                value={`₹${totalDonated.toLocaleString('en-IN')}`}
                sub="lifetime contributions"
                color="text-emerald-600"
                bg="bg-emerald-50"
              />
              <StatCard
                icon={Award}
                label="Certificate"
                value={certStatus}
                sub={certificate ? `ID: ${certificate.certificateId || '—'}` : 'Complete 10 hours'}
                color={certificate ? 'text-amber-600' : 'text-slate-400'}
                bg={certificate ? 'bg-amber-50' : 'bg-slate-100'}
              />
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-white/60 p-6">
              <h2 className="text-[#1E3A5F] font-display font-bold text-lg mb-4">
                Quick Actions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <QuickAction
                  icon={Briefcase}
                  label="Apply for Internship"
                  to="/dashboard/internship"
                  colorClass="bg-[#0369A1] text-white hover:bg-[#0284c7]"
                />
                <QuickAction
                  icon={Award}
                  label="View Certificate"
                  to="/dashboard/certificate"
                  colorClass="bg-amber-500 text-white hover:bg-amber-600"
                />
                <QuickAction
                  icon={UserCog}
                  label="Update Profile"
                  to="/dashboard/profile"
                  colorClass="bg-[#1E3A5F] text-white hover:bg-[#16304f]"
                />
              </div>
            </div>

            {/* Recent Activity Feed */}
            <div className="bg-white rounded-2xl shadow-sm border border-white/60 p-6">
              <div className="flex items-center gap-2 mb-5">
                <Activity size={20} className="text-[#0369A1]" />
                <h2 className="text-[#1E3A5F] font-display font-bold text-lg">
                  Recent Activity
                </h2>
              </div>

              {recentActivity.length === 0 ? (
                <div className="text-center py-10">
                  <FileText size={40} className="text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-400 font-body text-sm">
                    No activity yet. Join an event to get started!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentActivity.map((reg, idx) => (
                    <div
                      key={reg.id || idx}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#F0F9FF] border border-blue-100 hover:border-[#0369A1]/30 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#0369A1]/10 flex items-center justify-center flex-shrink-0">
                          <CalendarCheck size={16} className="text-[#0369A1]" />
                        </div>
                        <div>
                          <p className="text-[#1E3A5F] text-sm font-semibold font-body">
                            {reg.event?.title || reg.eventTitle || 'Event'}
                          </p>
                          <p className="text-slate-400 text-xs font-body">
                            {reg.event?.date
                              ? new Date(reg.event.date).toLocaleDateString('en-IN', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric',
                                })
                              : '—'}
                            {reg.hours ? ` · ${reg.hours} hrs` : ''}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium font-numbers ${
                          statusColor[reg.status] || 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {reg.status || 'Registered'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
