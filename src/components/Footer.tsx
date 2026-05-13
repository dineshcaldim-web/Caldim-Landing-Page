'use client';

import React from 'react';
import { Globe, Mail, Link2, Play, User } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#000028] pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
          <div className="lg:col-span-1">
            <span className="text-[24px] font-black tracking-widest text-white uppercase mb-8 block">
              CALDIM
            </span>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-white/60 text-[14px]">
                <Mail size={16} className="text-primary" />
                <a href="mailto:salesandsupport@caldimengg.com" className="hover:text-primary transition-colors">salesandsupport@caldimengg.com</a>
              </div>
              <div className="flex items-center gap-3 text-white/60 text-[14px]">
                <Globe size={16} className="text-primary" />
                <span>+91 99529 68294</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 text-[14px]">
                <Globe size={16} className="text-primary" />
                <span>Chennai, Tamil Nadu</span>
              </div>
            </div>
            <div className="flex gap-4">
              {[Link2, Mail, Globe, Play, User].map((Icon, i) => (
                <a key={i} href="#" className="text-white/60 hover:text-primary transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-[15px] mb-8">Offerings</h4>
            <ul className="space-y-4">
              {[
                { name: 'MISC', id: 'steel-estimation' },
                { name: 'CALBUY', id: 'procurement' },
                { name: 'CALTRACK', id: 'production-tracking' },
                { name: 'CALTIMS', id: 'timesheet-attendance' },
                { name: 'CALRIMS', id: 'recruitment' },
                { name: 'PM', id: 'project-management' },
                { name: 'ASSET', id: 'asset-management' }
              ].map(item => (
                <li key={item.id}>
                  <Link href={`/products/${item.id}`} className="text-white/60 text-[14px] hover:text-primary transition-colors">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-[15px] mb-8">About us</h4>
            <ul className="space-y-4">
              {[
                { name: 'Contact us', href: '/#contact' },
                { name: 'Solutions', href: '/#digital' },
                { name: 'Industries', href: '/#industries' },
                { name: 'About', href: '/#about' }
              ].map(item => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/60 text-[14px] hover:text-primary transition-colors">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-white/40 text-[13px]">
            <a href="#" className="hover:text-white transition-colors">© Caldim 2026</a>
            <a href="#" className="hover:text-white transition-colors">Corporate Information</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Notice</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Notice</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Digital ID</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
