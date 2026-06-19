import { useEffect, useState, useCallback } from 'react';
import { Search, Download, Eye, X, IndianRupee, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import api from '../../utils/api.js';
import { useAuth } from '../../context/AuthContext.jsx';

const STATUS_COLORS = {
  success:   'bg-green-100 text-green-700',
  completed: 'bg-green-100 text-green-700',
  pending:   'bg-yellow-100 text-yellow-700',
  failed:    'bg-red-100 text-red-600',
  refunded:  'bg-purple-100 text-purple-700',
};

function SummaryCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
      <div className={`p-3 rounded-xl ${color}`}><Icon size={22} className="text-white" /></div>
      <div>
        <p className="font-body text-sm text-gray-500">{label}</p>
        <p className="font-numbers text-xl font-bold text-[#1E3A5F] mt-0.5">{value}</p>
      </div>
    </div>
  );
}

export default function AdminDonations() {
  const { token } = useAuth();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [viewDonation, setViewDonation] = useState(null);

  const fetchDonations = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/donations', { headers: { Authorization: `Bearer ${token}` } });
      setDonations(res.data?.donations || res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { fetchDonations(); }, [fetchDonations]);

  const filtered = donations.filter(d => {
    const q = search.toLowerCase();
    const matchSearch = !q ||
      (d.donorName || d.name || '').toLowerCase().includes(q) ||
      (d.email || '').toLowerCase().includes(q) ||
      (d.txnId || d.transactionId || '').toLowerCase().includes(q);
    const matchStatus = !statusFilter || d.status === statusFilter;
    const dDate = d.createdAt ? new Date(d.createdAt) : null;
    const matchFrom = !fromDate || (dDate && dDate >= new Date(fromDate));
    const matchTo   = !toDate   || (dDate && dDate <= new Date(toDate + 'T23:59:59'));
    return matchSearch && matchStatus && matchFrom && matchTo;
  });

  const total     = donations.reduce((s, d) => s + Number(d.amount || 0), 0);
  const now       = new Date();
  const thisMonth = donations
    .filter(d => { const dt = new Date(d.createdAt); return dt.getMonth() === now.getMonth() && dt.getFullYear() === now.getFullYear(); })
    .reduce((s, d) => s + Number(d.amount || 0), 0);
  const successCount = donations.filter(d => ['success','completed'].includes(d.status)).length;
  const pendingCount = donations.filter(d => d.status === 'pending').length;

  const exportCSV = () => {
    const headers = ['Donor Name', 'Email', 'Amount', 'Date', 'Txn ID', 'Status'];
    const rows = filtered.map(d => [
      d.donorName || d.name || 'Anonymous', d.email || '', d.amount || 0,
      d.createdAt ? new Date(d.createdAt).toLocaleDateString('en-IN') : '',
      d.txnId || d.transactionId || '',
      d.status || 'pending'
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'donations.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF]">
      <AdminSidebar />
      <main className="lg:pl-64 pt-16 p-6 transition-all duration-300">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#1E3A5F]">Donations</h1>
              <p className="font-body text-sm text-gray-500 mt-1">{filtered.length} records found</p>
            </div>
            <button onClick={exportCSV} className="flex items-center gap-2 bg-[#0369A1] hover:bg-[#025585] text-white px-4 py-2 rounded-lg text-sm font-body font-medium transition-colors">
              <Download size={16} /> Export CSV
            </button>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            <SummaryCard icon={IndianRupee}   label="Total Collected"    value={`₹${total.toLocaleString('en-IN')}`}        color="bg-[#0369A1]" />
            <SummaryCard icon={IndianRupee}   label="This Month"         value={`₹${thisMonth.toLocaleString('en-IN')}`}    color="bg-[#EA580C]" />
            <SummaryCard icon={CheckCircle}   label="Successful"         value={successCount}                               color="bg-green-500" />
            <SummaryCard icon={Clock}         label="Pending"            value={pendingCount}                               color="bg-yellow-500" />
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-5 flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search donor, email, txn ID…"
                className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm font-body focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30"
              />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30">
              <option value="">All Statuses</option>
              <option value="success">Success</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>
            <div className="flex items-center gap-2">
              <label className="text-xs text-gray-500 font-body whitespace-nowrap">From</label>
              <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30" />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-gray-500 font-body whitespace-nowrap">To</label>
              <input type="date" value={toDate} onChange={e => setToDate(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30" />
            </div>
            {(search || statusFilter || fromDate || toDate) && (
              <button onClick={() => { setSearch(''); setStatusFilter(''); setFromDate(''); setToDate(''); }}
                className="flex items-center gap-1 text-sm font-body text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg px-3 py-2">
                <X size={14} /> Clear
              </button>
            )}
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-body">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Donor Name', 'Email', 'Amount', 'Date', 'Txn ID', 'Status', 'Action'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {loading ? (
                    [...Array(6)].map((_, i) => (
                      <tr key={i}><td colSpan={7} className="px-4 py-3"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td></tr>
                    ))
                  ) : filtered.length === 0 ? (
                    <tr><td colSpan={7} className="px-4 py-10 text-center text-gray-400">No donations match your filters</td></tr>
                  ) : filtered.map((d, i) => (
                    <tr key={d.id || i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-[#1E3A5F] whitespace-nowrap">{d.donorName || d.name || 'Anonymous'}</td>
                      <td className="px-4 py-3 text-gray-500 max-w-[160px] truncate">{d.email || '—'}</td>
                      <td className="px-4 py-3 font-numbers font-semibold text-[#0369A1] whitespace-nowrap">₹{Number(d.amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3 text-gray-400 whitespace-nowrap">{d.createdAt ? new Date(d.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                      <td className="px-4 py-3 text-gray-400 font-mono text-xs">{d.txnId || d.transactionId || '—'}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[d.status] || STATUS_COLORS.pending}`}>
                          {d.status || 'pending'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => setViewDonation(d)} className="p-1.5 rounded-lg text-[#0369A1] hover:bg-blue-50 transition-colors">
                          <Eye size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* View Modal */}
      {viewDonation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative">
            <button onClick={() => setViewDonation(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={20} /></button>
            <h3 className="font-display text-lg font-bold text-[#1E3A5F] mb-4">Donation Details</h3>
            <dl className="space-y-0 text-sm font-body">
              {[
                ['Donor Name', viewDonation.donorName || viewDonation.name || 'Anonymous'],
                ['Email', viewDonation.email || '—'],
                ['Amount', `₹${Number(viewDonation.amount || 0).toLocaleString('en-IN')}`],
                ['Date', viewDonation.createdAt ? new Date(viewDonation.createdAt).toLocaleString('en-IN') : '—'],
                ['Txn ID', viewDonation.txnId || viewDonation.transactionId || '—'],
                ['Status', viewDonation.status || 'pending'],
                ['Phone', viewDonation.phone || '—'],
                ['Message', viewDonation.message || '—'],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between gap-4 py-2.5 border-b border-gray-50 last:border-0">
                  <dt className="text-gray-500 font-medium">{label}</dt>
                  <dd className="text-[#1E3A5F] text-right">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
