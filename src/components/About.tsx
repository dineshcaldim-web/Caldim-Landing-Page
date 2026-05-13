'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white text-[#000028]">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl">
          <span className="text-[13px] font-bold uppercase tracking-wider mb-4 block text-[#000028]/60">COMPANY PROFILE</span>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-12 leading-tight">
            Pioneering the Future of Industrial Excellence since 1998
          </h2>

          <div className="grid md:grid-cols-2 gap-20">
            <p className="text-xl text-[#000028]/80 leading-relaxed">
              Caldim Products is a global leader in industrial intelligence and asset management. 
              We specialize in creating digital-first solutions for heavy industries, 
              combining decades of engineering expertise with cutting-edge 
              data processing capabilities.
            </p>
            <p className="text-lg text-[#000028]/60 leading-relaxed">
              Our mission is to empower global industries with intelligence that drives 
              efficiency and sustainability. We envision a world where industrial 
              operations are autonomous, intelligent, and perfectly optimized 
              for the challenges of tomorrow.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-20 border-t border-[#000028]/10 pt-12">
            {[
              { label: 'Founded', value: '1998' },
              { label: 'Global Projects', value: '1,200+' },
              { label: 'Experts', value: '450+' },
              { label: 'Patents', value: '85' }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-black mb-2">{stat.value}</div>
                <div className="text-[13px] font-bold uppercase tracking-wider text-[#000028]/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
