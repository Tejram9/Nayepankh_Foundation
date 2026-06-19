import React from 'react';
import { Download, FileText, CheckCircle2 } from 'lucide-react';

export default function NgoCertificates() {
  const registrations = [
    {
      title: 'UP Government Trust Registration',
      authority: 'Department of Registrations, Uttar Pradesh',
      code: 'Reg No: IV/1283/2021',
      desc: 'Officially registered as a non-profit trust under the Registration Act of the Government of Uttar Pradesh.',
      pdfName: 'Trust_Deed_Registration.pdf',
    },
    {
      title: 'Section 12A Registration',
      authority: 'Income Tax Department, Government of India',
      code: 'Reg No: AAAAT9283RE20211',
      desc: 'Granted regulatory clearance under section 12A, declaring the organization’s income tax-exempt.',
      pdfName: 'IncomeTax_12A_Certificate.pdf',
    },
    {
      title: 'Section 80G Tax Exemption',
      authority: 'Income Tax Department, Government of India',
      code: 'Reg No: AAAAT9283RF20212',
      desc: 'Enables Indian donors to claim a 50% tax deduction on their donations to NayePankh Foundation under section 80G.',
      pdfName: 'IncomeTax_80G_Certificate.pdf',
    },
    {
      title: 'NGO Darpan Registration',
      authority: 'NITI Aayog, Government of India',
      code: 'Unique ID: UP/2021/0283974',
      desc: 'Registered with the planning commission portal (NGO Darpan) for government accountability and liaison.',
      pdfName: 'NITI_Aayog_Darpan_Registration.pdf',
    },
  ];

  return (
    <div className="bg-bgLight dark:bg-bgDark transition-colors duration-200 py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-accent font-body font-bold tracking-wider uppercase text-sm">
            Legality & Trust
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold font-display">Our Certifications</h1>
          <p className="text-textColor/80 dark:text-gray-300 font-body text-sm">
            NayePankh Foundation is fully compliant with all government norms. View our regulatory registrations below.
          </p>
        </div>

        {/* 80G & 12A banner */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-sky-100 dark:border-slate-800 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-display font-bold text-xl text-textColor dark:text-white">Tax-Exempt Donations (80G)</h3>
            <p className="font-body text-sm text-textColor/75 dark:text-gray-300">
              Every donation made to NayePankh Foundation is eligible for a 50% tax deduction under Section 80G of the Indian Income Tax Act. A receipt is issued instantly.
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-accent/30 text-accent font-numbers font-bold text-lg px-6 py-3 rounded-full flex-shrink-0 flex items-center space-x-2">
            <CheckCircle2 className="text-accent" />
            <span>80G & 12A Certified</span>
          </div>
        </div>

        {/* Certs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {registrations.map((cert) => (
            <div
              key={cert.title}
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg border border-sky-150 dark:border-slate-800 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="p-3 bg-sky-50 dark:bg-slate-800 rounded-lg w-fit text-primary">
                  <FileText size={28} />
                </div>
                <h3 className="font-display text-xl font-bold">{cert.title}</h3>
                <div className="space-y-1 font-body text-xs text-gray-500">
                  <p><strong>Authority:</strong> {cert.authority}</p>
                  <p className="font-numbers text-accent font-semibold">{cert.code}</p>
                </div>
                <p className="font-body text-sm text-textColor/80 dark:text-gray-300 leading-relaxed pt-2">
                  {cert.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-sky-50 dark:border-slate-800 flex items-center justify-between">
                <span className="font-body text-xs text-gray-400">PDF Document</span>
                <button
                  onClick={() => alert(`Downloading certificate: ${cert.pdfName}`)}
                  className="font-body text-sm font-bold text-primary hover:text-accent dark:text-sky-400 dark:hover:text-accent transition-colors flex items-center space-x-1"
                >
                  <Download size={16} />
                  <span>Download</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
