import React, { useEffect, useState } from 'react';
import { CreditCard, Calendar, RefreshCw, Loader2, ArrowRight } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar.jsx';
import api from '../../utils/api.js';

const statusColor = {
  success: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function Donations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchMyDonations() {
    setLoading(true);
    try {
      const res = await api.get('/donations/my');
      setDonations(res || []);
    } catch (err) {
      console.error('Error fetching my donations:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMyDonations();
  }, []);

  const totalDonated = donations
    .filter((d) => d.status === 'success')
    .reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#F0F9FF] dark:bg-bgDark transition-colors duration-250">
      <DashboardSidebar />

      <main className="flex-grow p-4 md:p-8 pt-16 md:pt-8 overflow-x-hidden">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white">
                My Donations
              </h1>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 mt-1">
                Your financial support enables immediate ground-level drives.
              </p>
            </div>
            <button
              onClick={fetchMyDonations}
              className="p-2.5 rounded-xl border border-gray-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/5 transition text-[#1E3A5F] dark:text-white"
              aria-label="Refresh donations"
            >
              <RefreshCw size={18} />
            </button>
          </div>

          {/* Stat Band */}
          <div className="bg-white dark:bg-[#0B1827]/60 border border-white/60 dark:border-white/10 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center">
                <CreditCard size={24} className="text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-textColor/60 dark:text-gray-400 text-xs font-body uppercase font-bold tracking-wider">
                  Total Contributions
                </p>
                <p className="text-[#1E3A5F] dark:text-white text-3xl font-extrabold font-numbers mt-0.5">
                  ₹{totalDonated.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
            <div className="text-xs font-body text-textColor/70 dark:text-gray-300 max-w-sm leading-relaxed">
              💡 100% of these funds are directly used to buy cooked meals, notebooks, woolens, and period hygiene kits. Thank you for your support!
            </div>
          </div>

          {/* List Section */}
          {loading ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-white/60 dark:border-white/10 shadow-sm p-12 flex items-center justify-center">
              <Loader2 size={36} className="animate-spin text-primary" />
            </div>
          ) : donations.length === 0 ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-white/60 dark:border-white/10 shadow-sm p-12 text-center space-y-4">
              <div className="text-5xl">❤️</div>
              <h3 className="font-display font-bold text-lg text-textColor dark:text-white">
                No Donations Found
              </h3>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                You haven't made any donations yet. Your first donation can buy immediate meals or books for slum children.
              </p>
              <div className="pt-2">
                <a
                  href="/donate"
                  className="inline-flex items-center gap-2 bg-[#EA580C] hover:bg-[#c94f0a] text-white font-semibold font-body text-sm px-6 py-3 rounded-xl transition shadow-md"
                >
                  <span>Support a Cause</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-white/60 dark:border-white/10 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-body">
                  <thead className="bg-gray-50 dark:bg-slate-900 border-b border-gray-100 dark:border-white/10">
                    <tr>
                      {['Transaction ID', 'Amount (INR)', 'Date', 'Status', 'Message'].map((h) => (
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
                    {donations.map((d) => (
                      <tr key={d.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-numbers font-medium text-[#1E3A5F] dark:text-sky-300 whitespace-nowrap">
                          {d.transactionId}
                        </td>
                        <td className="px-6 py-4 font-numbers font-bold text-textColor dark:text-white whitespace-nowrap">
                          ₹{d.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="px-6 py-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">
                          {new Date(d.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                              statusColor[d.status] || 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {d.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-500 dark:text-gray-400 max-w-xs truncate">
                          {d.message || <span className="text-gray-300 dark:text-gray-600">—</span>}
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
    </div>
  );
}
