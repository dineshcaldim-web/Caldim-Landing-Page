'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'Smart Factory Alpha',
    category: 'Automation',
    image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=1000',
    stats: '30% Output Increase'
  },
  {
    title: 'DeepSea Energy Grid',
    category: 'Infrastructure',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1000',
    stats: 'Real-time Monitoring'
  },
  {
    title: 'Global Supply Nexus',
    category: 'Logistics',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000',
    stats: 'Zero Loss Tracking'
  },
  {
    title: 'Precision Metalwork',
    category: 'Manufacturing',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1000',
    stats: 'AI QC Implementation'
  }
];

export default function CaseStudies() {

  return (
    <section className="py-24 overflow-hidden bg-background">
      <div className="container mx-auto px-6 mb-16 flex justify-between items-end">
        <div>
          <div className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-4">Case Studies</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Project Showcase</h2>
        </div>
        <button className="hidden md:flex items-center gap-2 text-white hover:text-primary transition-colors font-bold">
          VIEW ALL PROJECTS <ArrowRight size={20} />
        </button>
      </div>

      <div className="flex gap-8 px-6 md:px-24 overflow-x-auto pb-12 no-scrollbar scroll-smooth">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex-shrink-0 w-80 md:w-[450px] group cursor-pointer"
          >
            <div className="relative h-64 md:h-[500px] rounded-3xl overflow-hidden mb-6">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute bottom-8 left-8 right-8 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="px-4 py-2 bg-primary text-background text-xs font-bold rounded-full w-fit mb-4">
                  {project.stats}
                </div>
                <button className="w-full py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-bold rounded-xl hover:bg-white hover:text-background transition-all">
                  VIEW CASE STUDY
                </button>
              </div>
            </div>
            
            <div className="flex justify-between items-start">
              <div>
                <div className="text-primary text-[10px] font-mono tracking-widest uppercase mb-1">{project.category}</div>
                <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
              </div>
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-primary group-hover:border-primary group-hover:text-background transition-all">
                <ArrowRight size={20} className="-rotate-45 group-hover:rotate-0 transition-transform" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
