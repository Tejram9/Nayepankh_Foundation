import { useEffect, useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Users, CreditCard, Calendar, Briefcase, TrendingUp, TrendingDown } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import api from '../../utils/api.js';
import { useAuth } from '../../context/AuthContext.jsx';

const donationTrend = [
  { month: 'Jan', amount: 42000 },
  { month: 'Feb', amount: 58000 },
  { month: 'Mar', amount: 47000 },
  { month: 'Apr', amount: 73000 },
  { month: 'May', amount: 61000 },
  { month: 'Jun', amount: 89000 },
];

const volunteerTrend = [
  { month: 'Jan', registrations: 12 },
  { month: 'Feb', registrations: 19 },
  { month: 'Mar', registrations: 15 },
  { month: 'Apr', registrations: 28 },
  { month: 'May', registrations: 22 },
  { month: 'Jun', registrations: 35 },
];

const statusColors = {
  active:   'bg-green-100 text-green-700',
  inactive: 'bg-gray-100 text-gray-500',
  pending:  'bg-yellow-100 text-yellow-700',
  success:  'bg-green-100 text-green-700',
  failed:   'bg-red-100 text-red-600',
};

function StatCard({ icon: Icon, label, value, sub, color, trend }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-start gap-4">
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={22} className="text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-body text-sm text-gray-500">{label}</p>
        <p className="font-numbers text-2xl font-bold text-[#1E3A5F] mt-0.5">{value}</p>
        {sub && <p className="font-body text-xs text-gray-400 mt-1">{sub}</p>}
      </div>
      {trend !== undefined && (
        <div className={`flex items-center gap-1 text-xs font-body font-medium ${trend >= 0 ? 'text-green-600' : 'text-red-500'}`}>
          {trend >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
  );
}

export default function AdminOverview() {
  const { token } = useAuth();
  const [volunteers, setVolunteers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [events, setEvents] = useState([]);
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [vRes, dRes, eRes, iRes] = await Promise.allSettled([
          api.get('/users',        { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/donations',    { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/events',       { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/internships',  { headers: { Authorization: `Bearer ${token}` } }),
        ]);
        if (vRes.status === 'fulfilled') setVolunteers(vRes.value.data?.users || vRes.value.data || []);
        if (dRes.status === 'fulfilled') setDonations(dRes.value.data?.donations || dRes.value.data || []);
        if (eRes.status === 'fulfilled') setEvents(eRes.value.data?.events || eRes.value.data || []);
        if (iRes.status === 'fulfilled') setInternships(iRes.value.data?.internships || iRes.value.data || []);
      } catch (err) {
        console.error('Overview fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [token]);

  const totalDonations = donations.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
  const now = new Date();
  const eventsThisMonth = events.filter(e => {
    const d = new Date(e.date || e.eventDate);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;
  const pendingInternships = internships.filter(i => i.status === 'pending').length;

  const recentVolunteers = [...volunteers].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 10);
  const recentDonations  = [...donations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 10);

  return (
    <div className="min-h-screen bg-[#F0F9FF]">
      <AdminSidebar />
      <main className="lg:pl-64 pt-16 p-6 transition-all duration-300">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold text-[#1E3A5F]">Dashboard Overview</h1>
            <p className="font-body text-sm text-gray-500 mt-1">Welcome back! Here's what's happening at NayePankh.</p>
          </div>

          {/* Stat Cards */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-28 bg-white rounded-2xl animate-pulse border border-gray-100" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
              <StatCard icon={Users}      label="Total Volunteers"     value={volunteers.length}                    color="bg-[#0369A1]" trend={12} sub="All registered volunteers" />
              <StatCard icon={CreditCard} label="Total Donations"      value={`₹${totalDonations.toLocaleString('en-IN')}`} color="bg-[#EA580C]" trend={8}  sub="Across all transactions" />
              <StatCard icon={Calendar}   label="Events This Month"    value={eventsThisMonth}                      color="bg-emerald-500" trend={5} sub={`${now.toLocaleString('default',{month:'long'})} ${now.getFullYear()}`} />
              <StatCard icon={Briefcase}  label="Pending Internships"  value={pendingInternships}                   color="bg-purple-500" trend={-3} sub="Awaiting review" />
            </div>
          )}

          {/* Charts */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
            {/* Donation Line Chart */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h2 className="font-display text-base font-semibold text-[#1E3A5F] mb-4">Donation Trend (6 Months)</h2>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={donationTrend} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fontFamily: 'Inter' }} />
                  <YAxis tick={{ fontSize: 12, fontFamily: 'Inter' }} tickFormatter={v => `₹${v/1000}k`} />
                  <Tooltip formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Donations']} />
                  <Line type="monotone" dataKey="amount" stroke="#0369A1" strokeWidth={2.5} dot={{ r: 4, fill: '#0369A1' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Volunteer Bar Chart */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h2 className="font-display text-base font-semibold text-[#1E3A5F] mb-4">Volunteer Registrations (6 Months)</h2>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={volunteerTrend} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fontFamily: 'Inter' }} />
                  <YAxis tick={{ fontSize: 12, fontFamily: 'Inter' }} allowDecimals={false} />
                  <Tooltip formatter={v => [v, 'Registrations']} />
                  <Bar dataKey="registrations" fill="#EA580C" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Tables */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Recent Volunteers */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h2 className="font-display text-base font-semibold text-[#1E3A5F]">Recent Signups</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-body">
                  <thead className="bg-gray-50">
                    <tr>
                      {['Name', 'Email', 'City', 'Joined', 'Status'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {loading ? (
                      [...Array(5)].map((_, i) => (
                        <tr key={i}><td colSpan={5} className="px-4 py-3"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td></tr>
                      ))
                    ) : recentVolunteers.length === 0 ? (
                      <tr><td colSpan={5} className="px-4 py-6 text-center text-gray-400">No volunteers found</td></tr>
                    ) : recentVolunteers.map((v, i) => (
                      <tr key={v.id || i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 font-medium text-[#1E3A5F] whitespace-nowrap">{v.name}</td>
                        <td className="px-4 py-3 text-gray-500 truncate max-w-[140px]">{v.email}</td>
                        <td className="px-4 py-3 text-gray-500">{v.city || '—'}</td>
                        <td className="px-4 py-3 text-gray-400 whitespace-nowrap">{v.createdAt ? new Date(v.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[v.status] || statusColors.inactive}`}>
                            {v.status || 'active'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Donations */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h2 className="font-display text-base font-semibold text-[#1E3A5F]">Recent Donations</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-body">
                  <thead className="bg-gray-50">
                    <tr>
                      {['Donor', 'Amount', 'Date', 'Status'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {loading ? (
                      [...Array(5)].map((_, i) => (
                        <tr key={i}><td colSpan={4} className="px-4 py-3"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td></tr>
                      ))
                    ) : recentDonations.length === 0 ? (
                      <tr><td colSpan={4} className="px-4 py-6 text-center text-gray-400">No donations found</td></tr>
                    ) : recentDonations.map((d, i) => (
                      <tr key={d.id || i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 font-medium text-[#1E3A5F] whitespace-nowrap">{d.donorName || d.name || 'Anonymous'}</td>
                        <td className="px-4 py-3 font-numbers font-semibold text-[#0369A1]">₹{Number(d.amount || 0).toLocaleString('en-IN')}</td>
                        <td className="px-4 py-3 text-gray-400 whitespace-nowrap">{d.createdAt ? new Date(d.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[d.status] || statusColors.pending}`}>
                            {d.status || 'pending'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
