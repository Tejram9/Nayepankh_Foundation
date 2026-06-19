import React from 'react';
import { Newspaper, Calendar, Globe } from 'lucide-react';

export default function Recognition() {
  const news = [
    {
      title: 'नये पंख फाउंडेशन ने कल्याणपुर में बांटे 200 कंबल',
      publisher: 'Dainik Jagran',
      date: '12 Jan 2025',
      desc: 'ठिठुरती ठंड में नये पंख फाउंडेशन के छात्र स्वयंसेवकों ने कल्याणपुर मलिन बस्ती में जरूरतमंदों को कंबल और बच्चों को भोजन के पैकेट बांटे। संस्थापक प्रशांत शुक्ला ने बताया कि यह अभियान पूरे कानपुर में चलाया जा रहा है।',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'Youth NGO Feeds 1000+ Slum Dwellers in Ghaziabad Slums',
      publisher: 'The Times of India',
      date: '28 Aug 2024',
      desc: 'NayePankh Foundation, run by college students, organized a mega food distribution campaign in Indirapuram. Over 1000 cooked healthy meals were distributed. Local leaders lauded the student effort.',
      image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'महिला स्वास्थ्य के लिए नये पंख फाउंडेशन की अनोखी पहल',
      publisher: 'Amar Ujala',
      date: '28 May 2024',
      desc: 'विश्व मासिक धर्म स्वच्छता दिवस पर फाउंडेशन ने दिल्ली और कानपुर के ग्रामीण अंचलों में 5000 से अधिक सैनिटरी पैड बांटे और महिलाओं को जागरूक करने के लिए संगोष्ठी आयोजित की।',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600&auto=format&fit=crop',
    },
  ];

  return (
    <div className="bg-bgLight dark:bg-bgDark transition-colors duration-200 py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-accent font-body font-bold tracking-wider uppercase text-sm">
            Press & Media
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold font-display">Newspaper Recognition</h1>
          <p className="text-textColor/80 dark:text-gray-300 font-body text-sm">
            Our initiatives have been covered and appreciated by leading newspapers and digital portals.
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {news.map((item) => (
            <div
              key={item.title}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-sky-100 dark:border-slate-800 hover-lift transition-all"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.publisher}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-accent text-white font-body font-bold text-xs px-3 py-1 rounded-full shadow-md">
                  {item.publisher}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center space-x-2 text-xs text-gray-500 font-body">
                  <Calendar size={14} />
                  <span>{item.date}</span>
                </div>
                <h3 className="font-display text-lg font-bold leading-snug line-clamp-2 hover:text-accent">
                  {item.title}
                </h3>
                <p className="text-textColor/80 dark:text-gray-300 font-body text-sm leading-relaxed line-clamp-4">
                  {item.desc}
                </p>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-sky-50 dark:border-slate-800 flex items-center justify-between text-xs text-gray-400 font-body">
                <span className="flex items-center space-x-1">
                  <Globe size={12} />
                  <span>Print &amp; Web</span>
                </span>
                <span className="text-accent font-bold">Press Coverage</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
