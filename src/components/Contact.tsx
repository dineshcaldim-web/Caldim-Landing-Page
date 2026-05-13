'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Phone, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 bg-[#000028] text-white overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/3" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[1px] bg-primary" />
              <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-primary">CONTACT</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-[1.1]">
              Let's talk about your <span className="text-primary">digital</span> transformation
            </h2>
            
            <p className="text-xl text-white/60 mb-12 leading-relaxed max-w-xl">
              Our experts are ready to help you navigate the complexities of industrial 
              automation and digital intelligence.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { title: 'Global Presence', content: 'Our teams operate globally, providing local support with global expertise.' },
                { title: 'Technical Support', content: '24/7 dedicated support for your mission-critical operations.' }
              ].map((item, i) => (
                <div key={i} className="group p-8 bg-white/5 border border-white/10 hover:border-primary/20 transition-all">
                  <h4 className="text-[16px] font-bold mb-4 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {item.title}
                  </h4>
                  <p className="text-white/40 text-[14px] leading-relaxed">{item.content}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Form Glass Card */}
            <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-none" />
            <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 p-10 lg:p-16">
              <form className="space-y-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-3 group">
                    <label className="text-[11px] font-black uppercase text-white/40 tracking-widest group-focus-within:text-primary transition-colors">First Name*</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-white/20 py-2 outline-none text-white font-medium focus:border-primary transition-colors"
                      required
                    />
                  </div>
                  <div className="space-y-3 group">
                    <label className="text-[11px] font-black uppercase text-white/40 tracking-widest group-focus-within:text-primary transition-colors">Last Name*</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-white/20 py-2 outline-none text-white font-medium focus:border-primary transition-colors"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-3 group">
                  <label className="text-[11px] font-black uppercase text-white/40 tracking-widest group-focus-within:text-primary transition-colors">Work Email*</label>
                  <input 
                    type="email" 
                    className="w-full bg-transparent border-b border-white/20 py-2 outline-none text-white font-medium focus:border-primary transition-colors"
                    required
                  />
                </div>

                <div className="space-y-3 group">
                  <label className="text-[11px] font-black uppercase text-white/40 tracking-widest group-focus-within:text-primary transition-colors">Company*</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-white/20 py-2 outline-none text-white font-medium focus:border-primary transition-colors"
                    required
                  />
                </div>

                <div className="space-y-3 group">
                  <label className="text-[11px] font-black uppercase text-white/40 tracking-widest group-focus-within:text-primary transition-colors">Message</label>
                  <textarea 
                    rows={2}
                    className="w-full bg-transparent border-b border-white/20 py-2 outline-none text-white font-medium resize-none focus:border-primary transition-colors"
                  />
                </div>

                <button className="w-full py-5 bg-primary text-[#000028] font-bold text-[15px] hover:bg-white hover:text-[#000028] transition-all flex items-center justify-center gap-3 group uppercase tracking-widest">
                  Send inquiry <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
