import React, { useEffect, useState } from 'react';
import { Briefcase, Check, X, Eye, FileText, Globe, Loader2 } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../utils/api.js';

const statusBadge = {
  pending: 'bg-yellow-100 text-yellow-750 dark:bg-yellow-950/20 dark:text-yellow-400',
  reviewing: 'bg-blue-100 text-blue-755 dark:bg-blue-950/20 dark:text-blue-400',
  selected: 'bg-green-100 text-green-755 dark:bg-green-950/20 dark:text-green-400',
  rejected: 'bg-red-100 text-red-755 dark:bg-red-950/20 dark:text-red-400',
};

export default function Internships() {
  const { showToast } = useToast();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  async function fetchApplications() {
    setLoading(true);
    try {
      // Send selected status filter if not 'All'
      const query = filter !== 'All' ? `?status=${filter.toLowerCase()}` : '';
      const res = await api.get(`/internships${query}`);
      setApplications(res.applications || res || []);
    } catch (err) {
      console.error('Error fetching internship applications:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchApplications();
  }, [filter]);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const res = await api.put(`/internships/${id}/status`, { status: newStatus });
      showToast(res.message || 'Application status updated successfully!', 'success');
      fetchApplications();
    } catch (err) {
      showToast(err.message || 'Failed to update application status.', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF] dark:bg-bgDark transition-colors duration-250">
      <AdminSidebar />

      <main className="lg:pl-64 pt-16 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white flex items-center gap-2">
                <Briefcase className="text-[#EA580C]" />
                <span>Internship Applications</span>
              </h1>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 mt-1">
                Review submitted projects and onboard student technical volunteers.
              </p>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-gray-150 dark:border-white/5 p-1 rounded-xl shadow-sm">
              {['All', 'Pending', 'Reviewing', 'Selected', 'Rejected'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-body transition-colors ${
                    filter === status
                      ? 'bg-primary text-white'
                      : 'text-gray-500 hover:text-textColor dark:text-gray-450 dark:hover:text-white'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Core Body */}
          {loading ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 p-12 flex items-center justify-center">
              <Loader2 size={36} className="animate-spin text-primary" />
            </div>
          ) : applications.length === 0 ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 p-12 text-center space-y-4">
              <div className="text-5xl">📥</div>
              <h3 className="font-display font-bold text-lg text-textColor dark:text-white">No Applications</h3>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                No internship submissions found matching the selected filters.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="bg-white dark:bg-[#0B1827]/80 border border-gray-100 dark:border-white/10 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between gap-6"
                >
                  {/* Left Side: Applicant details & text */}
                  <div className="space-y-4 flex-grow max-w-3xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-textColor dark:text-white font-numbers">
                        {app.user?.name ? app.user.name.slice(0, 2).toUpperCase() : 'AP'}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-textColor dark:text-white">
                          {app.user?.name || 'Anonymous'}
                        </h3>
                        <p className="text-xs text-gray-400 font-body">
                          {app.user?.email} · {app.user?.phone} · {app.user?.city}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-50 dark:border-white/5 pt-4 text-xs font-body text-textColor/80 dark:text-gray-300">
                      <div>
                        <span className="block text-gray-400 font-bold uppercase tracking-wider text-[10px]">Role Applied</span>
                        <span className="font-semibold block mt-0.5 capitalize">{app.roleApplied}</span>
                      </div>
                      <div>
                        <span className="block text-gray-400 font-bold uppercase tracking-wider text-[10px]">Submission Link</span>
                        <a
                          href={app.submissionLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#0369A1] dark:text-sky-450 hover:underline font-semibold block mt-0.5 truncate max-w-[180px]"
                        >
                          {app.submissionLink}
                        </a>
                      </div>
                      <div>
                        <span className="block text-gray-400 font-bold uppercase tracking-wider text-[10px]">Skills</span>
                        <span className="font-semibold block mt-0.5 capitalize">
                          {(() => {
                            try {
                              const parsed = JSON.parse(app.user?.skills || '[]');
                              return parsed.join(', ');
                            } catch {
                              return app.user?.skills || '—';
                            }
                          })()}
                        </span>
                      </div>
                    </div>

                    {app.message && (
                      <div className="bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 p-3.5 rounded-xl text-xs font-body leading-relaxed text-gray-650 dark:text-gray-300">
                        <strong className="block text-[10px] text-gray-400 uppercase tracking-wider font-bold mb-1">Cover Note:</strong>
                        "{app.message}"
                      </div>
                    )}
                  </div>

                  {/* Right Side: Status badge & actions */}
                  <div className="flex flex-col justify-between items-end gap-4 min-w-[150px] border-l border-gray-50 dark:border-white/5 pl-0 md:pl-6">
                    <div className="text-right">
                      <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Status</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-block ${statusBadge[app.status] || statusBadge.pending}`}>
                        {app.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 pt-4">
                      {app.status === 'pending' && (
                        <button
                          onClick={() => handleUpdateStatus(app.id, 'reviewing')}
                          className="px-3 py-1.5 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-800/40 dark:text-blue-400 dark:hover:bg-blue-900/10 font-body text-xs font-bold transition"
                        >
                          Review
                        </button>
                      )}
                      {(app.status === 'pending' || app.status === 'reviewing') && (
                        <>
                          <button
                            onClick={() => handleUpdateStatus(app.id, 'selected')}
                            className="p-1.5 rounded-lg bg-green-600 hover:bg-green-700 text-white transition"
                            title="Select / Onboard Application"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(app.id, 'rejected')}
                            className="p-1.5 rounded-lg bg-red-650 hover:bg-red-700 text-white transition"
                            title="Reject Application"
                          >
                            <X size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
