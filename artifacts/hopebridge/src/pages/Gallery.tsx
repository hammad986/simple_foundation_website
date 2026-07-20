import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/layout/PageTransition';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Play, X } from 'lucide-react';

const categories = ['All', 'Education', 'Healthcare', 'Environment', 'Events'];

const galleryItems = [
  { id: 1, type: 'image', category: 'Events', src: '/gallery-1.jpg', title: 'Annual Gala 2024' },
  { id: 2, type: 'image', category: 'Healthcare', src: '/gallery-2.jpg', title: 'Medical Camp' },
  { id: 3, type: 'image', category: 'Education', src: '/gallery-3.jpg', title: 'School Supplies' },
  { id: 4, type: 'image', category: 'Environment', src: '/project-environment.jpg', title: 'Tree Plantation' },
  { id: 5, type: 'video', category: 'Events', src: '/volunteer-hero.jpg', title: 'Volunteer Day' },
  { id: 6, type: 'image', category: 'Education', src: '/project-education.jpg', title: 'Rural School' },
  { id: 7, type: 'image', category: 'Healthcare', src: '/project-health.jpg', title: 'Mobile Clinic' },
  { id: 8, type: 'image', category: 'Empowerment', src: '/project-women.jpg', title: 'Skill Workshop' },
  { id: 9, type: 'image', category: 'Events', src: '/blog-1.jpg', title: 'Community Meet' },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const filteredItems = galleryItems.filter(item => 
    activeTab === 'All' || item.category === activeTab
  );

  return (
    <PageTransition>
      <section className="pt-32 pb-16 bg-slate-50 dark:bg-slate-900/30">
        <div className="container px-4 md:px-6">
          <Breadcrumbs items={[{ label: 'Gallery' }]} />
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-foreground font-poppins tracking-tight">Impact in Pictures</h1>
          
          <div className="flex gap-2 overflow-x-auto pb-4 mt-12 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  activeTab === cat 
                    ? 'bg-primary text-white shadow-md' 
                    : 'bg-white dark:bg-slate-800 text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background min-h-screen">
        <div className="container px-4 md:px-6">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            <AnimatePresence>
              {filteredItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="break-inside-avoid relative group rounded-[24px] overflow-hidden cursor-pointer"
                  onClick={() => setSelectedItem(item)}
                >
                  <img src={item.src} alt={item.title} className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
                  
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-primary font-bold text-xs uppercase tracking-wider mb-1">{item.category}</span>
                    <h4 className="text-white font-bold text-xl">{item.title}</h4>
                  </div>

                  {item.type === 'video' && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white border border-white/40">
                      <Play className="w-8 h-8 ml-1" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedItem(null)}
          >
            <button className="absolute top-6 right-6 text-white/70 hover:text-white p-2">
              <X className="w-8 h-8" />
            </button>
            
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-6xl w-full max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedItem.src} alt={selectedItem.title} className="w-full h-full object-contain rounded-lg" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white text-2xl font-bold font-poppins">{selectedItem.title}</h3>
                <p className="text-white/70">{selectedItem.category}</p>
              </div>
              {selectedItem.type === 'video' && (
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-primary/90 rounded-full flex items-center justify-center text-white shadow-[0_0_40px_rgba(15,118,110,0.8)] cursor-pointer hover:scale-110 transition-transform">
                   <Play className="w-10 h-10 ml-2" />
                 </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
