import React, { useState } from 'react';
import { useToast } from '../context/ToastContext.jsx';
import { api } from '../utils/api.js';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

export default function Contact() {
  const { showToast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showToast('Please fill in all fields.', 'error');
      return;
    }

    setLoading(true);
    try {
      await api.post('/contact', formData);
      showToast('Your message has been sent successfully. We will get back to you soon!', 'success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Failed to send message.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-bgLight dark:bg-bgDark transition-colors duration-250 py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
            Reach Out
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold font-display text-textColor dark:text-white leading-tight flex items-center justify-center gap-2">
            <MessageSquare className="text-[#EA580C]" />
            <span>Contact Our Team</span>
          </h1>
          <p className="text-textColor/80 dark:text-gray-300 font-body text-sm leading-relaxed">
            Have questions about volunteering, donation auditing, or certificate verification? Get in touch with our Kanpur office.
          </p>
        </div>

        {/* Info & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          
          {/* Details Column */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-sky-105 dark:border-slate-850 shadow-sm space-y-6">
              <h3 className="font-display text-xl font-bold text-textColor dark:text-white border-b border-gray-50 dark:border-white/5 pb-3">
                Contact Information
              </h3>
              
              <div className="space-y-5 font-body text-xs text-textColor/85 dark:text-gray-200">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-sky-50 dark:bg-slate-850 text-accent rounded-xl">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-textColor dark:text-white">Email Address</h4>
                    <a href="mailto:info@nayepankh.org" className="text-gray-450 dark:text-gray-400 hover:text-accent mt-0.5 block">
                      info@nayepankh.org
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-sky-50 dark:bg-slate-850 text-accent rounded-xl">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-textColor dark:text-white">Call Helpline</h4>
                    <a href="tel:+918000080000" className="text-gray-450 dark:text-gray-400 hover:text-accent mt-0.5 block">
                      +91 80000 80000
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-sky-50 dark:bg-slate-850 text-accent rounded-xl">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-textColor dark:text-white">Registered Address</h4>
                    <p className="text-gray-455 dark:text-gray-400 mt-0.5">
                      12, Kalyanpur Main Road, Kanpur, Uttar Pradesh - 208017
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Map Link */}
            <div className="rounded-3xl overflow-hidden shadow-sm border border-sky-100 dark:border-slate-850 h-64">
              <iframe
                title="NayePankh Kanpur Address Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.614397686561!2d80.24584281502758!3d26.500336283305412!2m3!1f0!2f0!3f0!2m3!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c379a2dc04a69%3A0xc3e659b66230f295!2sKalyanpur%2C%20Kanpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-none"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Form Column */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-sky-100 dark:border-slate-850 shadow-sm space-y-5">
            <h3 className="font-display text-xl font-bold text-textColor dark:text-white border-b border-gray-50 dark:border-white/5 pb-3">
              Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-body">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Sharma"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-body">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-body">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Certificate verification query"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-body">Message / Question *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Write details about your inquiry..."
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0369A1] hover:bg-[#025a8b] disabled:opacity-60 text-white font-semibold font-body py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send size={15} />
                )}
                <span>Send Message</span>
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
