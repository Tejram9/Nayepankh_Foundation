import { useEffect, useState, useCallback } from 'react';
import { Search, Download, Eye, UserCheck, UserX, Trash2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import api from '../../utils/api.js';
import { useAuth } from '../../context/AuthContext.jsx';

const PAGE_SIZE = 10;

const statusColors = {
  active:   'bg-green-100 text-green-700',
  inactive: 'bg-gray-100 text-gray-500',
};

function Badge({ text }) {
  return (
    <span className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-body font-medium mr-1 mb-1">
      {text}
    </span>
  );
}

export default function Volunteers() {
  const { token } = useAuth();
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [viewUser, setViewUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchVolunteers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/users', { headers: { Authorization: `Bearer ${token}` } });
      setVolunteers(res.data?.users || res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { fetchVolunteers(); }, [fetchVolunteers]);

  const cities = [...new Set(volunteers.map(v => v.city).filter(Boolean))].sort();

  const filtered = volunteers.filter(v => {
    const q = search.toLowerCase();
    const matchSearch = !q || v.name?.toLowerCase().includes(q) || v.email?.toLowerCase().includes(q) || v.phone?.includes(q);
    const matchCity   = !cityFilter || v.city === cityFilter;
    const matchStatus = !statusFilter || v.status === statusFilter;
    return matchSearch && matchCity && matchStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleStatusToggle = async (v) => {
    setActionLoading(true);
    const newStatus = v.status === 'active' ? 'inactive' : 'active';
    try {
      await api.put(`/users/${v.id}/status`, { status: newStatus }, { headers: { Authorization: `Bearer ${token}` } });
      setVolunteers(prev => prev.map(u => u.id === v.id ? { ...u, status: newStatus } : u));
      showToast(`${v.name} marked as ${newStatus}`);
    } catch (err) {
      showToast('Failed to update status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setActionLoading(true);
    try {
      await api.delete(`/users/${deleteTarget.id}`, { headers: { Authorization: `Bearer ${token}` } });
      setVolunteers(prev => prev.filter(u => u.id !== deleteTarget.id));
      showToast(`${deleteTarget.name} deleted`);
      setDeleteTarget(null);
    } catch (err) {
      showToast('Failed to delete volunteer');
    } finally {
      setActionLoading(false);
    }
  };

  const exportCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'City', 'Skills', 'Status', 'Joined Date'];
    const rows = filtered.map(v => [
      v.name, v.email, v.phone || '', v.city || '',
      (v.skills || []).join('; '), v.status || 'active',
      v.createdAt ? new Date(v.createdAt).toLocaleDateString('en-IN') : ''
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a'); a.href = url; a.download = 'volunteers.csv'; a.click();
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
              <h1 className="font-display text-2xl font-bold text-[#1E3A5F]">Volunteers</h1>
              <p className="font-body text-sm text-gray-500 mt-1">{filtered.length} volunteers found</p>
            </div>
            <button onClick={exportCSV} className="flex items-center gap-2 bg-[#0369A1] hover:bg-[#025585] text-white px-4 py-2 rounded-lg text-sm font-body font-medium transition-colors">
              <Download size={16} /> Export CSV
            </button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-5 flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search name, email, phone…"
                className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm font-body focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30"
              />
            </div>
            <select value={cityFilter} onChange={e => { setCityFilter(e.target.value); setPage(1); }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30">
              <option value="">All Cities</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30">
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-body">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Name', 'Email', 'Phone', 'City', 'Skills', 'Status', 'Joined', 'Actions'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {loading ? (
                    [...Array(6)].map((_, i) => (
                      <tr key={i}><td colSpan={8} className="px-4 py-3"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td></tr>
                    ))
                  ) : paginated.length === 0 ? (
                    <tr><td colSpan={8} className="px-4 py-10 text-center text-gray-400">No volunteers match your filters</td></tr>
                  ) : paginated.map(v => (
                    <tr key={v.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-[#1E3A5F] whitespace-nowrap">{v.name}</td>
                      <td className="px-4 py-3 text-gray-500 max-w-[160px] truncate">{v.email}</td>
                      <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{v.phone || '—'}</td>
                      <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{v.city || '—'}</td>
                      <td className="px-4 py-3 max-w-[180px]">
                        <div className="flex flex-wrap">
                          {(v.skills || []).slice(0, 3).map(s => <Badge key={s} text={s} />)}
                          {(v.skills || []).length > 3 && <span className="text-xs text-gray-400">+{v.skills.length - 3}</span>}
                          {(!v.skills || v.skills.length === 0) && <span className="text-gray-400">—</span>}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[v.status] || statusColors.active}`}>
                          {v.status || 'active'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-400 whitespace-nowrap">
                        {v.createdAt ? new Date(v.createdAt).toLocaleDateString('en-IN') : '—'}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button onClick={() => setViewUser(v)} title="View" className="p-1.5 rounded-lg text-[#0369A1] hover:bg-blue-50 transition-colors">
                            <Eye size={15} />
                          </button>
                          <button onClick={() => handleStatusToggle(v)} disabled={actionLoading} title={v.status === 'active' ? 'Deactivate' : 'Activate'}
                            className={`p-1.5 rounded-lg transition-colors ${v.status === 'active' ? 'text-yellow-600 hover:bg-yellow-50' : 'text-green-600 hover:bg-green-50'}`}>
                            {v.status === 'active' ? <UserX size={15} /> : <UserCheck size={15} />}
                          </button>
                          <button onClick={() => setDeleteTarget(v)} title="Delete" className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors">
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <p className="font-body text-sm text-gray-500">
              Showing {Math.min((page-1)*PAGE_SIZE+1, filtered.length)}–{Math.min(page*PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-body disabled:opacity-40 hover:bg-gray-50 transition-colors">
                <ChevronLeft size={14} /> Prev
              </button>
              {[...Array(Math.min(5, totalPages))].map((_, i) => {
                const pg = i + 1;
                return (
                  <button key={pg} onClick={() => setPage(pg)}
                    className={`w-8 h-8 rounded-lg text-sm font-body font-medium transition-colors ${page === pg ? 'bg-[#0369A1] text-white' : 'border border-gray-200 hover:bg-gray-50'}`}>
                    {pg}
                  </button>
                );
              })}
              <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page === totalPages}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-body disabled:opacity-40 hover:bg-gray-50 transition-colors">
                Next <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* View Modal */}
      {viewUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative">
            <button onClick={() => setViewUser(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={20} /></button>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-[#0369A1] flex items-center justify-center text-white text-xl font-bold font-numbers">
                {viewUser.name?.charAt(0)?.toUpperCase()}
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#1E3A5F]">{viewUser.name}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[viewUser.status] || statusColors.active}`}>
                  {viewUser.status || 'active'}
                </span>
              </div>
            </div>
            <dl className="space-y-3 text-sm font-body">
              {[
                ['Email', viewUser.email],
                ['Phone', viewUser.phone || '—'],
                ['City', viewUser.city || '—'],
                ['Joined', viewUser.createdAt ? new Date(viewUser.createdAt).toLocaleDateString('en-IN') : '—'],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between gap-4 py-2 border-b border-gray-50">
                  <dt className="text-gray-500 font-medium">{label}</dt>
                  <dd className="text-[#1E3A5F] text-right">{val}</dd>
                </div>
              ))}
              <div className="py-2">
                <dt className="text-gray-500 font-medium mb-2">Skills</dt>
                <dd className="flex flex-wrap gap-1">
                  {(viewUser.skills || []).length > 0
                    ? viewUser.skills.map(s => <Badge key={s} text={s} />)
                    : <span className="text-gray-400">No skills listed</span>}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6">
            <h3 className="font-display text-lg font-bold text-[#1E3A5F] mb-2">Confirm Delete</h3>
            <p className="font-body text-sm text-gray-600 mb-6">
              Are you sure you want to delete <strong>{deleteTarget.name}</strong>? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteTarget(null)} className="flex-1 border border-gray-200 rounded-lg py-2 text-sm font-body font-medium hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={handleDelete} disabled={actionLoading}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-lg py-2 text-sm font-body font-medium transition-colors disabled:opacity-50">
                {actionLoading ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1E3A5F] text-white px-4 py-3 rounded-xl shadow-lg font-body text-sm animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  );
}
