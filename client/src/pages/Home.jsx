import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check, ArrowRight, BookOpen, Utensils, Heart, Sparkles, Shirt, HeartHandshake,
  ShieldCheck, HelpCircle, ChevronDown, ChevronUp, MapPin, Mail, Phone,
  Users, Calendar, Award, Star, Info, MessageSquare, Landmark, Compass, Award as MedalIcon
} from 'lucide-react';
import api from '../utils/api.js';
import { useToast } from '../context/ToastContext.jsx';

// Counter component for animated stats
function Counter({ value, label, emoji }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const match = value.match(/\d+/);
    if (!match) return;
    const target = parseInt(match[0], 10);
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16); // ~60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  const suffix = value.replace(/\d+/, '');

  return (
    <div className="text-center p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300">
      <div className="text-4xl mb-3">{emoji}</div>
      <div className="font-numbers text-4xl sm:text-5xl font-extrabold text-accent mb-2">
        {count}
        {suffix}
      </div>
      <div className="font-body text-sm font-semibold text-sky-100">{label}</div>
    </div>
  );
}

export default function Home() {
  const { showToast } = useToast();
  
  // Blog and Gallery States
  const [latestBlogs, setLatestBlogs] = useState([]);
  const [galleryPhotos, setGalleryPhotos] = useState([]);
  const [loadingBlogs, setLoadingBlogs] = useState(true);
  const [loadingGallery, setLoadingGallery] = useState(true);

  // FAQ Accordion State
  const [activeFaq, setActiveFaq] = useState(null);

  // Volunteer Registration State
  const [volunteerForm, setVolunteerForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    skills: '',
    interest: 'Education Drive',
    availability: 'Weekends',
    message: '',
  });
  const [submittingVolunteer, setSubmittingVolunteer] = useState(false);
  const [volunteerSuccess, setVolunteerSuccess] = useState(false);

  useEffect(() => {
    const fetchLatestBlogs = async () => {
      try {
        const data = await api.get('/blog?limit=3');
        if (data && data.posts) {
          setLatestBlogs(data.posts.slice(0, 3));
        }
      } catch (err) {
        console.error('Error fetching latest blogs for home page:', err);
      } finally {
        setLoadingBlogs(false);
      }
    };

    const fetchGallery = async () => {
      try {
        const data = await api.get('/gallery');
        if (data && data.photos) {
          setGalleryPhotos(data.photos.slice(0, 4));
        }
      } catch (err) {
        console.error('Error fetching gallery photos for home page:', err);
      } finally {
        setLoadingGallery(false);
      }
    };

    fetchLatestBlogs();
    fetchGallery();
  }, []);

  const programs = [
    {
      title: 'Education Support',
      description: 'Running makeshift weekend classes and distributing study kits to slum children.',
      icon: <BookOpen className="w-6 h-6 text-sky-600 dark:text-sky-455" />,
      emoji: '📚',
      color: 'border-t-sky-500',
    },
    {
      title: 'Food Distribution',
      description: 'Feeding thousands of pavement dwellers and poor patients weekly near government hospitals.',
      icon: <Utensils className="w-6 h-6 text-orange-600 dark:text-orange-455" />,
      emoji: '🍱',
      color: 'border-t-orange-500',
    },
    {
      title: 'Women Empowerment',
      description: 'Providing tailoring courses and financial literacy drives to support self-reliance.',
      icon: <Heart className="w-6 h-6 text-rose-600 dark:text-rose-455" />,
      emoji: '👩',
      color: 'border-t-rose-500',
    },
    {
      title: 'Hygiene Awareness',
      description: 'Distributing sanitary kits and teaching period care to adolescent girls in rural schools.',
      icon: <Sparkles className="w-6 h-6 text-emerald-600 dark:text-emerald-455" />,
      emoji: '🌸',
      color: 'border-t-emerald-500',
    },
    {
      title: 'Clothes Distribution',
      description: 'Collecting and sanitizing warm clothes and blankets for direct street distribution.',
      icon: <Shirt className="w-6 h-6 text-amber-600 dark:text-amber-455" />,
      emoji: '👗',
      color: 'border-t-amber-500',
    },
    {
      title: 'Community Welfare',
      description: 'Organizing blood donation sessions, environmental cleanliness, and tree sapling drives.',
      icon: <HeartHandshake className="w-6 h-6 text-purple-600 dark:text-purple-455" />,
      emoji: '🤝',
      color: 'border-t-purple-500',
    },
    {
      title: 'Animal Support',
      description: 'Feeding street strays, building dog shelters, and conducting vaccination checks.',
      icon: <Compass className="w-6 h-6 text-teal-600 dark:text-teal-455" />,
      emoji: '🐾',
      color: 'border-t-teal-500',
    },
  ];

  const faqs = [
    {
      q: 'What is NayePankh Foundation?',
      a: 'NayePankh Foundation is a UP Government registered, youth-led NGO launched officially on 28 March 2021 during the COVID-19 pandemic. We focus on grassroot-level work such as teaching children, feeding the hungry, and providing sanitary kits.',
    },
    {
      q: 'How can I donate?',
      a: 'You can donate online using our secure simulated payment gateway on the Donate page. We accept presets starting from ₹100, and custom amounts. 100% of donations are spent on resource drives.',
    },
    {
      q: 'How can I volunteer?',
      a: 'You can register online using the form on this page or by signing up directly via our portal. We welcome technical Remote volunteers (coding, UI/UX, graphics) as well as offline event volunteers.',
    },
    {
      q: 'What programs do you run?',
      a: 'We actively run 7 major drives: Education support, Hot meals distribution, Clothes collection, Sanitary periods hygiene kits, Women training, Community welfare, and Stray animal feeding.',
    },
    {
      q: 'Is my donation tax exempt?',
      a: 'Yes, NayePankh Foundation is registered under sections 80G and 12A of the Income Tax Act. Indian taxpayers are entitled to flat 50% tax deductions on all contributions. Make sure to provide your PAN number.',
    },
    {
      q: 'How can students join?',
      a: 'We are one of the largest student-led NGOs. Students can register as volunteers or apply for technical remote internships (React, Python, UI/UX). Certificates and Experience Letters signed by the President are issued.',
    },
  ];

  const handleVolunteerChange = (e) => {
    setVolunteerForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleVolunteerSubmit = async (e) => {
    e.preventDefault();
    if (!volunteerForm.fullName || !volunteerForm.email || !volunteerForm.phone || !volunteerForm.city) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    setSubmittingVolunteer(true);
    try {
      // Serialize details to contact message endpoint with subject "Volunteer Registration"
      const messageBody = `
        --- NEW VOLUNTEER INQUIRY ---
        City: ${volunteerForm.city}
        Skills: ${volunteerForm.skills || 'None'}
        Area of Interest: ${volunteerForm.interest}
        Availability: ${volunteerForm.availability}
        Personal Message: ${volunteerForm.message || 'None'}
      `;

      await api.post('/contact', {
        name: volunteerForm.fullName,
        email: volunteerForm.email,
        subject: `Volunteer Application: ${volunteerForm.fullName}`,
        message: messageBody,
      });

      setVolunteerSuccess(true);
      showToast('Volunteer registration submitted successfully! We will contact you soon.', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to submit registration. Please try again.', 'error');
    } finally {
      setSubmittingVolunteer(false);
    }
  };

  const resetVolunteerForm = () => {
    setVolunteerForm({
      fullName: '',
      email: '',
      phone: '',
      city: '',
      skills: '',
      interest: 'Education Drive',
      availability: 'Weekends',
      message: '',
    });
    setVolunteerSuccess(false);
  };

  return (
    <div className="relative overflow-hidden">
      
      {/* 1) HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center bg-[#061626] overflow-hidden py-16">
        {/* Background Image Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage: `url('https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/YKbL494Mv8Ip3qgy/whatsapp-image-2023-01-31-at-9.40.45-pm-dWxpDb2pNbCaxERZ.jpeg')`,
          }}
        />

        {/* Glow Orbs */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-sky-500/20 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#EA580C]/15 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          
          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-2 mb-8 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm"
          >
            <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-sky-300 flex items-center gap-1">
              🏛️ UP Government Registered
            </span>
            <span className="w-1.5 h-1.5 bg-white/20 rounded-full hidden sm:block" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-orange-400 flex items-center gap-1">
              📜 80G Tax Exemption Certified
            </span>
            <span className="w-1.5 h-1.5 bg-white/20 rounded-full hidden sm:block" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-emerald-400 flex items-center gap-1">
              💎 12A Certified
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight max-w-4xl"
          >
            Give Underprivileged Dreams <span className="text-accent italic font-normal">New Wings</span> to Fly
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-body text-base sm:text-lg md:text-xl text-gray-350 max-w-3xl mb-10 leading-relaxed"
          >
            NayePankh Foundation is one of India's largest youth-led NGOs. We started during the COVID-19 pandemic to eliminate hopelessness and provide education, hot meals, hygiene, and clothing protection to over 2 lakh people.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <Link
              to="/donate"
              className="w-full sm:w-auto bg-gradient-to-r from-accent to-orange-500 hover:from-orange-500 hover:to-accent text-white font-body font-bold px-8 py-4 rounded-xl text-base shadow-xl shadow-orange-500/20 hover-lift transition-all flex items-center justify-center gap-2"
            >
              ❤️ Donate Now
            </Link>
            <Link
              to="/#volunteer"
              className="w-full sm:w-auto border border-gray-400 text-white hover:bg-white/10 font-body font-bold px-8 py-4 rounded-xl text-base transition-colors flex items-center justify-center gap-2"
            >
              🤝 Become a Volunteer
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2) IMPACT STATS BAND */}
      <section id="impact" className="bg-gradient-to-r from-[#0369A1] to-sky-700 py-12 text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <Counter value="200000+" label="Lives Impacted" emoji="🤝" />
            <Counter value="10+" label="Cities Covered" emoji="🏙️" />
            <Counter value="5000+" label="Registered Volunteers" emoji="🎓" />
            <Counter value="5+" label="Years of Active Service" emoji="📅" />
          </div>
        </div>
      </section>

      {/* 3) ABOUT SECTION */}
      <section id="about" className="py-24 bg-bgLight dark:bg-bgDark transition-colors duration-250 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Story Collage Left */}
            <div className="relative space-y-4">
              <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
                Our Story &amp; Roots
              </span>
              <h2 className="text-3xl sm:text-4.5xl font-bold leading-tight font-display text-textColor dark:text-white">
                How We Started &amp; Who We Are
              </h2>
              <p className="text-textColor/80 dark:text-gray-300 leading-relaxed font-body text-sm">
                NayePankh Foundation is a youth-led NGO registered under the UP Government. It was born during the peaks of the COVID-19 pandemic out of an urgent need to help stranded, underprivileged communities.
              </p>
              <p className="text-textColor/80 dark:text-gray-300 leading-relaxed font-body text-sm">
                Officially launched on <strong>28 March 2021</strong>, we began with simple localized distributions in Kanpur slums. Guided by college student volunteers, we grew rapidly to covers 10+ cities, focusing on the basic ground realities of poverty.
              </p>
              
              <div className="bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm flex items-start gap-4 mt-6">
                <div className="p-3 bg-sky-50 dark:bg-slate-800 rounded-xl text-primary flex-shrink-0">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-[#1E3A5F] dark:text-white text-base">Student &amp; Youth Led</h4>
                  <p className="font-body text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                    100% of our drives are managed and executed on-ground by energetic college volunteers, creating direct, compound local changes.
                  </p>
                </div>
              </div>
            </div>

            {/* Mission Vision Cards Right */}
            <div className="grid grid-cols-1 gap-6">
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-sky-100 dark:border-slate-850 shadow-sm space-y-3">
                <h3 className="font-display text-lg font-bold text-primary dark:text-sky-400 flex items-center gap-2">
                  <span className="text-xl">🎯</span>
                  <span>Our Mission</span>
                </h3>
                <p className="font-body text-xs text-textColor/75 dark:text-gray-400 leading-relaxed">
                  To eliminate immediate helplessness by providing elementary child education support, hot hygienic meals, warm clothing, and sanitization kits directly to needy communities.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-sky-100 dark:border-slate-850 shadow-sm space-y-3">
                <h3 className="font-display text-lg font-bold text-[#EA580C] flex items-center gap-2">
                  <span className="text-xl">🌟</span>
                  <span>Our Vision</span>
                </h3>
                <p className="font-body text-xs text-textColor/75 dark:text-gray-400 leading-relaxed">
                  To construct an equal society where poverty does not prevent children from learning, where sanitary neglect is eradicated, and where youth lead global social changes.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-sky-100 dark:border-slate-850 shadow-sm space-y-3">
                <h3 className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                  <span className="text-xl">💎</span>
                  <span>Our Values</span>
                </h3>
                <p className="font-body text-xs text-textColor/75 dark:text-gray-400 leading-relaxed">
                  Absolute transparency, action-oriented drives instead of paperwork, deep local empathy, and absolute accountability with 80G and 12A regulatory standard audits.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4) PROGRAMS SECTION */}
      <section id="programs" className="py-24 bg-white dark:bg-[#0B1827] transition-colors duration-250 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4.5xl font-bold font-display mt-2 mb-16 text-textColor dark:text-white">
            Our Key Social Initiatives
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {programs.map((prog) => (
              <div
                key={prog.title}
                className={`border-t-4 ${prog.color} bg-bgLight dark:bg-slate-900/60 p-6 rounded-2xl shadow-sm hover-lift transition-all flex flex-col justify-between items-start text-left`}
              >
                <div>
                  <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm inline-block mb-4">
                    {prog.icon}
                  </div>
                  <h3 className="font-display text-lg font-bold mb-2 text-textColor dark:text-white">
                    {prog.title}
                  </h3>
                  <p className="text-textColor/75 dark:text-gray-400 text-xs leading-relaxed font-body">
                    {prog.description}
                  </p>
                </div>
                <div className="mt-6 w-full flex items-center justify-between pt-4 border-t border-slate-100 dark:border-white/5">
                  <span className="text-2xl">{prog.emoji}</span>
                  <Link
                    to="/programs"
                    className="text-xs font-semibold text-accent dark:text-[#fb923c] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Learn More</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7) DONATION / SUPPORT GALLERY PREVIEW */}
      <section id="gallery" className="py-24 bg-bgLight dark:bg-bgDark transition-colors duration-250 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-3">
            <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
              Visual Archives
            </span>
            <h2 className="text-3xl sm:text-4.5xl font-bold font-display text-textColor dark:text-white">
              Visual Impact Gallery
            </h2>
            <p className="text-textColor/70 dark:text-gray-400 font-body text-xs max-w-xl mx-auto leading-relaxed">
              Moments of joy, learning, and food drives conducted by our volunteers across Kanpur and Ghaziabad chapters.
            </p>
          </div>

          {loadingGallery ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse bg-white dark:bg-slate-900 rounded-2xl h-56 border border-sky-100 dark:border-slate-800" />
              ))}
            </div>
          ) : galleryPhotos.length === 0 ? (
            <div className="text-center text-gray-500 py-10 font-body">No images uploaded yet.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {galleryPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-sm border border-sky-100 dark:border-slate-800 h-56"
                >
                  <img
                    src={photo.url.startsWith('/') ? `http://localhost:5000${photo.url}` : photo.url}
                    alt={photo.caption || 'NayePankh Drive'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                    <span className="text-[9px] font-bold text-accent tracking-wider uppercase mb-0.5">
                      {photo.category}
                    </span>
                    <p className="text-xs font-semibold text-white font-body truncate">
                      {photo.caption || 'NayePankh Drive'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-4">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 bg-[#0369A1] hover:bg-[#025a8b] text-white font-semibold font-body text-xs px-6 py-3 rounded-xl transition shadow-md"
            >
              <span>View Full Photo Gallery</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 8) VOLUNTEER REGISTRATION SECTION */}
      <section id="volunteer" className="py-24 bg-white dark:bg-[#0B1827] transition-colors duration-250 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Info Column */}
            <div className="space-y-6 lg:sticky lg:top-24">
              <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
                Join the Mission
              </span>
              <h2 className="text-3xl sm:text-4.5xl font-bold font-display text-textColor dark:text-white leading-tight">
                Become a Volunteer Today
              </h2>
              <p className="text-textColor/75 dark:text-gray-300 font-body text-sm leading-relaxed">
                NayePankh is built by youth volunteers who donate their time, skills, and energy. Whether you can teach math, handle content writing, design posters, or manage food queues, there is a place for you.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3 text-sm font-body text-textColor/90 dark:text-gray-200">
                  <Check size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Receive official experience certificates registered under the government.</span>
                </div>
                <div className="flex items-start gap-3 text-sm font-body text-textColor/90 dark:text-gray-200">
                  <Check size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Build real-world team play and operations skills remote or offline.</span>
                </div>
                <div className="flex items-start gap-3 text-sm font-body text-textColor/90 dark:text-gray-200">
                  <Check size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Directly impact lives in Kanpur, Ghaziabad, Delhi, and Mumbai.</span>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="bg-bgLight dark:bg-slate-900 border border-sky-100 dark:border-white/5 p-8 rounded-3xl shadow-sm">
              {volunteerSuccess ? (
                <div className="text-center py-12 space-y-5">
                  <div className="text-5xl">🎉</div>
                  <h3 className="font-display font-bold text-xl text-emerald-600 dark:text-emerald-450">Application Received!</h3>
                  <p className="font-body text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
                    Thank you for applying to volunteer. A copy of your details has been emailed to our onboarding coordinators. We will reach out to schedule your onboarding.
                  </p>
                  <button
                    onClick={resetVolunteerForm}
                    className="bg-[#0369A1] hover:bg-[#025a8b] text-white font-body font-semibold text-xs px-6 py-2.5 rounded-xl transition"
                  >
                    Register another volunteer
                  </button>
                </div>
              ) : (
                <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-body">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        value={volunteerForm.fullName}
                        onChange={handleVolunteerChange}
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
                        value={volunteerForm.email}
                        onChange={handleVolunteerChange}
                        placeholder="rahul@example.com"
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-body">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={volunteerForm.phone}
                        onChange={handleVolunteerChange}
                        placeholder="10-digit number"
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-body">City *</label>
                      <input
                        type="text"
                        name="city"
                        value={volunteerForm.city}
                        onChange={handleVolunteerChange}
                        placeholder="e.g. Kanpur"
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-body">Skills (e.g. Teaching, coding, posters) *</label>
                    <input
                      type="text"
                      name="skills"
                      value={volunteerForm.skills}
                      onChange={handleVolunteerChange}
                      placeholder="e.g. Graphics design, database, on-ground events"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-body">Primary Drive Interest</label>
                      <select
                        name="interest"
                        value={volunteerForm.interest}
                        onChange={handleVolunteerChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white cursor-pointer"
                      >
                        <option value="Education Drive">Education Drive</option>
                        <option value="Food Distribution">Food Distribution</option>
                        <option value="Hygiene Kits">Hygiene Awareness</option>
                        <option value="Clothes Collection">Clothes Donation</option>
                        <option value="Community Welfare">Community Projects</option>
                        <option value="Animal Support">Stray Animals feeding</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-body">Availability</label>
                      <select
                        name="availability"
                        value={volunteerForm.availability}
                        onChange={handleVolunteerChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white cursor-pointer"
                      >
                        <option value="Weekends">Weekends only</option>
                        <option value="Weekdays">Weekdays only</option>
                        <option value="Fulltime">Fulltime active</option>
                        <option value="Remote Flexible">Flexible (Remote Technical)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-body">Message / Why do you want to join? *</label>
                    <textarea
                      name="message"
                      value={volunteerForm.message}
                      onChange={handleVolunteerChange}
                      rows="3"
                      placeholder="Share a short note about your motivation..."
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-slate-950 font-body text-xs focus:outline-none focus:ring-2 focus:ring-primary text-gray-800 dark:text-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingVolunteer}
                    className="w-full bg-[#EA580C] hover:bg-[#c94f0a] disabled:opacity-60 text-white font-semibold font-body py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-1.5"
                  >
                    {submittingVolunteer && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                    <span>Join the Mission</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* 9) TESTIMONIALS / STORIES */}
      <section className="py-24 bg-bgLight dark:bg-bgDark transition-colors duration-250">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-3">
            <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4.5xl font-bold font-display text-textColor dark:text-white">
              Voices of Change
            </h2>
            <p className="text-textColor/70 dark:text-gray-400 font-body text-xs max-w-md mx-auto leading-relaxed">
              Read how student volunteers, project donors, and communities feel about their NayePankh journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              {
                text: 'Joining NayePankh was a turning point in my college life. Managing food queues and teaching primary kids gave me deep empathy and real project execution confidence.',
                author: 'Divya Rastogi',
                role: 'Kanpur Chapter Volunteer',
                initials: 'DR',
              },
              {
                text: 'I sponsor study kits for 50 kids monthly. The absolute audit transparency, 80G tax deductions receipts, and photo proof make NayePankh the most trustworthy youth NGO.',
                author: 'Amit Saxena',
                role: 'Corporate Project Supporter',
                initials: 'AS',
              },
              {
                text: 'NayePankh technical remote internship let me build real Express routes and React codebases while helping distribute winter clothes to 2 lakh+ street sleepers.',
                author: 'Karan Mehra',
                role: 'Remote Frontend Intern',
                initials: 'KM',
              },
            ].map((t, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-850 p-8 rounded-2xl shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="font-body text-xs text-textColor/80 dark:text-gray-350 leading-relaxed italic">
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-6 border-t border-slate-50 dark:border-white/5 mt-6">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#EA580C] to-[#0369A1] flex items-center justify-center text-white font-numbers font-bold text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-textColor dark:text-white text-xs">{t.author}</h4>
                    <p className="text-[10px] font-body text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10) FAQ SECTION */}
      <section className="py-24 bg-white dark:bg-[#0B1827] transition-colors duration-250">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 mb-12">
            <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
              FAQ Accordion
            </span>
            <h2 className="text-3xl font-display font-bold text-textColor dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-bgLight dark:bg-slate-900 border border-sky-100 dark:border-slate-850 rounded-2xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                  >
                    <span className="font-display font-bold text-sm text-textColor dark:text-white flex items-center gap-2">
                      <HelpCircle size={16} className="text-accent flex-shrink-0" />
                      <span>{faq.q}</span>
                    </span>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="px-5 pb-5 border-t border-sky-100 dark:border-white/5 pt-4 font-body text-xs leading-relaxed text-textColor/85 dark:text-gray-300"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12) CONTACT SECTION */}
      <section id="contact" className="py-24 bg-bgLight dark:bg-bgDark transition-colors duration-250 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Details Left */}
            <div className="space-y-6">
              <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
                Reach Out
              </span>
              <h2 className="text-3xl sm:text-4.5xl font-bold font-display text-textColor dark:text-white leading-tight">
                Kanpur Office Details
              </h2>
              <p className="text-textColor/75 dark:text-gray-300 font-body text-sm">
                Have certificates questions or 80G tax receipt inquiries? Contact NayePankh Foundation.
              </p>

              <div className="space-y-4 pt-4 font-body text-xs text-textColor/85 dark:text-gray-200">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-800 rounded-xl text-accent">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-textColor dark:text-white">Registered Address</h4>
                    <p className="text-[11px] text-gray-450 dark:text-gray-400 mt-0.5">12, Kalyanpur Main Road, Kanpur, Uttar Pradesh - 208017</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-800 rounded-xl text-accent">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-textColor dark:text-white">Email Address</h4>
                    <a href="mailto:info@nayepankh.org" className="text-[11px] text-gray-450 dark:text-gray-400 hover:text-accent mt-0.5 block">info@nayepankh.org</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-800 rounded-xl text-accent">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-textColor dark:text-white">Call Helpline</h4>
                    <a href="tel:+918000080000" className="text-[11px] text-gray-450 dark:text-gray-400 hover:text-accent mt-0.5 block">+91 80000 80000</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Right */}
            <div className="rounded-3xl overflow-hidden shadow-sm border border-sky-100 dark:border-white/5 h-80">
              <iframe
                title="NayePankh Kanpur Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.614397686561!2d80.24584281502758!3d26.500336283305412!2m3!1f0!2f0!3f0!2m3!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c379a2dc04a69%3A0xc3e659b66230f295!2sKalyanpur%2C%20Kanpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-none"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
