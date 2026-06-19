import React, { useEffect, useState } from 'react';
import { Calendar, Plus, Edit, Trash2, MapPin, Clock, Users, X, Loader2 } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../utils/api.js';

export default function Events() {
  const { showToast } = useToast();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('create'); // 'create', 'edit'
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    city: '',
    maxVolunteers: 20,
    imageUrl: '',
  });
  const [saving, setSaving] = useState(false);

  async function fetchEvents() {
    setLoading(true);
    try {
      const res = await api.get('/events');
      setEvents(res.events || res || []);
    } catch (err) {
      console.error('Error fetching events:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleOpenCreate = () => {
    setFormData({
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      city: '',
      maxVolunteers: 20,
      imageUrl: '',
    });
    setModalType('create');
    setShowModal(true);
  };

  const handleOpenEdit = (ev) => {
    setFormData({
      title: ev.title,
      description: ev.description,
      date: ev.date,
      time: ev.time,
      location: ev.location,
      city: ev.city,
      maxVolunteers: ev.maxVolunteers,
      imageUrl: ev.imageUrl || '',
    });
    setSelectedEventId(ev.id);
    setModalType('edit');
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'maxVolunteers' ? parseInt(value) || 0 : value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.date || !formData.time || !formData.location || !formData.city) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    setSaving(true);
    try {
      if (modalType === 'create') {
        await api.post('/events', formData);
        showToast('Event created successfully!', 'success');
      } else {
        await api.put(`/events/${selectedEventId}`, formData);
        showToast('Event updated successfully!', 'success');
      }
      setShowModal(false);
      fetchEvents();
    } catch (err) {
      showToast(err.message || 'Failed to save event.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) return;
    try {
      await api.delete(`/events/${id}`);
      showToast('Event deleted successfully!', 'success');
      fetchEvents();
    } catch (err) {
      showToast(err.message || 'Failed to delete event.', 'error');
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
              <h1 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white">
                Manage Events & Drives
              </h1>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 mt-1">
                Schedule and coordinate localized charity distributions and volunteer drives.
              </p>
            </div>
            <button
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-2 bg-[#EA580C] hover:bg-[#c94f0a] text-white font-semibold font-body text-sm px-5 py-2.5 rounded-xl transition shadow-md"
            >
              <Plus size={18} />
              <span>Create Event</span>
            </button>
          </div>

          {/* Core Body */}
          {loading ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-150 p-12 flex items-center justify-center">
              <Loader2 size={36} className="animate-spin text-primary" />
            </div>
          ) : events.length === 0 ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-150 p-12 text-center space-y-4">
              <div className="text-5xl">📅</div>
              <h3 className="font-display font-bold text-lg text-textColor dark:text-white">No Events Scheduled</h3>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                There are no charity drives currently in the system. Create one to allow volunteers to register.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white dark:bg-[#0B1827]/80 border border-gray-100 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  <div>
                    {ev.imageUrl && (
                      <div className="h-44 overflow-hidden relative">
                        <img src={ev.imageUrl} alt={ev.title} className="w-full h-full object-cover" />
                        <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-primary">
                          {ev.status}
                        </span>
                      </div>
                    )}
                    <div className="p-5 space-y-4">
                      <div className="space-y-1">
                        <h3 className="font-display font-bold text-lg text-textColor dark:text-white leading-tight">
                          {ev.title}
                        </h3>
                        <p className="text-xs text-accent font-semibold">{ev.city}</p>
                      </div>
                      <p className="font-body text-xs text-gray-500 dark:text-gray-400 line-clamp-3 leading-relaxed">
                        {ev.description}
                      </p>

                      <div className="space-y-2 pt-2 border-t border-gray-50 dark:border-white/5 font-body text-xs text-gray-550 dark:text-gray-300">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-[#0369A1]" />
                          <span>{ev.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-[#0369A1]" />
                          <span>{ev.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={14} className="text-[#0369A1]" />
                          <span className="truncate">{ev.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users size={14} className="text-[#0369A1]" />
                          <span>Max volunteers: {ev.maxVolunteers}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-5 pt-0 flex items-center justify-end gap-2 border-t border-gray-50 dark:border-white/5 mt-4">
                    <button
                      onClick={() => handleOpenEdit(ev)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-white/5 rounded-lg transition"
                      title="Edit Event"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(ev.id)}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-white/5 rounded-lg transition"
                      title="Delete Event"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* CREATE/EDIT EVENT MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl max-w-lg w-full border border-gray-100 dark:border-white/10 text-gray-800 dark:text-white">
            
            {/* Modal Header */}
            <div className="bg-[#0B1827] p-5 text-white flex items-center justify-between">
              <h3 className="font-display font-bold text-lg capitalize">{modalType} Event</h3>
              <button onClick={() => setShowModal(false)} className="text-white hover:text-accent transition">
                <X size={20} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-500 font-body">Event Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Sanitary Pad Drive Kanpur"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-500 font-body">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Write details about the drive..."
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Date (e.g. 28 Jun 2026) *</label>
                  <input
                    type="text"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    placeholder="28 Jun 2026"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Time (e.g. 10:00 AM) *</label>
                  <input
                    type="text"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    placeholder="10:00 AM"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Location Address *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. Kalyanpur Slums"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="e.g. Kanpur"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Max Volunteers Allowed</label>
                  <input
                    type="number"
                    name="maxVolunteers"
                    value={formData.maxVolunteers}
                    onChange={handleInputChange}
                    placeholder="20"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Image URL (Optional)</label>
                  <input
                    type="url"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleInputChange}
                    placeholder="https://images.unsplash.com/..."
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
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold font-body flex items-center justify-center gap-1.5"
                >
                  {saving && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
