'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, X, Heart, ShoppingCart, Check } from 'lucide-react';
import Link from 'next/link';
import { products } from '@/constants/products';
import { cn } from '@/lib/utils';

const ProductCard = ({ product, i }: { product: any, i: number }) => {
  const [added, setAdded] = React.useState(false);
  const [liked, setLiked] = React.useState(false);

  const handleAddToCart = () => {
    if (added) return;
    setAdded(true);
    window.dispatchEvent(new CustomEvent('cart-updated', { detail: { productId: product.id } }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1 }}
      className={cn(
        "group flex flex-col bg-white shadow-sm hover:shadow-xl transition-all duration-500",
        i === 6 ? "md:col-span-2 lg:flex-row" : ""
      )}
    >
      <div className={cn(
        "relative overflow-hidden",
        i === 6 ? "w-full lg:w-1/2 aspect-[16/9] lg:aspect-auto" : "aspect-[16/9]"
      )}>
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute top-6 left-6 bg-[#000028]/80 backdrop-blur-md px-4 py-2 flex items-center gap-2 rounded-full border border-white/20">
           <div className="w-3 h-3 flex items-center justify-center">
              <X size={10} className="text-white" />
           </div>
           <span className="text-[11px] font-bold text-white uppercase tracking-tighter">{product.tag}</span>
        </div>
      </div>
      
      <div className={cn(
        "p-10 flex flex-col flex-grow",
        i === 6 ? "lg:justify-center lg:p-16" : ""
      )}>
        <div className="flex items-center gap-3 mb-4">
          <h3 className="text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors">
            {product.title}
          </h3>
          <span className="text-[14px] font-black text-primary/40 uppercase font-sans">
            {product.shortTitle}
          </span>
        </div>
        <p className="text-[16px] text-[#000028]/70 leading-relaxed mb-8 flex-grow max-w-xl">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <Link href={`/products/${product.id}`} className="flex items-center gap-2 text-[15px] font-bold group/link">
            Learn more
            <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
          </Link>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLiked(!liked)}
              className={cn("p-2 transition-colors", liked ? "text-red-500" : "text-[#000028]/40 hover:text-red-500")}
            >
              <Heart size={20} fill={liked ? "currentColor" : "none"} />
            </button>
            <button 
              onClick={handleAddToCart}
              className={cn(
                "px-4 py-2 text-[13px] font-bold transition-all flex items-center gap-2 min-w-[120px] justify-center",
                added 
                  ? "bg-primary text-[#000028]" 
                  : "bg-[#000028] text-white hover:bg-primary hover:text-[#000028]"
              )}
            >
              {added ? (
                <>
                  <Check size={16} />
                  Added!
                </>
              ) : (
                <>
                  <ShoppingCart size={16} />
                  Add to cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Services() {
  return (
    <section id="products" className="py-24 bg-[#f2f5f7] text-[#000028]">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-16 max-w-3xl">
          <span className="text-[13px] font-bold uppercase tracking-wider mb-4 block">MARKETPLACE</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Tell us what you need and we'll show you the perfect solution.</h2>
          <p className="text-lg text-[#000028]/70 mb-10 leading-relaxed">
            Explore our comprehensive suite of industrial intelligence tools designed to automate 
            your workflows, optimize your production, and scale your operations.
          </p>
          <button className="px-8 py-3 border-2 border-[#000028] text-[#000028] font-bold text-[15px] hover:bg-[#000028] hover:text-white transition-all">
            Go to marketplace
          </button>
        </div>

        {/* Marketplace Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.slice(0, 6).map((product, i) => (
            <ProductCard key={product.id} product={product} i={i} />
          ))}
        </div>

        {/* Row 4: 1 centered product */}
        <div className="mt-8 flex justify-center">
          <div className="w-full md:w-1/2">
            {products.slice(6, 7).map((product, i) => (
              <ProductCard key={product.id} product={product} i={6} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
