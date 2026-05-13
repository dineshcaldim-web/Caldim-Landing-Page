'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Shield, Zap, Globe, Cpu } from 'lucide-react';

const stats = [
  { label: 'Global Projects', value: '100+', sub: 'Industrial execution' },
  { label: 'Data Points', value: '1B+', sub: 'Real-time telemetry' },
  { label: 'Efficiency', value: '45%', sub: 'Avg. optimization' },
  { label: 'Uptime', value: '99.9%', sub: 'Platform stability' }
];

export default function WhyCaldim() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section className="py-32 relative bg-primary/5 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-primary font-mono text-sm tracking-[0.3em] uppercase mb-4">Why CALDIM</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Driving the Next Industrial <span className="text-gradient">Revolution</span>
            </h2>
            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
              We don&apos;t just provide software; we engineer intelligence. Our systems are built 
              to withstand the rigors of industrial environments while delivering the 
              sophistication of Silicon Valley tech.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-primary text-xs font-mono uppercase tracking-widest mb-1">{stat.label}</div>
                  <div className="text-slate-500 text-[10px]">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="relative">
            <motion.div 
              style={{ y }}
              className="grid grid-cols-1 gap-6"
            >
              {[
                { title: 'Enterprise Automation', icon: Zap, text: 'Streamline workflows with AI-orchestrated process management.' },
                { title: 'Global Standards', icon: Globe, text: 'Compliant with ISO, NIST, and international industrial protocols.' },
                { title: 'Asset Intelligence', icon: Cpu, text: 'Turn passive hardware into active, data-generating nodes.' },
                { title: 'Advanced Security', icon: Shield, text: 'Military-grade encryption for critical infrastructure data.' }
              ].map((item, i) => (
                <div key={i} className="glass p-6 rounded-2xl flex items-center gap-6 group hover:border-primary/50 transition-colors">
                  <div className="w-14 h-14 rounded-xl bg-background border border-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </motion.div>
            
            {/* Background elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] opacity-20 pointer-events-none">
              <div className="w-full h-full border border-primary/10 rounded-full animate-[spin_60s_linear_infinite]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
