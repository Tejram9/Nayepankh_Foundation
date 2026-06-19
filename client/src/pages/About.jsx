import React from 'react';
import { ShieldCheck, Heart, Award, Users, Landmark, Zap, ShieldAlert, Sparkles } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'Hope & Empowerment',
      description: 'We strive to provide structural resources that help communities help themselves, giving them new wings to fly.',
      icon: <Heart className="text-rose-600 dark:text-rose-400 w-6 h-6" />,
    },
    {
      title: 'Youth Leadership',
      description: 'We believe student volunteers bring the maximum energy, digital innovation, and direct local impact.',
      icon: <Users className="text-[#0369A1] dark:text-sky-400 w-6 h-6" />,
    },
    {
      title: 'Total Transparency',
      description: 'Being government-certified under 80G and 12A, we maintain regular audits, clear records, and photo proof.',
      icon: <ShieldCheck className="text-emerald-600 dark:text-emerald-400 w-6 h-6" />,
    },
    {
      title: 'Action Oriented',
      description: 'We focus less on theoretical papers and more on physically distributing hot meals, sanitary pads, and books.',
      icon: <Award className="text-amber-600 dark:text-amber-400 w-6 h-6" />,
    },
  ];

  return (
    <div className="bg-bgLight dark:bg-bgDark transition-colors duration-250 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
              Who We Are
            </span>
            <h1 className="text-4xl sm:text-5.5xl font-bold font-display leading-tight text-textColor dark:text-white">
              Giving Wings to India's Underprivileged
            </h1>
            <p className="text-textColor/80 dark:text-gray-300 font-body text-sm leading-relaxed">
              Founded in Kanpur, NayePankh Foundation is a registered NGO under the UP Government (80G & 12A Certified). Started by a group of passionate college students, we have expanded to become one of India's largest student-led NGOs, operating across Ghaziabad, Delhi, and Mumbai.
            </p>
            <p className="text-textColor/80 dark:text-gray-300 font-body text-sm leading-relaxed">
              We focus on basic, baseline survival support. Our core beliefs center on the idea that high-level economic reform is only effective when paired with basic baseline support: children who are hungry cannot study, and families without clothes cannot preserve health.
            </p>
          </div>
          <div>
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-sky-100 dark:border-slate-800">
              <img
                src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1045,fit=crop/YKbL494Mv8Ip3qgy/whatsapp-image-2023-02-05-at-9.13.03-am-YBgL64ZLPPI03WXe.jpeg"
                alt="NayePankh team drive"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute top-4 right-4 bg-[#0B1827]/90 text-white font-numbers font-bold text-xs px-4 py-2 rounded-full shadow-lg">
                🕊️ Kanpur Chapter Lead
              </div>
            </div>
          </div>
        </div>

        {/* How We Started Block (COVID 19 Focus) */}
        <div className="bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-850 p-8 md:p-12 rounded-3xl shadow-sm flex flex-col md:flex-row items-center gap-10">
          <div className="p-4 bg-orange-50 dark:bg-orange-950/20 text-accent rounded-full flex-shrink-0">
            <Zap size={36} />
          </div>
          <div className="space-y-4 flex-grow">
            <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">COVID-19 Roots</span>
            <h3 className="font-display font-bold text-2xl text-textColor dark:text-white">How We Started</h3>
            <p className="font-body text-xs text-textColor/75 dark:text-gray-400 leading-relaxed">
              During the freezing winter and severe supply chain shutdowns of the COVID-19 pandemic, families on Kanpur streets were left without food or warm protection. Driven by immediate concern, a small group of student volunteers compiled their own pocket money and started a small food drive. 
            </p>
            <p className="font-body text-xs text-textColor/75 dark:text-gray-400 leading-relaxed">
              This response was officially registered as the <strong>NayePankh Foundation on 28 March 2021</strong>. What started as one weekend drive has now expanded into a pan-India network of 5,000+ registered student changemakers.
            </p>
          </div>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-sky-150 dark:border-slate-850 space-y-4">
            <h3 className="text-xl font-bold font-display text-primary dark:text-sky-400 flex items-center gap-2">
              <span>🎯</span>
              <span>Our Mission</span>
            </h3>
            <p className="text-textColor/85 dark:text-gray-300 font-body leading-relaxed text-xs">
              To empower India's poorest communities by bridging critical gaps in food access, child education, clothing, and feminine hygiene products, creating a self-sustaining ecosystem of mutual aid and student volunteerism.
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-sky-150 dark:border-slate-850 space-y-4">
            <h3 className="text-xl font-bold font-display text-accent flex items-center gap-2">
              <span>👁️</span>
              <span>Our Vision</span>
            </h3>
            <p className="text-textColor/85 dark:text-gray-300 font-body leading-relaxed text-xs">
              To construct a nation where poverty does not prevent children from achieving their dreams, where sanitary resources are freely accessible to every woman, and where the youth lead the charge for social welfare.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="text-center space-y-4">
          <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
            What Drives Us
          </span>
          <h2 className="text-3xl sm:text-4.5xl font-bold font-display text-textColor dark:text-white">Our Core Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 text-left">
            {values.map((val) => (
              <div
                key={val.title}
                className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-sky-50 dark:border-slate-800 hover-lift transition-all"
              >
                <div className="p-3 bg-sky-50 dark:bg-slate-800 rounded-xl w-fit mb-5">
                  {val.icon}
                </div>
                <h4 className="font-display font-bold text-textColor dark:text-white text-base mb-2">{val.title}</h4>
                <p className="text-textColor/75 dark:text-gray-400 font-body text-xs leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
