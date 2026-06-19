import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { api } from '../utils/api.js';
import { ShieldCheck, Heart, AlertCircle, CheckCircle, FileText, Check, DollarSign } from 'lucide-react';

export default function Donate() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [presets] = useState([100, 500, 1000]);
  const [formData, setFormData] = useState({
    donorName: user ? user.name : '',
    donorEmail: user ? user.email : '',
    donorPhone: user ? user.phone : '',
    panNumber: '',
    amount: '500',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(null); // null, true, false
  const [txnDetails, setTxnDetails] = useState(null);

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const selectPreset = (amt) => {
    setFormData((prev) => ({ ...prev, amount: String(amt) }));
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!formData.donorName || !formData.donorEmail || !formData.donorPhone || !formData.amount) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
    const amt = parseFloat(formData.amount);
    if (isNaN(amt) || amt <= 0) {
      showToast('Please enter a valid donation amount.', 'error');
      return;
    }
    setShowRazorpayModal(true);
  };

  const processSimulatedPayment = async (status = 'success') => {
    setLoading(true);
    setTimeout(async () => {
      if (status === 'success') {
        try {
          const res = await api.post('/donations', {
            donorName: formData.donorName,
            donorEmail: formData.donorEmail,
            donorPhone: formData.donorPhone,
            panNumber: formData.panNumber || null,
            amount: parseFloat(formData.amount),
            message: formData.message || null,
          });

          // The response returns { donation } on success
          setTxnDetails(res.donation || res || {});
          setPaymentSuccess(true);
          showToast('Payment simulated successfully! Confirmation email sent.', 'success');
        } catch (err) {
          console.error(err);
          showToast(err.message || 'Error recording donation.', 'error');
          setPaymentSuccess(false);
        }
      } else {
        setPaymentSuccess(false);
        showToast('Payment simulation cancelled.', 'error');
      }
      setLoading(false);
    }, 1500);
  };

  const resetForm = () => {
    setFormData({
      donorName: user ? user.name : '',
      donorEmail: user ? user.email : '',
      donorPhone: user ? user.phone : '',
      panNumber: '',
      amount: '500',
      message: '',
    });
    setPaymentSuccess(null);
    setTxnDetails(null);
    setShowRazorpayModal(false);
  };

  return (
    <div className="bg-bgLight dark:bg-bgDark transition-colors duration-250 py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
            Make an Impact
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold font-display text-textColor dark:text-white leading-tight">
            Your Contribution Changes Lives
          </h1>
          <p className="text-textColor/80 dark:text-gray-300 font-body text-sm leading-relaxed">
            NayePankh Foundation carries out immediate, ground-level distributions. 100% of your contribution is spent on purchase of food, books, woolens, and sanitary kits.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          
          {/* Left Side: Tier Description & Trust Info */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-sky-100 dark:border-slate-850 shadow-sm space-y-6">
              <h3 className="font-display text-xl font-bold text-textColor dark:text-white flex items-center gap-2 border-b border-gray-50 dark:border-white/5 pb-3">
                <Heart size={20} className="text-rose-500" />
                <span>How Your Money Supports a Cause</span>
              </h3>
              
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="px-3 py-1.5 bg-sky-50 dark:bg-slate-800 text-[#0369A1] dark:text-sky-400 rounded-xl font-numbers font-bold text-sm">
                    ₹100
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-textColor dark:text-white text-sm">Sponsors 2 Notebook Kits</h4>
                    <p className="font-body text-xs text-textColor/70 dark:text-gray-400 mt-1 leading-relaxed">
                      Buys writing notebooks, pencils, and elementary grammar charts for weekend street child learners.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="px-3 py-1.5 bg-orange-50 dark:bg-orange-950/20 text-[#EA580C] dark:text-[#fb923c] rounded-xl font-numbers font-bold text-sm">
                    ₹500
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-textColor dark:text-white text-sm">Feeds 10 Slum Children</h4>
                    <p className="font-body text-xs text-textColor/70 dark:text-gray-400 mt-1 leading-relaxed">
                      Funds cooked, hot, nutritious dal rice or vegetable meals prepared hygienically in Kanpur street kitchens.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="px-3 py-1.5 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-450 rounded-xl font-numbers font-bold text-sm">
                    ₹1000
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-textColor dark:text-white text-sm">Sponsors 5 Study Backpacks</h4>
                    <p className="font-body text-xs text-textColor/70 dark:text-gray-400 mt-1 leading-relaxed">
                      Provides durable backpacks, geometry pencils boxes, and drawing sheets to help students study in classrooms.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 80G Tax Exemption Notice */}
            <div className="bg-[#0B1827] text-white p-8 rounded-3xl border border-white/5 space-y-4 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#EA580C]/10 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-2 text-accent">
                <ShieldCheck size={24} />
                <span className="font-display font-bold text-base">80G &amp; 12A Tax Exempted</span>
              </div>
              <p className="font-body text-xs text-gray-400 leading-relaxed">
                NayePankh Foundation is registered under Sections 80G and 12A of the Income Tax Act. Donors residing in India are entitled to 50% tax deduction on all contributions. 
              </p>
              <p className="font-body text-[11px] text-gray-400 font-semibold leading-relaxed bg-white/5 p-3 rounded-xl border border-white/10">
                🔒 Please input your PAN Card number below to claim the tax-exempt receipt (automatically generated and emailed).
              </p>
            </div>
          </div>

          {/* Right Side: Interactive Checkout Form */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-sky-100 dark:border-slate-850 shadow-sm space-y-6">
            <h3 className="font-display text-xl font-bold text-textColor dark:text-white border-b border-gray-50 dark:border-white/5 pb-3">
              Donation Details
            </h3>

            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              
              {/* Presets Grid */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 font-body">Select Preset Amount (INR)</label>
                <div className="grid grid-cols-4 gap-2.5">
                  {presets.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => selectPreset(amt)}
                      className={`py-3 rounded-xl font-numbers font-bold text-xs border text-center transition-all ${
                        formData.amount === String(amt)
                          ? 'bg-accent border-accent text-white shadow-md'
                          : 'bg-white border-sky-100 text-textColor hover:bg-sky-50 dark:bg-slate-950 dark:border-slate-800 dark:text-gray-300 dark:hover:bg-slate-900'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                  <div className="relative">
                    <input
                      type="number"
                      name="amount"
                      placeholder="Custom"
                      value={formData.amount}
                      onChange={handleInputChange}
                      className="w-full text-center py-3 rounded-xl font-numbers text-xs border border-sky-100 dark:border-slate-850 bg-white dark:bg-slate-950 focus:outline-none focus:border-accent text-textColor dark:text-white"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Donor Name */}
              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 font-body">Full Name *</label>
                <input
                  type="text"
                  name="donorName"
                  value={formData.donorName}
                  onChange={handleInputChange}
                  placeholder="e.g. Rahul Sharma"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white"
                />
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 font-body">Email Address *</label>
                  <input
                    type="email"
                    name="donorEmail"
                    value={formData.donorEmail}
                    onChange={handleInputChange}
                    placeholder="rahul@example.com"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 font-body">Phone Number *</label>
                  <input
                    type="tel"
                    name="donorPhone"
                    value={formData.donorPhone}
                    onChange={handleInputChange}
                    placeholder="10-digit number"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white"
                  />
                </div>
              </div>

              {/* PAN Number */}
              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 font-body">PAN Number (Optional, for 80G tax deductions)</label>
                <input
                  type="text"
                  name="panNumber"
                  value={formData.panNumber}
                  onChange={handleInputChange}
                  placeholder="ABCDE1234F"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white uppercase"
                />
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 font-body">Support Message (Optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Leave a message of encouragement for volunteers..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white resize-none"
                />
              </div>

              {/* Checkout Submit CTA */}
              <button
                type="submit"
                className="w-full bg-[#EA580C] hover:bg-[#c94f0a] text-white font-body font-bold py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
              >
                <span>❤️ Donate ₹{formData.amount || '0'}</span>
              </button>

            </form>
          </div>

        </div>
      </div>

      {/* RAZORPAY SIMULATED GATEWAY MODAL */}
      {showRazorpayModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl max-w-sm w-full border border-sky-100 text-gray-800">
            {/* Modal Header */}
            <div className="bg-[#0B2545] p-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">💳</span>
                <span className="font-display font-bold tracking-wider text-sm">Razorpay Gateway Simulation</span>
              </div>
              <span className="bg-blue-600/80 text-[9px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full text-white">
                Sandbox
              </span>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {paymentSuccess === null ? (
                <>
                  <div className="text-center space-y-1">
                    <span className="text-[10px] text-gray-400 font-body uppercase font-bold tracking-wider block">
                      Paying to NayePankh Foundation
                    </span>
                    <div className="font-numbers text-3xl font-extrabold text-[#0B2545]">
                      ₹{parseFloat(formData.amount).toLocaleString('en-IN')}
                    </div>
                  </div>

                  <div className="border border-slate-100 p-4 rounded-xl space-y-2.5 font-body text-xs">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                      Select Payment method
                    </p>
                    <button
                      onClick={() => processSimulatedPayment('success')}
                      className="w-full text-left p-3 rounded-lg border border-sky-100 hover:bg-sky-50 font-semibold text-gray-700 flex items-center justify-between transition-colors"
                      disabled={loading}
                    >
                      <span>📱 UPI (GPay/PhonePe/Paytm)</span>
                      <span className="text-[10px] font-bold text-accent">Auto-Approve</span>
                    </button>
                    <button
                      onClick={() => processSimulatedPayment('success')}
                      className="w-full text-left p-3 rounded-lg border border-sky-100 hover:bg-sky-50 font-semibold text-gray-700 flex items-center justify-between transition-colors"
                      disabled={loading}
                    >
                      <span>💳 Credit / Debit Card</span>
                      <span className="text-[10px] font-bold text-accent">Auto-Approve</span>
                    </button>
                  </div>

                  {loading ? (
                    <div className="flex flex-col items-center justify-center py-4 space-y-2">
                      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#0B2545]"></div>
                      <span className="font-body text-[10px] text-gray-500">Processing simulated transaction...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => processSimulatedPayment('failed')}
                        className="w-1/2 border border-red-200 text-red-650 hover:bg-red-50 font-body font-bold py-2.5 rounded-xl text-xs transition"
                      >
                        Simulate Failure
                      </button>
                      <button
                        onClick={() => setShowRazorpayModal(false)}
                        className="w-1/2 border border-gray-250 text-gray-600 hover:bg-gray-50 font-body font-bold py-2.5 rounded-xl text-xs transition"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </>
              ) : paymentSuccess === true ? (
                <div className="text-center py-4 space-y-4">
                  <div className="flex justify-center text-green-600">
                    <CheckCircle size={56} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-lg text-green-600">Donation Successful!</h3>
                    <p className="font-body text-[10px] text-gray-400">
                      Transaction ID: <span className="font-semibold font-numbers">{txnDetails?.transactionId}</span>
                    </p>
                  </div>
                  <div className="bg-sky-50/50 border border-sky-100 p-4 rounded-xl text-left font-body text-xs space-y-2">
                    <p><strong>Donor Name:</strong> {formData.donorName}</p>
                    <p><strong>Amount Paid:</strong> ₹{parseFloat(formData.amount).toLocaleString('en-IN')}</p>
                    <p><strong>Receipt Sent to:</strong> {formData.donorEmail}</p>
                  </div>

                  <div className="flex flex-col gap-2 pt-2">
                    <button
                      onClick={resetForm}
                      className="bg-[#0B2545] hover:bg-slate-900 text-white font-body font-bold py-3 rounded-xl text-xs transition shadow-md"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4 space-y-4">
                  <div className="flex justify-center text-red-650">
                    <AlertCircle size={56} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-lg text-red-650">Transaction Failed</h3>
                    <p className="font-body text-xs text-gray-500 leading-relaxed">
                      The payment gateway returned a simulation error or was aborted.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-4">
                    <button
                      onClick={() => setPaymentSuccess(null)}
                      className="w-1/2 bg-[#0B2545] text-white hover:bg-slate-900 font-body font-bold py-2.5 rounded-xl text-xs transition shadow-md"
                    >
                      Retry Payment
                    </button>
                    <button
                      onClick={resetForm}
                      className="w-1/2 border border-gray-200 text-gray-600 hover:bg-gray-50 font-body font-bold py-2.5 rounded-xl text-xs transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
