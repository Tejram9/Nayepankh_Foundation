import React, { useEffect, useState } from 'react';
import { Settings as SettingsIcon, Save, RefreshCw, Loader2 } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../utils/api.js';

export default function Settings() {
  const { showToast } = useToast();
  const [settings, setSettings] = useState({
    site_name: '',
    contact_email: '',
    contact_phone: '',
    stat_lives_impacted: '',
    stat_cities_covered: '',
    stat_volunteers: '',
    stat_years_service: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function fetchSettings() {
    setLoading(true);
    try {
      const res = await api.get('/settings');
      if (res && res.settings) {
        setSettings({
          site_name: res.settings.site_name || 'NayePankh Foundation',
          contact_email: res.settings.contact_email || 'info@nayepankh.org',
          contact_phone: res.settings.contact_phone || '+91 80000 80000',
          stat_lives_impacted: res.settings.stat_lives_impacted || '2L+',
          stat_cities_covered: res.settings.stat_cities_covered || '10+',
          stat_volunteers: res.settings.stat_volunteers || '5000+',
          stat_years_service: res.settings.stat_years_service || '3+',
        });
      }
    } catch (err) {
      console.error('Error fetching site settings:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/settings', { settings });
      showToast('Site settings updated successfully!', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to update site settings.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF] dark:bg-bgDark transition-colors duration-250">
      <AdminSidebar />

      <main className="lg:pl-64 pt-16 p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white flex items-center gap-2">
                <SettingsIcon className="text-[#EA580C]" />
                <span>Site Settings</span>
              </h1>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 mt-1">
                Configure contact details, agency metadata, and statistics globally.
              </p>
            </div>
            <button
              onClick={fetchSettings}
              className="p-2.5 rounded-xl border border-gray-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/5 transition text-[#1E3A5F] dark:text-white"
              aria-label="Refresh settings"
            >
              <RefreshCw size={18} />
            </button>
          </div>

          {/* Form Card */}
          {loading ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 p-12 flex items-center justify-center">
              <Loader2 size={36} className="animate-spin text-primary" />
            </div>
          ) : (
            <form onSubmit={handleSave} className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-gray-100 dark:border-white/10 p-8 shadow-sm space-y-6">
              <h3 className="font-display font-bold text-lg border-b border-gray-50 dark:border-white/5 pb-3">General Settings</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Site / Organization Name</label>
                  <input
                    type="text"
                    name="site_name"
                    value={settings.site_name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Contact Phone Number</label>
                  <input
                    type="text"
                    name="contact_phone"
                    value={settings.contact_phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-500 font-body">Contact Email Address</label>
                <input
                  type="email"
                  name="contact_email"
                  value={settings.contact_email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <h3 className="font-display font-bold text-lg border-b border-gray-50 dark:border-white/5 pb-3 pt-4">Landing Page Impact Stats</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Lives Impacted Counter (e.g. 2L+)</label>
                  <input
                    type="text"
                    name="stat_lives_impacted"
                    value={settings.stat_lives_impacted}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Cities Covered (e.g. 10+)</label>
                  <input
                    type="text"
                    name="stat_cities_covered"
                    value={settings.stat_cities_covered}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Registered Volunteers Count (e.g. 5000+)</label>
                  <input
                    type="text"
                    name="stat_volunteers"
                    value={settings.stat_volunteers}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-gray-500 font-body">Years of Service (e.g. 3+)</label>
                  <input
                    type="text"
                    name="stat_years_service"
                    value={settings.stat_years_service}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Submit button */}
              <div className="pt-4 border-t border-gray-50 dark:border-white/5 flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-[#EA580C] hover:bg-[#c94f0a] disabled:opacity-60 text-white font-semibold font-body text-sm px-6 py-3 rounded-xl transition shadow-md"
                >
                  {saving ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Save size={18} />
                  )}
                  <span>Save Config</span>
                </button>
              </div>
            </form>
          )}

        </div>
      </main>
    </div>
  );
}
