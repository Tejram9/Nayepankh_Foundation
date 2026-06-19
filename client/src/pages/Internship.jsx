import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Code, Layout, Globe, Cpu, BarChart2, Award, Heart, MessageSquare, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function Internship() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const roles = [
    { name: 'Full Stack Development', emoji: '💻', icon: <Code className="text-sky-500" /> },
    { name: 'Front End Development', emoji: '🌐', icon: <Globe className="text-sky-500" /> },
    { name: 'Web Development', emoji: '🖥️', icon: <Layout className="text-sky-500" /> },
    { name: 'Artificial Intelligence', emoji: '🤖', icon: <Cpu className="text-sky-500" /> },
    { name: 'Data Analytics', emoji: '📊', icon: <BarChart2 className="text-sky-500" /> },
    { name: 'Java Development', emoji: '☕', icon: <Code className="text-sky-500" /> },
    { name: 'Python Development', emoji: '🐍', icon: <Code className="text-sky-500" /> },
    { name: 'Machine Learning', emoji: '🧠', icon: <Cpu className="text-sky-500" /> },
    { name: 'Backend Development', emoji: '🗄️', icon: <Code className="text-sky-500" /> },
    { name: 'UI/UX Design', emoji: '🎨', icon: <Layout className="text-sky-500" /> },
    { name: 'Vibe Coder', emoji: '⚡', icon: <Code className="text-sky-500" /> },
    { name: 'Mobile App Development', emoji: '📱', icon: <Code className="text-sky-500" /> },
  ];

  const benefits = [
    {
      title: 'Official Internship Certificate',
      desc: 'UP Govt registered certificate proving your contribution, role, and period.',
      icon: <Award className="text-accent w-6 h-6" />,
    },
    {
      title: 'Experience Letter',
      desc: 'Detailing your project deliverables, codebase contributions, or drive management details.',
      icon: <FileTextIcon className="text-accent w-6 h-6" />,
    },
    {
      title: 'Letter of Recommendation (LOR)',
      desc: 'Offered to top performers, signed by the Founder & President, verifying your exemplary skills.',
      icon: <MessageSquare className="text-accent w-6 h-6" />,
    },
    {
      title: 'Social Impact & Team Play',
      desc: 'Build products that directly support 2 lakh+ underprivileged people across India.',
      icon: <Heart className="text-accent w-6 h-6" />,
    },
  ];

  // FAQ Accordion State
  const [faqs, setFaqs] = useState([
    {
      q: 'Who is eligible to apply for this internship?',
      a: 'Any college student or self-taught developer passionate about building products and contributing to social drives can apply. We welcome applicants from all branches and experience levels.',
      open: false,
    },
    {
      q: 'Is it a remote or in-office internship?',
      a: 'Our technical internships (development, design, analytics) are fully remote. Operational or management internships may involve optional localized field drives.',
      open: false,
    },
    {
      q: 'What is the duration of the internship?',
      a: 'The standard internship duration is 1 to 3 months, requiring about 10-15 hours of contribution per week.',
      open: false,
    },
    {
      q: 'Are these internships paid?',
      a: 'NayePankh technical internships are volunteer-based (unpaid). However, we provide invaluable experience letters, project guidance, certified recommendations, and direct community exposure.',
      open: false,
    },
  ]);

  const toggleFaq = (index) => {
    setFaqs((prev) =>
      prev.map((faq, idx) => {
        if (idx === index) {
          return { ...faq, open: !faq.open };
        }
        return faq;
      })
    );
  };

  const handleApplyClick = () => {
    if (!user) {
      navigate('/login?redirect=/dashboard/internship');
    } else {
      navigate('/dashboard/internship');
    }
  };

  return (
    <div className="bg-bgLight dark:bg-bgDark transition-colors duration-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Hero */}
        <div className="text-center space-y-6 max-w-3xl mx-auto flex flex-col items-center">
          <span className="text-accent font-body font-bold tracking-wider uppercase text-sm">
            Internship Portal
          </span>
          <h1 className="text-4xl sm:text-5.5xl font-bold font-display leading-tight">
            Build Your Career While Changing Lives
          </h1>
          <p className="text-textColor/80 dark:text-gray-300 font-body text-base max-w-2xl">
            Join NayePankh's student technical team. Develop portals, manage data, write code, and make an active contribution to society.
          </p>
          <button
            onClick={handleApplyClick}
            className="bg-gradient-to-r from-accent to-orange-500 text-white font-body font-bold px-8 py-3.5 rounded-full shadow-lg shadow-orange-500/20 hover-lift transition-all pt-3"
          >
            Apply Now
          </button>
        </div>

        {/* Roles Grid */}
        <div className="text-center space-y-4">
          <span className="text-accent font-body font-bold tracking-wider uppercase text-sm">
            Opportunities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold">Available Internship Roles</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-10 text-left">
            {roles.map((role) => (
              <div
                key={role.name}
                className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-sky-50 dark:border-slate-800 hover-lift transition-all flex items-center space-x-4"
              >
                <div className="text-3xl">{role.emoji}</div>
                <div>
                  <h4 className="font-display font-bold text-sm text-textColor dark:text-white leading-tight">
                    {role.name}
                  </h4>
                  <span className="text-[10px] font-body text-gray-400 font-semibold tracking-wide uppercase">
                    Remote
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-10 border border-sky-100 dark:border-slate-850 space-y-12">
          <div className="text-center space-y-2">
            <span className="text-accent font-body font-bold uppercase tracking-wider text-xs">
              Advantages
            </span>
            <h3 className="font-display font-bold text-3xl">What You Will Get</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((b) => (
              <div key={b.title} className="flex items-start space-x-4">
                <div className="p-3 bg-sky-50 dark:bg-slate-800 rounded-xl mt-1">
                  {b.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-base">{b.title}</h4>
                  <p className="font-body text-xs text-textColor/75 dark:text-gray-400 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2 mb-10">
            <span className="text-accent font-body font-bold uppercase tracking-wider text-xs">
              Resolving Queries
            </span>
            <h3 className="font-display font-bold text-3xl">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="font-display font-bold text-base text-textColor dark:text-white flex items-center space-x-2">
                    <HelpCircle size={18} className="text-accent flex-shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  {faq.open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {faq.open && (
                  <div className="px-6 pb-6 border-t border-sky-50 dark:border-slate-850 pt-4 text-xs font-body leading-relaxed text-textColor/80 dark:text-gray-300">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

// Simple local helper icon
function FileTextIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  );
}
