import { useEffect, useState } from 'react';
import {
  CalendarCheck,
  MapPin,
  Clock,
  Loader2,
  CalendarX2,
  CalendarClock,
} from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import api from '../../utils/api.js';

const statusConfig = {
  Attended: { cls: 'bg-emerald-100 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
  Pending: { cls: 'bg-yellow-100 text-yellow-700 border-yellow-200', dot: 'bg-yellow-500' },
  Registered: { cls: 'bg-blue-100 text-blue-700 border-blue-200', dot: 'bg-blue-500' },
  Cancelled: { cls: 'bg-red-100 text-red-700 border-red-200', dot: 'bg-red-500' },
};

const StatusBadge = ({ status }) => {
  const cfg = statusConfig[status] || statusConfig.Pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold font-numbers border ${cfg.cls}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
      {status || 'Pending'}
    </span>
  );
};

const EmptyState = ({ icon: Icon, title, desc }) => (
  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
    <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
      <Icon size={28} className="text-slate-300" />
    </div>
    <p className="text-[#1E3A5F] font-body font-semibold text-sm">{title}</p>
    <p className="text-slate-400 font-body text-sm mt-1">{desc}</p>
  </div>
);

const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export default function Activities() {
  const { user } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.id) return;
      try {
        const res = await api.get(`/users/${user.id}`);
        const regs = res.data?.eventRegistrations || res.data?.registrations || [];
        setRegistrations(regs);
      } catch (err) {
        console.error('Activities fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const now = new Date();
  const past = registrations.filter((r) => {
    const d = r.event?.date || r.date;
    return !d || new Date(d) <= now;
  });
  const upcoming = registrations.filter((r) => {
    const d = r.event?.date || r.date;
    return d && new Date(d) > now;
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#F0F9FF]">
      <DashboardSidebar />

      <main className="flex-grow p-4 md:p-8 pt-16 md:pt-8 overflow-x-hidden">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-[#1E3A5F] font-display font-bold text-2xl">My Activities</h1>
            <p className="text-slate-500 font-body text-sm mt-0.5">
              Track all your volunteer events and hours
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 size={36} className="animate-spin text-[#0369A1]" />
            </div>
          ) : (
            <>
              {/* Summary Strip */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  {
                    label: 'Total Registrations',
                    value: registrations.length,
                    color: 'text-[#0369A1]',
                    bg: 'bg-[#0369A1]/10',
                  },
                  {
                    label: 'Events Attended',
                    value: registrations.filter((r) => r.status === 'Attended').length,
                    color: 'text-emerald-600',
                    bg: 'bg-emerald-50',
                  },
                  {
                    label: 'Total Hours',
                    value: registrations.reduce((s, r) => s + (r.hours || 0), 0),
                    color: 'text-[#EA580C]',
                    bg: 'bg-[#EA580C]/10',
                  },
                ].map(({ label, value, color, bg }) => (
                  <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-white/60 text-center">
                    <p className={`text-2xl font-bold font-numbers ${color}`}>{value}</p>
                    <p className="text-slate-500 text-xs font-body mt-0.5">{label}</p>
                  </div>
                ))}
              </div>

              {/* Upcoming Events */}
              {upcoming.length > 0 && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                  <div className="px-6 py-4 bg-gradient-to-r from-[#0369A1]/5 to-transparent border-b border-slate-100 flex items-center gap-2">
                    <CalendarClock size={18} className="text-[#0369A1]" />
                    <h2 className="text-[#1E3A5F] font-display font-bold text-base">
                      Upcoming Events
                    </h2>
                    <span className="ml-auto bg-[#0369A1]/10 text-[#0369A1] text-xs font-numbers font-semibold px-2.5 py-0.5 rounded-full">
                      {upcoming.length}
                    </span>
                  </div>
                  <div className="divide-y divide-slate-50">
                    {upcoming.map((reg, idx) => (
                      <div
                        key={reg.id || idx}
                        className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-3 hover:bg-[#F0F9FF] transition-colors"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-[#0369A1]/10 flex items-center justify-center flex-shrink-0">
                            <CalendarCheck size={18} className="text-[#0369A1]" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[#1E3A5F] font-semibold font-body text-sm truncate">
                              {reg.event?.title || reg.eventTitle || 'Event'}
                            </p>
                            <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5">
                              {(reg.event?.date || reg.date) && (
                                <span className="flex items-center gap-1 text-slate-400 text-xs font-body">
                                  <CalendarCheck size={11} />
                                  {formatDate(reg.event?.date || reg.date)}
                                </span>
                              )}
                              {(reg.event?.location || reg.location) && (
                                <span className="flex items-center gap-1 text-slate-400 text-xs font-body">
                                  <MapPin size={11} />
                                  {reg.event?.location || reg.location}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <StatusBadge status={reg.status || 'Registered'} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Past Activities Table */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                  <CalendarX2 size={18} className="text-[#EA580C]" />
                  <h2 className="text-[#1E3A5F] font-display font-bold text-base">
                    Activity History
                  </h2>
                  <span className="ml-auto bg-[#EA580C]/10 text-[#EA580C] text-xs font-numbers font-semibold px-2.5 py-0.5 rounded-full">
                    {past.length}
                  </span>
                </div>

                {past.length === 0 ? (
                  <EmptyState
                    icon={CalendarX2}
                    title="No activities yet"
                    desc="Join an event to get started!"
                  />
                ) : (
                  <>
                    {/* Desktop Table */}
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full text-sm font-body">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-100">
                            {['Event Name', 'Date', 'Location', 'City', 'Hours', 'Status'].map(
                              (h) => (
                                <th
                                  key={h}
                                  className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide"
                                >
                                  {h}
                                </th>
                              )
                            )}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {past.map((reg, idx) => (
                            <tr
                              key={reg.id || idx}
                              className="hover:bg-[#F0F9FF] transition-colors"
                            >
                              <td className="px-5 py-3.5 text-[#1E3A5F] font-medium max-w-[200px] truncate">
                                {reg.event?.title || reg.eventTitle || '—'}
                              </td>
                              <td className="px-5 py-3.5 text-slate-500">
                                {formatDate(reg.event?.date || reg.date)}
                              </td>
                              <td className="px-5 py-3.5 text-slate-500 max-w-[150px] truncate">
                                {reg.event?.location || reg.location || '—'}
                              </td>
                              <td className="px-5 py-3.5 text-slate-500">
                                {reg.event?.city || reg.city || '—'}
                              </td>
                              <td className="px-5 py-3.5">
                                {reg.hours ? (
                                  <span className="flex items-center gap-1 text-[#0369A1] font-numbers font-semibold">
                                    <Clock size={13} />
                                    {reg.hours}h
                                  </span>
                                ) : (
                                  <span className="text-slate-300">—</span>
                                )}
                              </td>
                              <td className="px-5 py-3.5">
                                <StatusBadge status={reg.status} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="md:hidden divide-y divide-slate-50">
                      {past.map((reg, idx) => (
                        <div key={reg.id || idx} className="px-4 py-4">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <p className="text-[#1E3A5F] font-semibold font-body text-sm truncate">
                                {reg.event?.title || reg.eventTitle || 'Event'}
                              </p>
                              <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1">
                                <span className="flex items-center gap-1 text-slate-400 text-xs">
                                  <CalendarCheck size={11} />
                                  {formatDate(reg.event?.date || reg.date)}
                                </span>
                                {(reg.event?.location || reg.location) && (
                                  <span className="flex items-center gap-1 text-slate-400 text-xs">
                                    <MapPin size={11} />
                                    {reg.event?.location || reg.location}
                                  </span>
                                )}
                                {reg.hours && (
                                  <span className="flex items-center gap-1 text-[#0369A1] text-xs font-numbers font-semibold">
                                    <Clock size={11} />
                                    {reg.hours}h
                                  </span>
                                )}
                              </div>
                            </div>
                            <StatusBadge status={reg.status} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
