'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, ChevronLeft, ChevronRight, Pause } from 'lucide-react';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-content > *', {
        x: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-[#000028]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/caldim_hero.png" 
          alt="Industrial Automation"
          className="w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#000028] via-[#000028]/60 to-transparent" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl hero-content">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 mb-8"
          >
            <div className="w-6 h-6 border border-white/40 flex items-center justify-center">
               <div className="w-3 h-[1px] bg-white" />
            </div>
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-8">
            Caldim is automating engineering <br className="hidden lg:block" /> 
            workflows with <span className="text-primary">Smart Intelligence</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-12 leading-relaxed">
            From manual to unstoppable. Smart software that automates the way engineering teams 
            manage, track, and grow their industrial operations globally.
          </p>

          <div className="flex flex-wrap gap-4">
            <a 
              href="#digital" 
              className="px-10 py-4 bg-primary text-[#000028] font-bold text-[15px] hover:bg-primary-hover transition-colors inline-block"
            >
              Explore solutions
            </a>
            <a 
              href="#products" 
              className="px-10 py-4 border-2 border-white text-white font-bold text-[15px] hover:bg-white hover:text-[#000028] transition-all inline-block"
            >
              View products
            </a>
          </div>
        </div>
      </div>

      {/* Slider Controls (Siemens Style) */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-[90%] flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
            <ChevronLeft size={20} />
          </button>
        </div>

        <div className="flex items-center gap-3 bg-black/20 backdrop-blur-md px-6 py-3 rounded-full pointer-events-auto">
          <button className="text-white">
            <Pause size={16} fill="white" />
          </button>
          <div className="flex gap-2">
            <div className="w-12 h-1.5 bg-primary rounded-full" />
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
            <div className="w-1.5 h-1.5 bg-white/30 rounded-full" />
          </div>
        </div>

        <div className="flex items-center gap-4 pointer-events-auto">
          <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>


    </section>
  );
}

