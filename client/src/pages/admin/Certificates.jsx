import React, { useEffect, useState } from 'react';
import { Award, Plus, Calendar, User, Check, X, Loader2 } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../utils/api.js';

export default function Certificates() {
  const { showToast } = useToast();
  const [certificates, setCertificates] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    userId: '',
    type: 'volunteer',
    startDate: '',
    endDate: '',
  });
  const [issuing, setIssuing] = useState(false);

  async function fetchAllData() {
    setLoading(true);
    try {
      const [certRes, volRes] = await Promise.all([
        api.get('/certificates'),
        api.get('/users'),
      ]);

      const certs = certRes.certificates || certRes || [];
      setCertificates(certs);

      const users = volRes.users || volRes || [];
      const volsOnly = users.filter((u) => u.role === 'volunteer');
      setVolunteers(volsOnly);
    } catch (err) {
      console.error('Error fetching admin certificate data:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAllData();
  }, []);

  const handleOpenIssue = () => {
    setFormData({
      userId: '',
      type: 'volunteer',
      startDate: '',
      endDate: '',
    });
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleIssue = async (e) => {
    e.preventDefault();
    if (!formData.userId || !formData.startDate || !formData.endDate) {
      showToast('Please select a volunteer and fill in the dates.', 'error');
      return;
    }

    setIssuing(true);
    try {
      await api.post('/certificates', formData);
      showToast('Certificate issued successfully and notification email sent!', 'success');
      setShowModal(false);
      fetchAllData();
    } catch (err) {
      showToast(err.message || 'Failed to issue certificate.', 'error');
    } finally {
      setIssuing(false);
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
                <Award className="text-[#EA580C]" />
                <span>Issue &amp; Manage Certificates</span>
              </h1>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 mt-1">
                Generate official UP Govt. registered volunteer credentials and internship letters.
              </p>
            </div>
            <button
              onClick={handleOpenIssue}
              className="inline-flex items-center gap-2 bg-[#EA580C] hover:bg-[#c94f0a] text-white font-semibold font-body text-sm px-5 py-2.5 rounded-xl transition shadow-md"
            >
              <Plus size={18} />
              <span>Issue Certificate</span>
            </button>
          </div>

          {/* Core Body */}
          {loading ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 p-12 flex items-center justify-center">
              <Loader2 size={36} className="animate-spin text-primary" />
            </div>
          ) : certificates.length === 0 ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 p-12 text-center space-y-4">
              <div className="text-5xl">🎖️</div>
              <h3 className="font-display font-bold text-lg text-textColor dark:text-white">No Certificates Issued</h3>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                No credentials have been generated yet. You can issue a certificate to a registered volunteer using the button above.
              </p>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-body">
                  <thead className="bg-gray-50 dark:bg-slate-900 border-b border-gray-100 dark:border-white/10">
                    <tr>
                      {['Certificate ID', 'Volunteer Name', 'Type', 'Period', 'Issued By', 'Verification Link'].map((h) => (
                        <th
                          key={h}
                          className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-white/15">
                    {certificates.map((c) => (
                      <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-numbers font-bold text-textColor dark:text-sky-350 whitespace-nowrap">
                          {c.id}
                        </td>
                        <td className="px-6 py-4 font-medium text-textColor dark:text-white whitespace-nowrap">
                          {c.user?.name || 'Deleted Volunteer'}
                          {c.user?.email && <span className="block text-[10px] text-gray-400">{c.user.email}</span>}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                            c.type === 'internship'
                              ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400'
                              : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400'
                          }`}>
                            {c.type === 'internship' ? 'internship' : 'volunteer'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-500 dark:text-gray-450 font-numbers whitespace-nowrap">
                          {c.startDate} to {c.endDate}
                        </td>
                        <td className="px-6 py-4 text-gray-500 dark:text-gray-450 whitespace-nowrap">
                          {c.admin?.name || 'Administrator'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <a
                            href={c.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0369A1] dark:text-sky-400 hover:underline font-semibold text-xs"
                          >
                            Verify Credential
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ISSUE CERTIFICATE MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl max-w-md w-full border border-gray-100 dark:border-white/10 text-gray-800 dark:text-white">
            
            {/* Modal Header */}
            <div className="bg-[#0B1827] p-5 text-white flex items-center justify-between">
              <h3 className="font-display font-bold text-lg">Issue Recognition Certificate</h3>
              <button onClick={() => setShowModal(false)} className="text-white hover:text-accent transition">
                <X size={20} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleIssue} className="p-6 space-y-4">
              {/* Select Volunteer */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-500 font-body">Select Volunteer *</label>
                <select
                  name="userId"
                  value={formData.userId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                >
                  <option value="" disabled>Choose volunteer recipient...</option>
                  {volunteers.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.email})
                    </option>
                  ))}
                </select>
              </div>

              {/* Certificate Type */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-500 font-body">Certificate Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                >
                  <option value="volunteer">Volunteer Service Certificate</option>
                  <option value="internship">Internship Completion Certificate</option>
                </select>
              </div>

              {/* Start & End Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Start Date (e.g. 15 Apr 2026)</label>
                  <input
                    type="text"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    placeholder="15 Apr 2026"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">End Date (e.g. 15 Jun 2026)</label>
                  <input
                    type="text"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    placeholder="15 Jun 2026"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-50 dark:border-white/5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 text-sm font-semibold font-body"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={issuing}
                  className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold font-body flex items-center justify-center gap-1.5 animate-pulse-slow"
                >
                  {issuing && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                  <span>Generate Credential</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
