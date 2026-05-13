'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Activity, BarChart, Shield, ArrowRight } from 'lucide-react';

export default function DigitalPlatform() {
  return (
    <section id="digital" className="py-24 bg-[#000028] text-white overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="z-10"
          >
            <span className="text-[13px] font-bold text-primary uppercase tracking-wider mb-4 block">DIGITAL TRANSFORMATION</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              A Unified Industrial Ecosystem for Total Control
            </h2>
            <p className="text-lg text-white/70 mb-10 leading-relaxed">
              Caldim Products delivers a suite of integrated modules designed to digitize every 
              facet of industrial operations—from the precision of steel estimation to the 
              agility of global supply chain management.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {[
                { 
                  title: 'Industrial Precision', 
                  desc: 'Specialized steel estimation and production tracking (MISC & CalTrack).' 
                },
                { 
                  title: 'Operational Agility', 
                  desc: 'End-to-end procurement and project lifecycle management (CALBUY & PM).' 
                },
                { 
                  title: 'Asset Intelligence', 
                  desc: 'Real-time asset monitoring and predictive maintenance (ASSET).' 
                },
                { 
                  title: 'Workforce Efficiency', 
                  desc: 'Advanced recruitment and time-tracking systems (CALRIMS & CALTIMS).' 
                }
              ].map((item, i) => (
                <div key={i} className="group flex flex-col gap-3 border-l-2 border-white/10 hover:border-primary pl-6 transition-colors">
                  <h4 className="text-lg font-bold group-hover:text-primary transition-colors">{item.title}</h4>
                  <p className="text-white/50 text-[14px] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <button className="mt-12 flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all group">
              Explore the platform <ArrowRight size={20} />
            </button>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square max-w-lg mx-auto"
            >
              {/* Technical Visual */}
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
              <div className="relative z-10 w-full h-full border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm p-1">
                 <img 
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000" 
                    alt="Digital Security"
                    className="w-full h-full object-cover rounded-2xl opacity-80"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#000028] via-transparent to-transparent" />
                 
                 <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex items-center gap-3 mb-4">
                       <div className="w-10 h-10 rounded bg-primary flex items-center justify-center text-[#000028]">
                          <Shield size={20} />
                       </div>
                       <div className="text-sm font-bold">Secure Industrial Edge</div>
                    </div>
                    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                       <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: '85%' }}
                          transition={{ duration: 2 }}
                          className="h-full bg-primary"
                       />
                    </div>
                 </div>
              </div>

              {/* Floating Data Points */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-10 -right-10 p-6 bg-white shadow-2xl rounded-xl text-[#000028]"
              >
                <div className="text-[10px] font-bold text-black/40 mb-1 uppercase">Process Efficiency</div>
                <div className="text-2xl font-black text-primary">+45.2%</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
