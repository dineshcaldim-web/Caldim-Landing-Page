'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Globe, User, ChevronDown, ShoppingCart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { products } from '@/constants/products';
import { cn } from '@/lib/utils';
import AnnouncementSlider from './AnnouncementSlider';

const navLinks = [
  { name: 'Products & services', href: '/#products' },
  { name: 'Solutions', href: '/#digital' },
  { name: 'Industries', href: '/#industries' },
  { name: 'About', href: '/#about' },
  { name: 'Contact', href: '/#contact' },
];

const topLinks = [
  { name: 'India | EN', icon: <Globe size={14} />, href: '#' },
  { name: 'Support & community', icon: null, href: '#', hasDropdown: true },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const cartProducts = products.filter(p => cartItems.includes(p.id));
  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    const handleCartUpdate = (e: any) => {
      const productId = e.detail?.productId;
      if (productId && !cartItems.includes(productId)) {
        setCartItems(prev => [...prev, productId]);
        setCartCount(prev => prev + 1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('cart-updated', handleCartUpdate);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('cart-updated', handleCartUpdate);
    };
  }, [cartItems]);

  return (
    <>
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled ? 'bg-[#000028]/95 backdrop-blur-md shadow-2xl' : 'bg-[#000028]'
      )}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      {/* Top Utility Bar */}
      <div className="hidden lg:block border-b border-white/10 bg-[#000028]/50 backdrop-blur-sm">
        <div className="container mx-auto px-12 flex justify-end items-center py-2.5">
          
          <div className="flex items-center gap-6 text-[12px] font-bold text-white/60">
            <div className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer">
              <Globe size={12} />
              India | EN
            </div>
            <div className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer">
              Support & community
              <ChevronDown size={10} />
            </div>
            <div className="w-[1px] h-3 bg-white/20" />
            <button 
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-2 hover:text-primary transition-colors relative"
            >
              <ShoppingCart size={14} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-[#000028] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container mx-auto px-6 lg:px-12 py-5 lg:py-6 flex items-center justify-between">
        {/* Logo & Back Arrow */}
        <div className="flex items-center gap-4">
          {!isHomePage && (
            <Link 
              href="/" 
              className="text-white hover:text-primary transition-colors p-2 -ml-2"
              title="Back to home"
            >
              <ArrowLeft size={24} />
            </Link>
          )}
          <Link href="/" className="flex items-center">
            <span className="text-[26px] font-black tracking-widest text-white uppercase font-sans">
              CALDIM
            </span>
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <div 
              key={link.name}
              onMouseEnter={() => {
                if (link.name === 'Products & services') setActiveDropdown('products');
                else if (link.name === 'Solutions') setActiveDropdown('solutions');
                else if (link.name === 'Industries') setActiveDropdown('industries');
                else if (link.name === 'About') setActiveDropdown('about');
                else setActiveDropdown(null);
              }}
              className="relative py-2"
            >
              <Link
                href={link.href}
                className="text-[15px] font-medium text-white/90 hover:text-primary transition-colors flex items-center gap-1"
              >
                {link.name}
                {(link.name !== 'Contact') && <ChevronDown size={12} className={cn("transition-transform", activeDropdown?.includes(link.name.toLowerCase().split(' ')[0]) ? "rotate-180" : "")} />}
              </Link>
            </div>
          ))}
        </div>

        {/* Search & Mobile Toggle */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setSearchOpen(true)}
            className="text-white hover:text-primary transition-colors flex items-center"
          >
            <Search size={22} />
            <span className="hidden lg:inline ml-2 text-[15px] font-medium">Search</span>
          </button>
          
          <button 
            className="lg:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Megamenus */}
      <AnimatePresence mode="wait">
        {activeDropdown === 'products' && (
          <motion.div
            key="products-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-[#000028]/10 py-12 hidden lg:block"
          >
            <div className="container mx-auto px-12">
              <div className="grid grid-cols-4 gap-12">
                <div className="col-span-1 border-r border-[#000028]/10 pr-12">
                  <h4 className="text-[13px] font-bold text-[#000028]/40 uppercase tracking-widest mb-8">Offerings</h4>
                  <p className="text-[#000028] text-lg font-bold leading-relaxed">
                    Explore our comprehensive industrial intelligence suite.
                  </p>
                </div>
                <div className="col-span-3 grid grid-cols-3 gap-y-8 gap-x-12">
                  {products.map((product) => (
                    <Link 
                      key={product.id} 
                      href={`/products/${product.id}`}
                      className="group flex flex-col"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <span className="text-[15px] font-bold text-[#000028] group-hover:text-primary transition-colors mb-1 uppercase tracking-tighter">
                        {product.title}
                      </span>
                      <span className="text-[13px] text-[#000028]/60 line-clamp-1">
                        {product.description}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeDropdown === 'solutions' && (
          <motion.div
            key="solutions-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-[#000028]/10 py-12 hidden lg:block"
          >
            <div className="container mx-auto px-12">
              <div className="grid grid-cols-4 gap-12">
                <div className="col-span-1 border-r border-[#000028]/10 pr-12">
                  <h4 className="text-[13px] font-bold text-[#000028]/40 uppercase tracking-widest mb-8">Solutions</h4>
                  <p className="text-[#000028] text-lg font-bold leading-relaxed">
                    Digital transformation strategies for modern industry.
                  </p>
                </div>
                <div className="col-span-3 grid grid-cols-3 gap-y-8 gap-x-12">
                  {[
                    { name: 'Industrial Digitalization', desc: 'End-to-end digital transformation' },
                    { name: 'Supply Chain Optimization', desc: 'Resilient and agile supply chains' },
                    { name: 'Project Intelligence', desc: 'Data-driven project management' },
                    { name: 'Predictive Maintenance', desc: 'Minimize downtime with AI' },
                    { name: 'Sustainability', desc: 'Green manufacturing solutions' }
                  ].map((item) => (
                    <Link key={item.name} href="/#digital" className="group flex flex-col" onClick={() => setActiveDropdown(null)}>
                      <span className="text-[15px] font-bold text-[#000028] group-hover:text-primary transition-colors mb-1 uppercase tracking-tighter">
                        {item.name}
                      </span>
                      <span className="text-[13px] text-[#000028]/60">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeDropdown === 'industries' && (
          <motion.div
            key="industries-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-[#000028]/10 py-12 hidden lg:block"
          >
            <div className="container mx-auto px-12">
              <div className="grid grid-cols-4 gap-12">
                <div className="col-span-1 border-r border-[#000028]/10 pr-12">
                  <h4 className="text-[13px] font-bold text-[#000028]/40 uppercase tracking-widest mb-8">Sectors</h4>
                  <p className="text-[#000028] text-2xl font-bold leading-tight">
                    Tailored intelligence for every vertical.
                  </p>
                </div>
                <div className="col-span-3 grid grid-cols-2 gap-y-12 gap-x-12">
                  {[
                    { name: 'MANUFACTURING', desc: 'Advanced solutions for manufacturing' },
                    { name: 'ENERGY', desc: 'Advanced solutions for energy' },
                    { name: 'OIL & GAS', desc: 'Advanced solutions for oil & gas' },
                    { name: 'INFRASTRUCTURE', desc: 'Advanced solutions for infrastructure' },
                    { name: 'STEEL CONSTRUCTION', desc: 'Advanced solutions for steel construction' }
                  ].map((item) => (
                    <Link key={item.name} href="/#industries" className="group flex flex-col" onClick={() => setActiveDropdown(null)}>
                      <span className="text-[15px] font-black text-[#000028] group-hover:text-primary transition-colors mb-2 uppercase tracking-tight">
                        {item.name}
                      </span>
                      <span className="text-[14px] text-[#000028]/60">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeDropdown === 'about' && (
          <motion.div
            key="about-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-[#000028]/10 py-12 hidden lg:block"
          >
            <div className="container mx-auto px-12">
              <div className="grid grid-cols-4 gap-12">
                <div className="col-span-1 border-r border-[#000028]/10 pr-12">
                  <h4 className="text-[13px] font-bold text-[#000028]/40 uppercase tracking-widest mb-8">Company</h4>
                  <p className="text-[#000028] text-lg font-bold leading-relaxed">
                    Shaping the future of industrial technology.
                  </p>
                </div>
                <div className="col-span-3 grid grid-cols-3 gap-y-8 gap-x-12">
                  {[
                    { name: 'Our Story', desc: 'The history and vision of Caldim' },
                    { name: 'Leadership', desc: 'Meet our executive team' },
                    { name: 'Careers', desc: 'Join the industrial revolution' },
                    { name: 'Events', desc: 'Where to meet us' }
                  ].map((item) => (
                    <Link key={item.name} href="/#about" className="group flex flex-col" onClick={() => setActiveDropdown(null)}>
                      <span className="text-[15px] font-bold text-[#000028] group-hover:text-primary transition-colors mb-1 uppercase tracking-tighter">
                        {item.name}
                      </span>
                      <span className="text-[13px] text-[#000028]/60">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 top-[70px] bg-[#000028] z-40 lg:hidden overflow-y-auto"
          >
            <div className="p-8 flex flex-col gap-8">
              {navLinks.map((link) => (
                <div key={link.name} className="flex flex-col gap-4">
                  <Link 
                    href={link.href} 
                    className="text-2xl font-bold text-white border-b border-white/10 pb-4 flex justify-between items-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                    {link.name === 'Products & services' && <ChevronDown size={20} />}
                  </Link>
                  {link.name === 'Products & services' && (
                    <div className="flex flex-col gap-4 pl-4 border-l border-white/10">
                      {products.map(p => (
                        <Link 
                          key={p.id} 
                          href={`/products/${p.id}`} 
                          className="text-white/60 hover:text-white"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {p.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-4 pt-4">
                <a href="#" className="flex items-center gap-3 text-lg text-white/70">
                  <Globe size={20} /> India | EN
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>

    {/* Search Overlay */}
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-[#000028] flex flex-col pt-32 px-6 lg:px-12"
        >
          <button 
            onClick={() => {
              setSearchOpen(false);
              setSearchQuery('');
            }}
            className="absolute top-8 right-8 lg:right-12 text-white/60 hover:text-white transition-colors"
          >
            <X size={32} />
          </button>

          <div className="container mx-auto max-w-4xl">
            <div className="relative mb-12">
              <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-white/40" size={32} />
              <input 
                autoFocus
                type="text"
                placeholder="Search products, solutions, industries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-b-2 border-white/10 pb-6 pl-12 text-3xl md:text-5xl font-bold text-white placeholder:text-white/10 focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
              {searchQuery.length > 0 ? (
                filteredProducts.length > 0 ? (
                  filteredProducts.map(product => (
                    <Link 
                      key={product.id}
                      href={`/products/${product.id}`}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="group p-6 border border-white/5 hover:border-primary/20 bg-white/5 hover:bg-white/10 transition-all"
                    >
                      <h4 className="text-[14px] font-bold text-primary mb-2 uppercase tracking-widest">{product.category}</h4>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{product.title}</h3>
                      <p className="text-white/60 text-[14px] line-clamp-2">{product.description}</p>
                    </Link>
                  ))
                ) : (
                  <p className="text-white/40 text-xl italic">No results found for "{searchQuery}"</p>
                )
              ) : (
                <div className="col-span-2">
                  <h4 className="text-[13px] font-bold text-white/40 uppercase tracking-widest mb-6">Popular Searches</h4>
                  <div className="flex flex-wrap gap-3">
                    {['CALBUY', 'PM', 'ASSET', 'CALTIMS', 'CALRIMS', 'CalTrack', 'MISC (Steel Estimation)'].map(term => (
                      <button 
                        key={term}
                        onClick={() => {
                          const query = term.includes('MISC') ? 'MISC' : term;
                          setSearchQuery(query);
                        }}
                        className="px-4 py-2 rounded-full border border-white/10 text-white/60 hover:border-primary hover:text-white transition-all text-[14px]"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>

    {/* Cart Overlay */}
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          className="fixed inset-y-0 right-0 z-[100] w-full lg:w-[450px] bg-[#000028] shadow-2xl border-l border-white/10 flex flex-col"
        >
          <div className="p-8 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingCart className="text-primary" size={24} />
              <h2 className="text-xl font-bold text-white uppercase tracking-widest">Industrial Cart</h2>
            </div>
            <button 
              onClick={() => setCartOpen(false)}
              className="text-white/60 hover:text-white transition-colors"
            >
              <X size={28} />
            </button>
          </div>

          <div className="flex-grow overflow-y-auto p-8 space-y-8">
            {cartProducts.length > 0 ? (
              cartProducts.map(product => (
                <div key={product.id} className="group relative flex gap-6 p-4 bg-white/5 border border-white/10 hover:border-primary/20 transition-all">
                  <div className="w-20 h-20 bg-[#000028] overflow-hidden">
                    <img src={product.image} alt={product.title} className="w-full h-full object-cover opacity-60" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-[11px] font-bold text-primary uppercase tracking-widest mb-1">{product.category}</h4>
                    <h3 className="text-[16px] font-bold text-white mb-2">{product.title}</h3>
                    <div className="flex items-center gap-4">
                       <Link 
                        href={`/products/${product.id}`}
                        onClick={() => setCartOpen(false)}
                        className="text-[12px] text-white/40 hover:text-white underline transition-colors"
                       >
                        View Details
                       </Link>
                       <button 
                        onClick={() => {
                          setCartItems(prev => prev.filter(id => id !== product.id));
                          setCartCount(prev => prev - 1);
                        }}
                        className="text-[12px] text-red-500/60 hover:text-red-500 transition-colors"
                       >
                        Remove
                       </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6">
                  <ShoppingCart size={32} className="text-white/20" />
                </div>
                <h3 className="text-white font-bold mb-2">Your cart is empty</h3>
                <p className="text-white/40 text-[14px]">Explore our solutions to begin your digital transformation.</p>
                <button 
                  onClick={() => {
                    setCartOpen(false);
                    const el = document.getElementById('products');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-8 px-6 py-2 border border-primary text-primary font-bold text-[13px] hover:bg-primary hover:text-[#000028] transition-all"
                >
                  Browse Products
                </button>
              </div>
            )}
          </div>

          {cartProducts.length > 0 && (
            <div className="p-8 bg-white/5 border-t border-white/10">
              <div className="flex items-center justify-between mb-8">
                <span className="text-white/60 text-[14px]">Total Solutions</span>
                <span className="text-white font-bold text-xl">{cartProducts.length}</span>
              </div>
              <Link 
                href="/#contact"
                onClick={() => setCartOpen(false)}
                className="block w-full py-4 bg-primary text-[#000028] font-bold text-center text-[15px] hover:bg-primary/90 transition-colors uppercase tracking-widest"
              >
                Request Quotation
              </Link>
              <p className="text-center text-[11px] text-white/40 mt-4">
                Professional engineering consultation included.
              </p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
