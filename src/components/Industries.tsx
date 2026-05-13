'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Factory, Droplets, HardHat, Zap, Container, Construction, Settings, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const sectors = [
  {
    name: 'MANUFACTURING',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=1000',
    span: 'lg:col-span-2 lg:row-span-1'
  },
  {
    name: 'ENERGY',
    image: 'https://images.unsplash.com/photo-1466611653911-95282fc3656b?auto=format&fit=crop&q=80&w=1000',
  },
  {
    name: 'OIL & GAS',
    image: 'https://images.unsplash.com/photo-1544061405-3e284000490b?auto=format&fit=crop&q=80&w=1000',
  },
  {
    name: 'INFRASTRUCTURE',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1000',
  },
  {
    name: 'STEEL CONSTRUCTION',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000',
  }
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-white text-[#000028]">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <span className="text-[13px] font-bold uppercase tracking-wider mb-4 block">INDUSTRIES</span>
          <h2 className="text-3xl md:text-5xl font-bold">Tailored intelligence for every vertical.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-rows-2 gap-4 h-[800px]">
          {sectors.map((sector, i) => (
            <motion.div
              key={sector.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "group relative overflow-hidden cursor-pointer",
                sector.span || ""
              )}
            >
              <img 
                src={sector.image} 
                alt={sector.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:translate-x-2 transition-transform duration-500">
                  {sector.name}
                </h3>
                <div className="flex items-center gap-2 text-white text-[15px] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  Read more <ArrowRight size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
