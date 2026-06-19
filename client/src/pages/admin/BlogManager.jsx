import React, { useEffect, useState } from 'react';
import { FileText, Plus, Edit, Trash2, Globe, Eye, EyeOff, X, Loader2 } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../utils/api.js';

export default function BlogManager() {
  const { showToast } = useToast();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('create'); // 'create', 'edit'
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Events',
    content: '',
    thumbnailUrl: '',
    status: 'draft',
    metaDescription: '',
  });
  const [saving, setSaving] = useState(false);

  async function fetchPosts() {
    setLoading(true);
    try {
      const res = await api.get('/blog');
      // The backend returns { posts, pagination } as we saw in log transformations
      setPosts(res.posts || res || []);
    } catch (err) {
      console.error('Error fetching blog posts:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleOpenCreate = () => {
    setFormData({
      title: '',
      category: 'Events',
      content: '',
      thumbnailUrl: '',
      status: 'draft',
      metaDescription: '',
    });
    setModalType('create');
    setShowModal(true);
  };

  const handleOpenEdit = (post) => {
    setFormData({
      title: post.title,
      category: post.category,
      content: post.content,
      thumbnailUrl: post.thumbnailUrl || '',
      status: post.status,
      metaDescription: post.metaDescription || '',
    });
    setSelectedPostId(post.id);
    setModalType('edit');
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      showToast('Please fill in title and content fields.', 'error');
      return;
    }

    setSaving(true);
    try {
      if (modalType === 'create') {
        await api.post('/blog', formData);
        showToast('Blog article created successfully!', 'success');
      } else {
        await api.put(`/blog/${selectedPostId}`, formData);
        showToast('Blog article updated successfully!', 'success');
      }
      setShowModal(false);
      fetchPosts();
    } catch (err) {
      showToast(err.message || 'Failed to save blog post.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    try {
      await api.delete(`/blog/${id}`);
      showToast('Blog article deleted successfully!', 'success');
      fetchPosts();
    } catch (err) {
      showToast(err.message || 'Failed to delete blog post.', 'error');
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
                <FileText className="text-[#EA580C]" />
                <span>Blog & Articles Manager</span>
              </h1>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 mt-1">
                Manage press releases, impact stories, announcements, and local drive reports.
              </p>
            </div>
            <button
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-2 bg-[#EA580C] hover:bg-[#c94f0a] text-white font-semibold font-body text-sm px-5 py-2.5 rounded-xl transition shadow-md"
            >
              <Plus size={18} />
              <span>Write Article</span>
            </button>
          </div>

          {/* Core Body */}
          {loading ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 p-12 flex items-center justify-center">
              <Loader2 size={36} className="animate-spin text-primary" />
            </div>
          ) : posts.length === 0 ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 p-12 text-center space-y-4">
              <div className="text-5xl">📝</div>
              <h3 className="font-display font-bold text-lg text-textColor dark:text-white">No Articles Found</h3>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                No blog posts are present in the system. Create one to publish news on the public blog page.
              </p>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-body">
                  <thead className="bg-gray-50 dark:bg-slate-900 border-b border-gray-100 dark:border-white/10">
                    <tr>
                      {['Article Title', 'Category', 'Status', 'Created', 'Actions'].map((h) => (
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
                    {posts.map((post) => (
                      <tr key={post.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-medium text-textColor dark:text-white max-w-sm truncate">
                          {post.title}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="bg-[#E0F2FE] text-[#0369A1] dark:bg-sky-950/30 dark:text-sky-300 px-2.5 py-1 rounded-full text-xs font-semibold">
                            {post.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide inline-flex items-center gap-1 ${
                              post.status === 'published'
                                ? 'bg-green-150 text-green-700 dark:bg-green-950/30 dark:text-green-400'
                                : 'bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-gray-300'
                            }`}
                          >
                            {post.status === 'published' ? <Globe size={12} /> : <EyeOff size={12} />}
                            {post.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">
                          {new Date(post.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap flex items-center gap-2">
                          <button
                            onClick={() => handleOpenEdit(post)}
                            className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-white/5 rounded-lg transition"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(post.id)}
                            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-white/5 rounded-lg transition"
                          >
                            <Trash2 size={16} />
                          </button>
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

      {/* CREATE/EDIT ARTICLE MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl max-w-2xl w-full border border-gray-105 dark:border-white/10 text-gray-800 dark:text-white flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="bg-[#0B1827] p-5 text-white flex items-center justify-between">
              <h3 className="font-display font-bold text-lg capitalize">{modalType} Blog Article</h3>
              <button onClick={() => setShowModal(false)} className="text-white hover:text-accent transition">
                <X size={20} />
              </button>
            </div>

            {/* Form Scroll Body */}
            <form onSubmit={handleSave} className="p-6 space-y-4 overflow-y-auto flex-grow">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g. Sanitary Pad Drive Ghaziabad"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                  >
                    <option value="Events">Events</option>
                    <option value="Success Stories">Success Stories</option>
                    <option value="Announcements">Announcements</option>
                    <option value="Team">Team</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Thumbnail Image URL</label>
                  <input
                    type="url"
                    name="thumbnailUrl"
                    value={formData.thumbnailUrl}
                    onChange={handleInputChange}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-500 font-body">Short Summary / Meta Description</label>
                <input
                  type="text"
                  name="metaDescription"
                  value={formData.metaDescription}
                  onChange={handleInputChange}
                  placeholder="A short summary of the article for listing cards..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-500 font-body">Content Markup / Text *</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  rows="6"
                  placeholder="Write the full content of the post here..."
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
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
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold font-body flex items-center justify-center gap-1.5"
                >
                  {saving && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                  <span>Save Post</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
