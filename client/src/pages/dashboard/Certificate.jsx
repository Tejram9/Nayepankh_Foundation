import React, { useEffect, useState } from 'react';
import { Award, Printer, Download, HelpCircle, Loader2 } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import api from '../../utils/api.js';

export default function Certificate() {
  const { user } = useAuth();
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);

  async function fetchCertificates() {
    setLoading(true);
    try {
      const res = await api.get('/certificates/my');
      const certs = res.certificates || res || [];
      setCertificates(certs);
      if (certs.length > 0) {
        setSelectedCert(certs[0]);
      }
    } catch (err) {
      console.error('Error fetching certificates:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCertificates();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#F0F9FF] dark:bg-bgDark transition-colors duration-250">
      {/* Hide sidebar when printing */}
      <div className="print:hidden md:flex flex-shrink-0">
        <DashboardSidebar />
      </div>

      <main className="flex-grow p-4 md:p-8 pt-16 md:pt-8 print:p-0 print:m-0 overflow-x-hidden">
        <div className="max-w-5xl mx-auto space-y-6 print:space-y-0">
          
          {/* Header (hidden in print) */}
          <div className="print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#1E3A5F] dark:text-white flex items-center gap-2">
                <Award className="text-[#EA580C]" />
                <span>My Certificates</span>
              </h1>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 mt-1">
                Download and print certificates representing your dedicated social service.
              </p>
            </div>
            {selectedCert && (
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 bg-[#EA580C] hover:bg-[#c94f0a] text-white font-semibold font-body text-sm px-5 py-2.5 rounded-xl transition shadow-md"
              >
                <Printer size={18} />
                <span>Print / Save PDF</span>
              </button>
            )}
          </div>

          {/* Core Body */}
          {loading ? (
            <div className="print:hidden bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-white/60 dark:border-white/10 shadow-sm p-12 flex items-center justify-center">
              <Loader2 size={36} className="animate-spin text-primary" />
            </div>
          ) : certificates.length === 0 ? (
            <div className="print:hidden bg-white dark:bg-[#0B1827]/80 rounded-2xl border border-white/60 dark:border-white/10 shadow-sm p-12 text-center space-y-4">
              <div className="text-5xl">🎓</div>
              <h3 className="font-display font-bold text-lg text-textColor dark:text-white">
                No Certificates Issued Yet
              </h3>
              <p className="font-body text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                Certificates are issued by the administrator once you complete key social drives or internship milestones. Make sure to log at least 10 volunteer hours!
              </p>
              <div className="pt-2">
                <a
                  href="/dashboard/activities"
                  className="inline-flex items-center gap-2 border border-slate-350 dark:border-white/10 hover:bg-slate-55 dark:hover:bg-white/5 font-semibold font-body text-sm px-6 py-2.5 rounded-xl transition"
                >
                  Check Event Activities
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 print:grid-cols-1 print:gap-0">
              
              {/* Left Selector (hidden in print) */}
              <div className="print:hidden lg:col-span-1 space-y-3">
                <p className="text-xs font-body font-bold text-textColor/50 dark:text-gray-400 uppercase tracking-wider px-1">
                  Issued ({certificates.length})
                </p>
                {certificates.map((cert) => (
                  <button
                    key={cert.id}
                    onClick={() => setSelectedCert(cert)}
                    className={`w-full text-left p-4 rounded-2xl border font-body transition-all ${
                      selectedCert?.id === cert.id
                        ? 'bg-white border-[#EA580C] shadow-md dark:bg-slate-900'
                        : 'bg-white/70 border-white/60 dark:bg-slate-900/40 dark:border-white/5 hover:border-slate-300 hover:bg-white dark:hover:bg-slate-900'
                    }`}
                  >
                    <p className="font-semibold text-[#1E3A5F] dark:text-white text-sm capitalize">
                      {cert.type === 'internship' ? 'Internship Completion' : 'Volunteer Service'}
                    </p>
                    <p className="text-xs text-gray-450 dark:text-gray-400 mt-1 font-numbers">
                      {cert.startDate} - {cert.endDate}
                    </p>
                    <span className="inline-block mt-2 font-numbers text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 dark:text-slate-300 px-2 py-0.5 rounded-full">
                      ID: {cert.id}
                    </span>
                  </button>
                ))}
              </div>

              {/* Certificate Template Preview */}
              <div className="lg:col-span-3 print:col-span-1">
                {selectedCert && (
                  <div
                    id="certificate-print-area"
                    className="relative bg-white dark:bg-white dark:text-black border-[12px] border-double border-amber-800 rounded-lg p-8 md:p-12 shadow-xl mx-auto overflow-hidden flex flex-col justify-between items-center text-center w-full min-h-[580px] max-w-[800px]"
                    style={{ aspectRatio: '1.414/1' }}
                  >
                    {/* Background seals or borders */}
                    <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-amber-600/40 pointer-events-none" />
                    <div className="absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-amber-600/40 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 border-b-4 border-l-4 border-amber-600/40 pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-amber-600/40 pointer-events-none" />
                    
                    {/* Seal background watermark */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none text-9xl">
                      🕊️
                    </div>

                    {/* Top Organization Brand */}
                    <div className="space-y-2 relative z-10">
                      <div className="text-4xl">🕊️</div>
                      <h2 className="font-display font-bold text-3xl tracking-tight text-amber-900">
                        NayePankh Foundation
                      </h2>
                      <p className="font-body text-[10px] tracking-widest text-gray-500 uppercase font-semibold">
                        UP Govt. Registered NGO · Section 80G & 12A Certified
                      </p>
                    </div>

                    {/* Certificate Title */}
                    <div className="my-2 relative z-10">
                      <h3 className="font-display text-4xl italic text-amber-850 font-normal">
                        Certificate of Recognition
                      </h3>
                      <div className="w-40 h-[1.5px] bg-amber-600/50 mx-auto mt-2" />
                    </div>

                    {/* Certificate Recipient Text */}
                    <div className="space-y-3 relative z-10 max-w-2xl px-4">
                      <p className="font-body text-xs text-gray-500 tracking-wide">
                        This is proudly awarded to
                      </p>
                      <h4 className="font-display font-bold text-2xl text-[#1E3A5F] capitalize">
                        {user?.name || 'Social Volunteer'}
                      </h4>
                      <p className="font-body text-xs text-gray-500 max-w-xl mx-auto leading-relaxed">
                        in recognition of their outstanding contribution as a{' '}
                        <strong className="text-amber-900 uppercase tracking-wide text-[11px] font-body bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">
                          {selectedCert.type === 'internship' ? 'Internship Developer' : 'Social Volunteer'}
                        </strong>{' '}
                        at NayePankh Foundation. During their service period from{' '}
                        <span className="font-semibold text-gray-800">{selectedCert.startDate}</span> to{' '}
                        <span className="font-semibold text-gray-800">{selectedCert.endDate}</span>, their dedication to teaching,
                        nutrition distribution, and local welfare drives has been exemplary.
                      </p>
                    </div>

                    {/* Signatures & Seal Band */}
                    <div className="w-full flex items-end justify-between px-6 pt-6 border-t border-slate-100 mt-2 relative z-10">
                      {/* Left: Verification Link */}
                      <div className="text-left font-body text-[9px] text-gray-400 space-y-1">
                        <p><strong>Verification ID:</strong> {selectedCert.id}</p>
                        <p>Verify this credential online at:</p>
                        <p className="text-amber-800 underline">https://nayepankh.org/verify-certificate/{selectedCert.id}</p>
                      </div>

                      {/* Middle: Ribbon seal */}
                      <div className="hidden sm:flex flex-col items-center select-none">
                        <div className="w-12 h-12 rounded-full border-4 border-amber-500 flex items-center justify-center bg-amber-100 shadow-md">
                          <span className="text-lg">🎖️</span>
                        </div>
                        <span className="text-[8px] font-semibold text-amber-800 mt-1 uppercase tracking-widest font-body">Official Seal</span>
                      </div>

                      {/* Right: Signature */}
                      <div className="text-right flex flex-col items-end">
                        {/* Simulated Sign */}
                        <div className="font-serif italic text-amber-850 font-bold text-sm tracking-wide mb-1">
                          Prashant Shukla
                        </div>
                        <div className="w-32 h-[1px] bg-slate-300 mb-1" />
                        <p className="font-body text-[9px] font-bold text-gray-800">Prashant Shukla</p>
                        <p className="font-body text-[8px] text-gray-400">Founder &amp; President, NayePankh</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>
          )}

        </div>
      </main>
    </div>
  );
}
