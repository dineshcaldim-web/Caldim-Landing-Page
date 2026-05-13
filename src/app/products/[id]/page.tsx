'use client';

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { products } from '@/constants/products';
import { ArrowRight, CheckCircle2, Shield, Zap, Globe, Cpu, Home as HomeIcon, Play, Heart, ShoppingCart, Check } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function ProductDetail() {
  const params = useParams();
  const product = products.find((p) => p.id === params.id);
  const [added, setAdded] = React.useState(false);
  const [liked, setLiked] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    if (added) return;
    setAdded(true);
    window.dispatchEvent(new CustomEvent('cart-updated', { detail: { productId: product.id } }));
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <main className="pt-20 bg-white text-[#000028]">
      {/* Product Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-[#000028]">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={product.image} 
            alt={product.title}
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000028] via-[#000028]/60 to-transparent" />
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            {/* Breadcrumb / Home Icon */}
            <div className="flex items-center gap-4 mb-8">
              <Link href="/" className="w-8 h-8 flex items-center justify-center border border-white/40 hover:bg-white/10 transition-colors">
                <HomeIcon size={16} className="text-white" />
              </Link>
              <div className="w-[1px] h-4 bg-white/20" />
              <span className="text-[11px] font-bold text-white/60 uppercase tracking-widest">
                Product Detail
              </span>
            </div>

            <span className="text-[13px] font-bold text-primary uppercase tracking-wider mb-6 block">
              {product.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-[1.1]">
              {product.title}
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-2xl leading-relaxed">
              {product.description}
            </p>
            <div className="flex flex-wrap gap-6 items-center">
              <button 
                onClick={handleAddToCart}
                className={cn(
                  "px-10 py-4 font-bold text-[15px] transition-all flex items-center gap-2 min-w-[180px] justify-center",
                  added 
                    ? "bg-white text-[#000028]" 
                    : "bg-primary text-[#000028] hover:bg-primary/90"
                )}
              >
                {added ? (
                  <>
                    <Check size={18} />
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingCart size={18} />
                    Add to cart
                  </>
                )}
              </button>
              <Link 
                href="/#contact"
                className="px-10 py-4 border-2 border-white text-white font-bold text-[15px] hover:bg-white hover:text-[#000028] transition-all text-center"
              >
                Request a consultation
              </Link>
              <button 
                onClick={() => setLiked(!liked)}
                className={cn(
                  "p-4 border-2 transition-all rounded-full group",
                  liked ? "bg-red-500 border-red-500 text-white" : "border-white/20 text-white hover:bg-red-500 hover:border-red-500"
                )}
              >
                <Heart size={20} className={cn(liked ? "fill-current" : "group-hover:fill-current")} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Secondary Nav (Siemens Style) */}
      <div className="sticky top-20 z-40 bg-[#f2f5f7] border-b border-[#000028]/10 shadow-sm">
        <div className="container mx-auto px-6 lg:px-12 h-14 flex items-center justify-between">
          <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
            {['Overview', 'Solutions', 'Buyer\'s guide', 'Resources'].map((item, i) => (
              <button 
                key={item} 
                className={`text-[13px] font-bold whitespace-nowrap px-1 h-14 border-b-2 transition-colors ${
                  i === 0 ? 'border-primary text-[#000028]' : 'border-transparent text-[#000028]/60 hover:text-[#000028]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <Link 
            href="/#contact" 
            className="hidden md:block px-5 py-1.5 bg-primary text-[#000028] font-bold text-[12px] hover:bg-primary/90 transition-colors uppercase tracking-wider text-center"
          >
            Request consultation
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-8 text-[#000028]">What is {product.title}?</h2>
              <div className="space-y-6 text-lg text-[#000028]/80 leading-relaxed mb-10">
                <p>{product.longDescription}</p>
                <ul className="space-y-4">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex gap-4 items-center text-[16px] font-medium">
                      <div className="w-2 h-2 bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link 
                href="/#contact"
                className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-[14px] hover:gap-3 transition-all"
              >
                Learn more <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-video bg-[#000028] shadow-2xl group overflow-hidden"
            >
              {product.video ? (
                <div className="relative w-full h-full">
                  <video 
                    id="product-video-main"
                    src={product.video}
                    poster={product.image}
                    controls={false}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  
                  {/* Custom Controls Overlay - Hidden when playing */}
                  {!isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 transition-all">
                      <button 
                        onClick={() => {
                          const v = document.getElementById('product-video-main') as HTMLVideoElement;
                          if (v.currentTime === 0) {
                            v.currentTime = v.duration / 2;
                          }
                          v.play();
                        }}
                        className="w-20 h-20 rounded-full bg-primary text-[#000028] flex items-center justify-center shadow-2xl transform transition-transform hover:scale-110"
                      >
                        <Play size={32} className="ml-1 fill-current" />
                      </button>
                    </div>
                  )}

                  {/* Pause Button - Only visible on hover when playing */}
                  {isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 bg-black/20 transition-opacity">
                      <button 
                        onClick={() => {
                          const v = document.getElementById('product-video-main') as HTMLVideoElement;
                          v.pause();
                        }}
                        className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center"
                      >
                        <div className="w-6 h-6 flex gap-1.5">
                          <div className="w-2 h-full bg-white" />
                          <div className="w-2 h-full bg-white" />
                        </div>
                      </button>
                    </div>
                  )}

                  {/* Interactive Progress Bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-2 bg-white/10 cursor-pointer group/progress"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = e.clientX - rect.left;
                      const percentage = x / rect.width;
                      const v = document.getElementById('product-video-main') as HTMLVideoElement;
                      v.currentTime = percentage * duration;
                    }}
                  >
                    <div 
                      className="h-full bg-primary transition-all duration-100" 
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                    />
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-xl opacity-0 group-hover/progress:opacity-100 transition-opacity"
                      style={{ left: `${(currentTime / duration) * 100}%` }}
                    />
                  </div>

                  <div className="absolute bottom-6 right-6 text-[12px] font-bold text-white tracking-widest bg-black/40 backdrop-blur-sm px-3 py-1">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </div>
                  <div className="absolute top-6 right-6 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold uppercase tracking-widest">
                    {product.title} X
                  </div>
                </div>
              ) : (
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technical Overview Section */}
      <section className="py-24 border-t border-[#000028]/10 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <h2 className="text-3xl font-bold">Driving Digital Success</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { title: 'Global Scalability', icon: Globe, text: 'Deploy across multiple facilities with unified control.' },
              { title: 'AI Integration', icon: Cpu, text: 'Leverage proprietary neural networks for optimization.' },
              { title: 'Secure by Design', icon: Shield, text: 'Enterprise-grade encryption for all data streams.' },
              { title: 'Operational Speed', icon: Zap, text: 'Real-time response to industrial anomalies.' }
            ].map((item, i) => (
              <div key={i} className="group">
                <div className="w-12 h-12 bg-[#f2f5f7] flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <item.icon size={24} />
                </div>
                <h4 className="text-lg font-bold mb-3">{item.title}</h4>
                <p className="text-[#000028]/60 text-[15px]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#000028] text-white">
        <div className="container mx-auto px-6 lg:px-12 text-center max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to transform your industrial operations?</h2>
          <p className="text-xl text-white/70 mb-12">
            Our experts will help you integrate {product.title} into your existing workflow for immediate impact.
          </p>
          <Link 
            href="/#contact"
            className="inline-block px-10 py-4 bg-primary text-[#000028] font-bold text-[16px] hover:bg-primary/90 transition-colors"
          >
            Book a Demo
          </Link>
        </div>
      </section>
    </main>
  );
}
