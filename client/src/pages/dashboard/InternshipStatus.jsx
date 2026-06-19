import React, { useEffect, useState } from 'react';
import { Briefcase, CheckCircle2, AlertTriangle, FileText, Globe, Loader2, ArrowRight } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../utils/api.js';

const ROLES = [
  'Full Stack Development',
  'Front End Development',
  'Web Development',
  'Artificial Intelligence',
  'Data Analytics',
  'Java Development',
  'Python Development',
  'Machine Learning',
  'Backend Development',
  'UI/UX Design',
  'Vibe Coder',
  'Mobile App Development',
];

const statusConfig = {
  pending: {
    title: 'Application Received',
    desc: 'Our onboarding team has received your application and is currently verifying your profile.',
    color: 'text-yellow-600 border-yellow-200 bg-yellow-50 dark:bg-yellow-950/20 dark:text-yellow-450 dark:border-yellow-900/30',
  },
  reviewing: {
    title: 'Under Review',
    desc: 'Your project submission and skills are being evaluated by our technical coordinators.',
    color: 'text-blue-600 border-blue-200 bg-blue-50 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30',
  },
  selected: {
    title: 'Congratulations! Selected 🎉',
    desc: 'You have been selected for the internship! Our team will send the onboarding details to your email.',
    color: 'text-green-600 border-green-200 bg-green-50 dark:bg-green-950/20 dark:text-green-400 dark:border-green-900/30',
  },
  rejected: {
    title: 'Application Closed',
    desc: 'Thank you for your interest. Unfortunately, we are unable to move forward with your application at this time.',
    color: 'text-red-600 border-red-200 bg-red-50 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30',
  },
};

export default function InternshipStatus() {
  const { showToast } = useToast();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    roleApplied: '',
    submissionType: 'project',
    submissionLink: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  async function fetchStatus() {
    setLoading(true);
    try {
      const res = await api.get('/internships/my');
      setApplication(res.application || null);
    } catch (err) {
      console.error('Error fetching internship status:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.roleApplied || !formData.submissionLink) {
      showToast('Please select a role and provide your submission link.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/internships/apply', formData);
      showToast(res.message || 'Application submitted successfully!', 'success');
      fetchStatus();
    } catch (err) {
      showToast(err.message || 'Failed to submit application.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#F0F9FF] dark:bg-bgDark transition-colors duration-250">
      <DashboardSidebar />

      <main className="flex-grow p-4 md:p-8 pt-16 md:pt-8 overflow-x-hidden">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white flex items-center gap-2">
              <Briefcase className="text-[#EA580C]" />
              <span>Internship Application Portal</span>
            </h1>
            <p className="font-body text-sm text-gray-500 dark:text-gray-400 mt-1">
              Apply for technical roles or check the status of your active application.
            </p>
          </div>

          {loading ? (
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-white/60 dark:border-white/10 shadow-sm p-12 flex items-center justify-center">
              <Loader2 size={36} className="animate-spin text-primary" />
            </div>
          ) : application ? (
            /* Active Application Status View */
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-white/60 dark:border-white/10 shadow-sm p-8 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-3xl">📝</span>
                <div>
                  <h3 className="font-display font-bold text-lg text-textColor dark:text-white capitalize">
                    {application.roleApplied} Internship
                  </h3>
                  <p className="text-xs text-gray-400 font-numbers mt-0.5">
                    Submitted: {new Date(application.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              {/* Status Band */}
              {(() => {
                const conf = statusConfig[application.status] || statusConfig.pending;
                return (
                  <div className={`p-5 rounded-2xl border ${conf.color} space-y-2`}>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-extrabold text-base tracking-wide">
                        {conf.title}
                      </span>
                    </div>
                    <p className="font-body text-xs leading-relaxed opacity-90">{conf.desc}</p>
                  </div>
                );
              })()}

              {/* Application Details Summary */}
              <div className="border-t border-slate-100 dark:border-white/10 pt-6 space-y-4 font-body text-sm text-textColor dark:text-gray-250">
                <h4 className="font-display font-bold text-base text-[#1E3A5F] dark:text-white">Submission Overview</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs text-gray-400 font-bold uppercase tracking-wider">Submission Type</span>
                    <span className="capitalize mt-1 block font-semibold">{application.submissionType}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400 font-bold uppercase tracking-wider">Project / Report URL</span>
                    <a
                      href={application.submissionLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0369A1] dark:text-sky-450 hover:underline mt-1 inline-flex items-center gap-1.5 font-semibold"
                    >
                      <Globe size={14} />
                      <span className="truncate max-w-xs">{application.submissionLink}</span>
                    </a>
                  </div>
                </div>
                {application.message && (
                  <div>
                    <span className="block text-xs text-gray-400 font-bold uppercase tracking-wider">Cover Note</span>
                    <p className="mt-1 bg-slate-50 dark:bg-white/5 border border-slate-150 dark:border-white/10 p-4 rounded-xl text-xs leading-relaxed italic text-gray-600 dark:text-gray-300">
                      "{application.message}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Application Form */
            <div className="bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-white/60 dark:border-white/10 shadow-sm p-8">
              <h3 className="font-display font-bold text-xl mb-1 text-textColor dark:text-white">Submit New Application</h3>
              <p className="font-body text-xs text-gray-400 mb-6">
                Please build your report or project repository first, then submit the details below.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Role dropdown */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-textColor/80 dark:text-gray-300 font-body">
                    Select Internship Role *
                  </label>
                  <select
                    name="roleApplied"
                    value={formData.roleApplied}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-350 dark:border-white/20 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white font-body text-sm focus:outline-none focus:ring-2 focus:ring-[#0369A1] cursor-pointer"
                    required
                  >
                    <option value="" disabled>Choose a technical domain...</option>
                    {ROLES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                {/* Submission Type & Link */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-textColor/80 dark:text-gray-300 font-body">
                      Submission Type *
                    </label>
                    <select
                      name="submissionType"
                      value={formData.submissionType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-350 dark:border-white/20 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white font-body text-sm focus:outline-none focus:ring-2 focus:ring-[#0369A1] cursor-pointer"
                      required
                    >
                      <option value="project">Vite/React GitHub Project</option>
                      <option value="report">PDF / Document Report</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="block text-xs font-semibold text-textColor/80 dark:text-gray-300 font-body">
                      Project Link (GitHub/Drive Link) *
                    </label>
                    <input
                      type="url"
                      name="submissionLink"
                      value={formData.submissionLink}
                      onChange={handleChange}
                      placeholder="https://github.com/username/project-repo"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-350 dark:border-white/20 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 font-body text-sm focus:outline-none focus:ring-2 focus:ring-[#0369A1]"
                    />
                  </div>
                </div>

                {/* Cover Note */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-textColor/80 dark:text-gray-300 font-body">
                    Message / Skills Overview (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Briefly explain your relevant experience or stack (e.g. Node, React, Figma)..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-350 dark:border-white/20 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 font-body text-sm focus:outline-none focus:ring-2 focus:ring-[#0369A1] resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#EA580C] hover:bg-[#c94f0a] disabled:opacity-60 text-white font-semibold font-body py-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Submitting Form…
                    </>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
