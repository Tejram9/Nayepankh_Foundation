import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Save,
  Lock,
  Loader2,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import api from '../../utils/api.js';

const CITIES = [
  'Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata',
  'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow', 'Chandigarh', 'Bhopal',
  'Indore', 'Nagpur', 'Surat', 'Patna', 'Ranchi', 'Guwahati', 'Other',
];

const SKILLS = [
  'Teaching', 'Event Management', 'Social Media', 'Graphic Design',
  'Content Writing', 'Web Development', 'Photography', 'Fundraising',
  'Counselling', 'Healthcare', 'Legal Aid', 'Data Entry', 'Translation',
  'Music / Art', 'Sports Coaching',
];

const Toast = ({ type, message, onClose }) => (
  <div
    className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-lg text-sm font-body font-medium animate-slide-in ${
      type === 'success'
        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
        : 'bg-red-50 text-red-800 border border-red-200'
    }`}
  >
    {type === 'success' ? (
      <CheckCircle size={18} className="text-emerald-500 flex-shrink-0" />
    ) : (
      <AlertCircle size={18} className="text-red-500 flex-shrink-0" />
    )}
    <span>{message}</span>
    <button onClick={onClose} className="ml-2 opacity-50 hover:opacity-100 text-lg leading-none">
      ×
    </button>
  </div>
);

const InputField = ({ label, id, error, ...props }) => (
  <div>
    <label htmlFor={id} className="block text-[#1E3A5F] text-sm font-semibold font-body mb-1.5">
      {label}
    </label>
    <input
      id={id}
      className={`w-full px-4 py-2.5 rounded-xl border font-body text-sm text-[#1E3A5F] bg-white focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30 focus:border-[#0369A1] transition-all ${
        error ? 'border-red-400' : 'border-slate-200'
      }`}
      {...props}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

export default function Profile() {
  const { user, setUser } = useAuth();
  const fileRef = useRef();
  const [toast, setToast] = useState(null);

  // Profile form
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    bio: '',
    skills: [],
  });
  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // Password form
  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirm: '' });
  const [pwErrors, setPwErrors] = useState({});
  const [savingPw, setSavingPw] = useState(false);
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        phone: user.phone || '',
        city: user.city || '',
        bio: user.bio || '',
        skills: user.skills || [],
      });
      setPhotoPreview(user.profilePhoto || null);
    }
  }, [user]);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('error', 'Photo must be less than 5 MB');
      return;
    }
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSkillToggle = (skill) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Upload photo first if a new one was selected
      if (photoFile) {
        setUploadingPhoto(true);
        const fd = new FormData();
        fd.append('photo', photoFile);
        const uploadRes = await api.post(`/users/${user.id}/upload-photo`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        const updatedUser = uploadRes.data?.user || uploadRes.data;
        if (updatedUser?.profilePhoto && setUser) {
          setUser((prev) => ({ ...prev, profilePhoto: updatedUser.profilePhoto }));
        }
        setUploadingPhoto(false);
        setPhotoFile(null);
      }

      const res = await api.put(`/users/${user.id}`, form);
      const updatedUser = res.data?.user || res.data;
      if (setUser && updatedUser) {
        setUser((prev) => ({ ...prev, ...updatedUser }));
      }
      showToast('success', 'Profile updated successfully!');
    } catch (err) {
      showToast('error', err?.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
      setUploadingPhoto(false);
    }
  };

  const validatePassword = () => {
    const errs = {};
    if (!pwForm.oldPassword) errs.oldPassword = 'Required';
    if (!pwForm.newPassword || pwForm.newPassword.length < 6)
      errs.newPassword = 'Must be at least 6 characters';
    if (pwForm.newPassword !== pwForm.confirm) errs.confirm = 'Passwords do not match';
    return errs;
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    const errs = validatePassword();
    if (Object.keys(errs).length) {
      setPwErrors(errs);
      return;
    }
    setSavingPw(true);
    try {
      await api.put(`/users/${user.id}`, {
        oldPassword: pwForm.oldPassword,
        newPassword: pwForm.newPassword,
      });
      setPwForm({ oldPassword: '', newPassword: '', confirm: '' });
      setPwErrors({});
      showToast('success', 'Password changed successfully!');
    } catch (err) {
      showToast('error', err?.response?.data?.message || 'Failed to change password');
    } finally {
      setSavingPw(false);
    }
  };

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'VP';

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#F0F9FF]">
      <DashboardSidebar />

      {toast && (
        <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />
      )}

      <main className="flex-grow p-4 md:p-8 pt-16 md:pt-8 overflow-x-hidden">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Page Header */}
          <div>
            <h1 className="text-[#1E3A5F] font-display font-bold text-2xl">Edit Profile</h1>
            <p className="text-slate-500 font-body text-sm mt-0.5">
              Manage your personal information and account settings
            </p>
          </div>

          {/* Photo Upload */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-[#1E3A5F] font-display font-bold text-base mb-5">
              Profile Photo
            </h2>
            <div className="flex items-center gap-6">
              <div className="relative flex-shrink-0">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover ring-4 ring-[#0369A1]/20"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#EA580C] to-[#0369A1] flex items-center justify-center ring-4 ring-[#0369A1]/20">
                    <span className="text-white text-2xl font-bold font-numbers">{initials}</span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#EA580C] text-white flex items-center justify-center shadow-md hover:bg-[#c2410c] transition-colors"
                >
                  <Camera size={14} />
                </button>
              </div>
              <div>
                <p className="text-[#1E3A5F] font-body text-sm font-medium">
                  Upload a new photo
                </p>
                <p className="text-slate-400 text-xs font-body mt-0.5">
                  JPG, PNG or GIF · Max 5 MB
                </p>
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="mt-3 px-4 py-1.5 rounded-lg border border-[#0369A1] text-[#0369A1] text-xs font-semibold font-body hover:bg-[#0369A1]/5 transition-colors"
                >
                  Choose File
                </button>
                {photoFile && (
                  <p className="text-emerald-600 text-xs mt-1">
                    ✓ {photoFile.name} selected
                  </p>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
              />
            </div>
          </div>

          {/* Profile Form */}
          <form onSubmit={handleSave} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-5">
            <h2 className="text-[#1E3A5F] font-display font-bold text-base">
              Personal Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <InputField
                label="Full Name"
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Your full name"
                required
              />
              <InputField
                label="Phone Number"
                id="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>

            <div>
              <label
                htmlFor="city"
                className="block text-[#1E3A5F] text-sm font-semibold font-body mb-1.5"
              >
                City
              </label>
              <select
                id="city"
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-body text-sm text-[#1E3A5F] bg-white focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30 focus:border-[#0369A1] transition-all"
              >
                <option value="">Select your city</option>
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Skills */}
            <div>
              <p className="text-[#1E3A5F] text-sm font-semibold font-body mb-2">Skills</p>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleSkillToggle(skill)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium font-body border transition-all duration-150 ${
                      form.skills.includes(skill)
                        ? 'bg-[#0369A1] text-white border-[#0369A1]'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-[#0369A1]/50'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div>
              <label
                htmlFor="bio"
                className="block text-[#1E3A5F] text-sm font-semibold font-body mb-1.5"
              >
                Bio
              </label>
              <textarea
                id="bio"
                rows={4}
                value={form.bio}
                onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
                placeholder="Tell us a little about yourself..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-body text-sm text-[#1E3A5F] bg-white focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30 focus:border-[#0369A1] transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0369A1] text-white text-sm font-semibold font-body hover:bg-[#0284c7] disabled:opacity-60 transition-colors shadow-sm"
            >
              {saving ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  {uploadingPhoto ? 'Uploading photo...' : 'Saving...'}
                </>
              ) : (
                <>
                  <Save size={16} />
                  Save Changes
                </>
              )}
            </button>
          </form>

          {/* Change Password */}
          <form
            onSubmit={handleChangePassword}
            className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-5"
          >
            <div className="flex items-center gap-2">
              <Lock size={18} className="text-[#EA580C]" />
              <h2 className="text-[#1E3A5F] font-display font-bold text-base">
                Change Password
              </h2>
            </div>

            {/* Old Password */}
            <div className="relative">
              <label
                htmlFor="oldPassword"
                className="block text-[#1E3A5F] text-sm font-semibold font-body mb-1.5"
              >
                Current Password
              </label>
              <div className="relative">
                <input
                  id="oldPassword"
                  type={showOld ? 'text' : 'password'}
                  value={pwForm.oldPassword}
                  onChange={(e) => setPwForm((p) => ({ ...p, oldPassword: e.target.value }))}
                  placeholder="Enter current password"
                  className={`w-full px-4 py-2.5 pr-10 rounded-xl border font-body text-sm text-[#1E3A5F] bg-white focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30 focus:border-[#0369A1] transition-all ${
                    pwErrors.oldPassword ? 'border-red-400' : 'border-slate-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowOld((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showOld ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {pwErrors.oldPassword && (
                <p className="text-red-500 text-xs mt-1">{pwErrors.oldPassword}</p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label
                htmlFor="newPassword"
                className="block text-[#1E3A5F] text-sm font-semibold font-body mb-1.5"
              >
                New Password
              </label>
              <div className="relative">
                <input
                  id="newPassword"
                  type={showNew ? 'text' : 'password'}
                  value={pwForm.newPassword}
                  onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
                  placeholder="At least 6 characters"
                  className={`w-full px-4 py-2.5 pr-10 rounded-xl border font-body text-sm text-[#1E3A5F] bg-white focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30 focus:border-[#0369A1] transition-all ${
                    pwErrors.newPassword ? 'border-red-400' : 'border-slate-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowNew((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {pwErrors.newPassword && (
                <p className="text-red-500 text-xs mt-1">{pwErrors.newPassword}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirm"
                className="block text-[#1E3A5F] text-sm font-semibold font-body mb-1.5"
              >
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  id="confirm"
                  type={showConfirm ? 'text' : 'password'}
                  value={pwForm.confirm}
                  onChange={(e) => setPwForm((p) => ({ ...p, confirm: e.target.value }))}
                  placeholder="Repeat new password"
                  className={`w-full px-4 py-2.5 pr-10 rounded-xl border font-body text-sm text-[#1E3A5F] bg-white focus:outline-none focus:ring-2 focus:ring-[#0369A1]/30 focus:border-[#0369A1] transition-all ${
                    pwErrors.confirm ? 'border-red-400' : 'border-slate-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {pwErrors.confirm && (
                <p className="text-red-500 text-xs mt-1">{pwErrors.confirm}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={savingPw}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#EA580C] text-white text-sm font-semibold font-body hover:bg-[#c2410c] disabled:opacity-60 transition-colors shadow-sm"
            >
              {savingPw ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Lock size={16} />
                  Change Password
                </>
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
