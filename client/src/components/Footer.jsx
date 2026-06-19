import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Youtube, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Instagram', icon: <Instagram size={20} />, url: 'https://instagram.com' },
    { name: 'LinkedIn', icon: <Linkedin size={20} />, url: 'https://linkedin.com' },
    { name: 'YouTube', icon: <Youtube size={20} />, url: 'https://youtube.com' },
    { name: 'Facebook', icon: <Facebook size={20} />, url: 'https://facebook.com' },
    { name: 'Twitter', icon: <Twitter size={20} />, url: 'https://twitter.com' },
  ];

  return (
    <footer className="bg-[#0B1827] text-gray-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-3xl">🕊️</span>
              <span className="font-display font-bold text-2xl tracking-tight text-white">
                Naye<span className="text-accent">Pankh</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 font-body leading-relaxed">
              NayePankh Foundation is a UP Government registered NGO (80G & 12A certified). We are one of India's largest student-led organizations working to elevate underprivileged lives.
            </p>
            <div className="flex space-x-4 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors p-2 bg-slate-800 rounded-full hover:bg-slate-750"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm font-body">
              <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/#about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/#programs" className="hover:text-accent transition-colors">Programs</Link></li>
              <li><Link to="/#impact" className="hover:text-accent transition-colors">Our Impact</Link></li>
              <li><Link to="/#volunteer" className="hover:text-accent transition-colors">Become a Volunteer</Link></li>
              <li><Link to="/#gallery" className="hover:text-accent transition-colors">Photo Gallery</Link></li>
              <li><Link to="/donate" className="hover:text-accent transition-colors">Donate Now</Link></li>
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-4">Our Programs</h3>
            <ul className="space-y-2 text-xs font-body">
              <li><Link to="/#programs" className="hover:text-accent transition-colors">📚 Education Support</Link></li>
              <li><Link to="/#programs" className="hover:text-accent transition-colors">🍱 Food Distribution</Link></li>
              <li><Link to="/#programs" className="hover:text-accent transition-colors">👩 Women Empowerment</Link></li>
              <li><Link to="/#programs" className="hover:text-accent transition-colors">🌸 Hygiene Awareness</Link></li>
              <li><Link to="/#programs" className="hover:text-accent transition-colors">👗 Clothes Distribution</Link></li>
              <li><Link to="/#programs" className="hover:text-accent transition-colors">🤝 Community Welfare</Link></li>
              <li><Link to="/#programs" className="hover:text-accent transition-colors">🐾 Animal Support</Link></li>
            </ul>
          </div>

          {/* Column 4: Legal & Contact */}
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-4">Certifications &amp; Contact</h3>
            <div className="space-y-3 text-xs font-body text-gray-400">
              <p>🏛️ UP Govt. Registered NGO</p>
              <p>📜 80G Tax Exemption Certified</p>
              <p>💎 12A Regulatory Certified</p>
              <p className="border-t border-slate-800 pt-3">✉️ info@nayepankh.org</p>
              <p>📞 +91 80000 80000</p>
              <p>📍 12, Kalyanpur Main Road, Kanpur</p>
            </div>
          </div>
        </div>

        <hr className="border-slate-800 my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-500 font-body">
          <p>&copy; {currentYear} NayePankh Foundation. All Rights Reserved.</p>
          <p className="flex items-center space-x-1 mt-3 md:mt-0">
            <span>Made with ❤️ for a better India 🇮🇳</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
