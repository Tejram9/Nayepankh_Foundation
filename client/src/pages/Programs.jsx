import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Utensils, Heart, Sparkles, Shirt, HeartHandshake, Compass, Users } from 'lucide-react';

export default function Programs() {
  const list = [
    {
      id: 'education',
      title: '📚 Education Support',
      subtitle: 'Free schooling classes, grammar worksheets, and study kits',
      desc: 'Our student volunteers set up weekend makeshift classes in Kanpur and Ghaziabad slums, teaching elementary mathematics, reading, and hygiene awareness. We also supply study materials, including notebooks, pencils, backpacks, and geometry kits to bridge the literacy gap.',
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=600&auto=format&fit=crop',
      stats: '5,000+ Children Taught',
      icon: <BookOpen className="text-white w-5 h-5" />,
      color: 'bg-sky-500',
    },
    {
      id: 'food',
      title: '🍱 Food Distribution',
      subtitle: 'Freshly prepared, hot, nutritious meals near hospitals',
      desc: 'We carry out large-scale hot food distribution drives in slums and around government hospitals. We prioritize hot, balanced meals (like Khichdi, Dal Rice, or Rotis) prepared in hygienic kitchens to fight malnutrition and immediate hunger.',
      image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=600&auto=format&fit=crop',
      stats: '1.5 Lakh+ Meals Served',
      icon: <Utensils className="text-white w-5 h-5" />,
      color: 'bg-orange-500',
    },
    {
      id: 'women',
      title: '👩 Women Empowerment',
      subtitle: 'Tailoring classes, basic banking, and digital literacy',
      desc: 'To support self-reliance, we organize regular sewing and tailoring classes for rural women. We also run seminars on basic savings bank accounts, UPI transfers, and small-scale handicraft production to enable micro-incomes.',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600&auto=format&fit=crop',
      stats: '2,000+ Women Supported',
      icon: <Heart className="text-white w-5 h-5" />,
      color: 'bg-rose-500',
    },
    {
      id: 'hygiene',
      title: '🌸 Hygiene Awareness',
      subtitle: 'Sanitary napkins distribution & period care workshops',
      desc: 'Feminine hygiene is often neglected in rural areas due to lack of resources and social stigma. We conduct educational workshops in government schools to break period taboos and distribute biodegradable sanitary napkin kits to women and young girls.',
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop',
      stats: '25,050+ Sanitary Kits Distributed',
      icon: <Sparkles className="text-white w-5 h-5" />,
      color: 'bg-emerald-500',
    },
    {
      id: 'clothes',
      title: '👗 Clothes Distribution',
      subtitle: 'Clean winter clothes collection and direct pavement distribution',
      desc: 'Winters can be harsh for those sleeping on the streets. NayePankh conducts cloth donation drives across major cities. We collect clean, reusable clothes, blankets, and woolens and distribute them directly to pavement dwellers.',
      image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=600&auto=format&fit=crop',
      stats: '40,000+ Clothes Distributed',
      icon: <Shirt className="text-white w-5 h-5" />,
      color: 'bg-amber-500',
    },
    {
      id: 'community',
      title: '🤝 Community Welfare',
      subtitle: 'Blood donation camps, cleanliness drives, and environmental saplings',
      desc: 'We organize volunteer-led blood donation camps in local hospitals, plant tree saplings in public parks, and conduct clean drives. We believe in creating immediate, localized interventions to support local municipalities.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=600&auto=format&fit=crop',
      stats: '500+ Public Drives Held',
      icon: <HeartHandshake className="text-white w-5 h-5" />,
      color: 'bg-purple-500',
    },
    {
      id: 'animal',
      title: '🐾 Animal Support',
      subtitle: 'Stray dog feeding drives and street vaccination setups',
      desc: 'Our stray animal teams feed stray dogs daily in Kanpur and Ghaziabad. We build temporary weather shelters during winters and coordinate with local veterinarians to organize basic anti-rabies vaccination drives.',
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=600&auto=format&fit=crop',
      stats: '1,200+ Strays Fed Weekly',
      icon: <Compass className="text-white w-5 h-5" />,
      color: 'bg-teal-500',
    },
  ];

  return (
    <div className="bg-bgLight dark:bg-bgDark transition-colors duration-250 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Intro */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
            Our Initiatives
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold font-display text-textColor dark:text-white">
            How We Serve Underprivileged Communities
          </h1>
          <p className="text-textColor/80 dark:text-gray-300 font-body text-sm leading-relaxed">
            Through targeted, youth-led drives, we address the root issues of poverty: literacy gap, chronic hunger, cold exposure, sanitary neglect, and stray animal welfare.
          </p>
        </div>

        {/* Drives List */}
        <div className="space-y-24">
          {list.map((prog, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={prog.id}
                id={prog.id}
                className={`flex flex-col lg:flex-row items-center gap-12 scroll-mt-24 ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2">
                  <div className="relative rounded-2xl overflow-hidden shadow-xl border border-sky-100 dark:border-slate-800">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="w-full h-[350px] object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-[#0B1827]/95 text-white font-numbers font-bold text-xs px-4 py-2 rounded-full shadow-lg border border-white/10">
                      {prog.stats}
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className="w-full lg:w-1/2 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${prog.color} shadow-sm`}>
                      {prog.icon}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold font-display text-textColor dark:text-white leading-tight">
                      {prog.title}
                    </h2>
                  </div>
                  <h3 className="text-accent font-body font-semibold text-sm tracking-wide">
                    {prog.subtitle}
                  </h3>
                  <p className="text-textColor/85 dark:text-gray-300 font-body leading-relaxed text-sm">
                    {prog.desc}
                  </p>
                  <div className="pt-4 flex items-center gap-4">
                    <Link
                      to="/donate"
                      className="bg-[#0369A1] hover:bg-[#025a8b] text-white font-body font-bold text-xs px-6 py-3 rounded-xl shadow-md transition"
                    >
                      Support this initiative
                    </Link>
                    <Link
                      to="/register"
                      className="border border-[#0369A1] text-[#0369A1] dark:border-sky-400 dark:text-sky-400 hover:bg-[#E0F2FE]/40 dark:hover:bg-white/5 font-body font-bold text-xs px-6 py-3 rounded-xl transition"
                    >
                      Volunteer
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
