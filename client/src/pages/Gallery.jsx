import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Maximize2, X, Loader2 } from 'lucide-react';
import { api } from '../utils/api.js';

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Map user terms to DB categories
  const categories = [
    { name: 'All', key: 'All' },
    { name: 'Food Drives', key: 'Food Drive' },
    { name: 'Education Programs', key: 'Education' },
    { name: 'Awareness Campaigns', key: 'Events' },
    { name: 'Volunteer Events', key: 'Team' },
  ];

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const data = await api.get('/gallery');
        if (data && data.photos) {
          setPhotos(data.photos);
        }
      } catch (err) {
        console.error('Error fetching gallery photos:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPhotos();
  }, []);

  const filteredPhotos = filter === 'All' 
    ? photos 
    : photos.filter(p => p.category === filter);

  return (
    <div className="bg-bgLight dark:bg-bgDark transition-colors duration-250 py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-accent font-body font-bold tracking-wider uppercase text-xs">
            Visual Impact
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold font-display text-textColor dark:text-white flex items-center justify-center gap-2">
            <ImageIcon className="text-[#EA580C]" />
            <span>Photo Gallery</span>
          </h1>
          <p className="text-textColor/80 dark:text-gray-305 font-body text-sm leading-relaxed">
            Moments of joy, active distributions, and local drive campaigns captured by our volunteers on the ground.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              className={`font-body text-xs font-bold px-5 py-2.5 rounded-full transition-all duration-200 border ${
                filter === cat.key
                  ? 'bg-accent border-accent text-white shadow-md'
                  : 'bg-white border-sky-100 text-textColor hover:bg-sky-50 dark:bg-slate-900 dark:border-slate-800 dark:text-gray-300 dark:hover:bg-slate-850'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-200 dark:bg-slate-800 rounded-2xl h-64 border border-sky-100 dark:border-slate-800" />
            ))}
          </div>
        ) : filteredPhotos.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-850 p-12 text-center text-gray-500 dark:text-gray-400 font-body rounded-2xl shadow-sm max-w-md mx-auto">
            📷 No photos uploaded in this category yet.
          </div>
        ) : (
          <motion.div 
            layout 
            className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6"
          >
            <AnimatePresence>
              {filteredPhotos.map((photo) => (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedPhoto(photo)}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-sm hover-lift border border-sky-100 dark:border-slate-800 break-inside-avoid bg-white dark:bg-slate-900"
                >
                  <img
                    src={photo.url.startsWith('/') ? `http://localhost:5000${photo.url}` : photo.url}
                    alt={photo.caption || 'NayePankh Drive'}
                    className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <span className="text-[10px] font-bold text-accent tracking-widest uppercase mb-1 font-body">
                      {photo.category}
                    </span>
                    <p className="text-xs font-semibold text-white font-body leading-snug">
                      {photo.caption || 'NayePankh Foundation Drive'}
                    </p>
                    <div className="absolute top-4 right-4 text-white/70 hover:text-white transition">
                      <Maximize2 size={16} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
              className="fixed inset-0 z-[999] bg-black/95 flex items-center justify-center p-4"
            >
              <button 
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition z-50"
              >
                <X size={24} />
              </button>
              
              <div className="relative max-w-4xl max-h-[85vh] overflow-hidden flex flex-col items-center">
                <img
                  src={selectedPhoto.url.startsWith('/') ? `http://localhost:5000${selectedPhoto.url}` : selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  className="max-w-full max-h-[75vh] object-contain rounded-xl"
                  onClick={(e) => e.stopPropagation()} // Stop closing when clicking image itself
                />
                <div className="mt-4 text-center text-white max-w-xl font-body" onClick={(e) => e.stopPropagation()}>
                  <span className="text-[10px] font-bold text-accent tracking-widest uppercase block mb-1">
                    {selectedPhoto.category}
                  </span>
                  <p className="text-sm font-semibold">{selectedPhoto.caption}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
