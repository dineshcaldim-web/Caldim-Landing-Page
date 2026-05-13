'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const announcements = [
  { text: "Join Caldim at NASCC: The Steel Conference 2026", link: "#" },
  { text: "New: CALQUAL Quality Assurance Module is now live", link: "#products" },
  { text: "Caldim reaches 500+ global industrial implementations", link: "#" }
];

export default function AnnouncementSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % announcements.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-primary text-[#000028] py-2 px-6 lg:px-12 relative overflow-hidden hidden md:block">
      <div className="container mx-auto flex items-center justify-center">
        <div className="relative h-6 w-full max-w-2xl flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex items-center gap-3"
            >
              <span className="text-[12px] font-black uppercase tracking-widest text-center">
                {announcements[index].text}
              </span>
              <ExternalLink size={12} className="text-[#000028]/60" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute right-12 flex items-center gap-4">
          <button 
            onClick={() => setIndex((prev) => (prev - 1 + announcements.length) % announcements.length)}
            className="hover:opacity-50 transition-opacity"
          >
            <ChevronLeft size={14} />
          </button>
          <div className="w-[1px] h-3 bg-[#000028]/20" />
          <button 
            onClick={() => setIndex((prev) => (prev + 1) % announcements.length)}
            className="hover:opacity-50 transition-opacity"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
