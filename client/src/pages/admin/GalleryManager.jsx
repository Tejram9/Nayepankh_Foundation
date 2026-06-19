import React, { useEffect, useState } from 'react';
import { Image, Plus, Trash2, X, Loader2 } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../utils/api.js';

const CATEGORIES = ['Food Drive', 'Education', 'Events', 'Team'];

export default function GalleryManager() {
  const { showToast } = useToast();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal & Upload State
  const [showModal, setShowModal] = useState(false);
  const [inputType, setInputType] = useState('url'); // 'url', 'file'
  const [formData, setFormData] = useState({
    url: '',
    category: 'Food Drive',
    caption: '',
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  async function fetchPhotos() {
    setLoading(true);
    try {
      const res = await api.get('/gallery');
      setPhotos(res.photos || res || []);
    } catch (err) {
      console.error('Error fetching gallery photos:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handleOpenAdd = () => {
    setFormData({
      url: '',
      category: 'Food Drive',
      caption: '',
    });
    setFile(null);
    setInputType('url');
    setShowModal(true);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (inputType === 'url' && !formData.url) {
      showToast('Please enter an image URL.', 'error');
      return;
    }
    if (inputType === 'file' && !file) {
      showToast('Please select a file to upload.', 'error');
      return;
    }

    setUploading(true);
    try {
      if (inputType === 'url') {
        await api.post('/gallery', formData);
      } else {
        // Create Multipart Form Data
        const data = new FormData();
        data.append('photo', file);
        data.append('category', formData.category);
        if (formData.caption) data.append('caption', formData.caption);

        await api.post('/gallery', data, true); // True triggers isMultipart flag in api.post
      }

      showToast('Photo added to gallery successfully!', 'success');
      setShowModal(false);
      fetchPhotos();
    } catch (err) {
      showToast(err.message || 'Failed to upload photo.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this photo?')) return;
    try {
      await api.delete(`/gallery/${id}`);
      showToast('Photo deleted successfully!', 'success');
      fetchPhotos();
    } catch (err) {
      showToast(err.message || 'Failed to delete photo.', 'error');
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
                <Image className="text-[#EA580C]" />
                <span>Gallery Manager</span>
              </h1>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 mt-1">
                Upload and categorize charity photos to showcase public work drives.
              </p>
            </div>
            <button
              onClick={handleOpenAdd}
              className="inline-flex items-center gap-2 bg-[#EA580C] hover:bg-[#c94f0a] text-white font-semibold font-body text-sm px-5 py-2.5 rounded-xl transition shadow-md"
            >
              <Plus size={18} />
              <span>Add Photo</span>
            </button>
          </div>

          {/* Core Body */}
          {loading ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 p-12 flex items-center justify-center">
              <Loader2 size={36} className="animate-spin text-primary" />
            </div>
          ) : photos.length === 0 ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 p-12 text-center space-y-4">
              <div className="text-5xl">🖼️</div>
              <h3 className="font-display font-bold text-lg text-textColor dark:text-white">No Photos Uploaded</h3>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                The gallery is currently empty. Add dynamic photos representing drives to visual archives.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {photos.map((p) => (
                <div
                  key={p.id}
                  className="group relative bg-white dark:bg-[#0B1827]/80 border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm aspect-square"
                >
                  <img
                    src={p.url.startsWith('/') ? `http://localhost:5000${p.url}` : p.url}
                    alt={p.caption || 'Gallery drive'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                    {p.category}
                  </div>
                  
                  {/* Delete Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                      title="Delete Photo"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* ADD PHOTO MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl max-w-md w-full border border-gray-100 dark:border-white/10 text-gray-800 dark:text-white">
            
            {/* Header */}
            <div className="bg-[#0B1827] p-5 text-white flex items-center justify-between">
              <h3 className="font-display font-bold text-lg font-semibold">Add Photo to Gallery</h3>
              <button onClick={() => setShowModal(false)} className="text-white hover:text-accent transition">
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="p-6 space-y-4">
              {/* Selector Image source */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-gray-500 font-body">Image Source</label>
                <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-950 p-1 rounded-lg border border-gray-200 dark:border-white/5">
                  <button
                    type="button"
                    onClick={() => setInputType('url')}
                    className={`py-1.5 rounded text-xs font-semibold font-body ${
                      inputType === 'url' ? 'bg-[#0369A1] text-white' : 'text-gray-500 hover:text-textColor dark:hover:text-white'
                    }`}
                  >
                    Image Link URL
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputType('file')}
                    className={`py-1.5 rounded text-xs font-semibold font-body ${
                      inputType === 'file' ? 'bg-[#0369A1] text-white' : 'text-gray-500 hover:text-textColor dark:hover:text-white'
                    }`}
                  >
                    File Upload
                  </button>
                </div>
              </div>

              {inputType === 'url' ? (
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Photo Image URL *</label>
                  <input
                    type="url"
                    name="url"
                    value={formData.url}
                    onChange={(e) => setFormData((prev) => ({ ...prev, url: e.target.value }))}
                    placeholder="https://images.unsplash.com/..."
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              ) : (
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Select Image File *</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-sky-50 file:text-[#0369A1] hover:file:bg-sky-100"
                  />
                </div>
              )}

              {/* Select Category */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-500 font-body">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Caption */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-500 font-body">Caption / Description</label>
                <input
                  type="text"
                  name="caption"
                  value={formData.caption}
                  onChange={(e) => setFormData((prev) => ({ ...prev, caption: e.target.value }))}
                  placeholder="e.g. FeedingGovernment street children drive"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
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
                  disabled={uploading}
                  className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold font-body flex items-center justify-center gap-1.5"
                >
                  {uploading && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                  <span>Save Image</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
