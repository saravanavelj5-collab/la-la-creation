import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, User, Menu, X, LayoutDashboard, Sparkles, MapPin, Phone, Mail } from 'lucide-react';
import { Product, CartItem } from '../types';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: any) => void;
  cart: CartItem[];
  wishlist: Product[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectCategory: (cat: string) => void;
}

export default function Navbar({
  currentPage,
  setCurrentPage,
  cart,
  wishlist,
  searchQuery,
  setSearchQuery,
  onSelectCategory
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleNavClick = (page: any, category?: string) => {
    setMobileMenuOpen(false);
    if (category) {
      onSelectCategory(category);
    }
    setCurrentPage(page);
  };

  return (
    <>
      {/* Upper Announcement Ticker */}
      <div className="bg-brand-charcoal text-brand-cream text-[10px] tracking-[0.25em] uppercase py-2.5 px-4 text-center font-button font-medium relative z-50 flex items-center justify-center gap-2">
        <Sparkles size={11} className="text-[#C9A227] animate-pulse" />
        <span>Complimentary Express Shipping Across India on Orders Above ₹1,999</span>
      </div>

      {/* Main Luxury Header */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brand-border/60 transition-all duration-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-22">
            
            {/* Logo Grouping */}
            <div 
              className="cursor-pointer group select-none text-left" 
              onClick={() => handleNavClick('home')}
              id="brand-logo"
            >
              <h1 className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold tracking-[0.22em] uppercase text-brand-charcoal group-hover:text-brand-gold transition-colors duration-300">
                LA LA Creation
              </h1>
              <span className="block text-[8px] sm:text-[9px] tracking-[0.42em] uppercase text-gray-400 font-sans mt-0.5 group-hover:text-brand-charcoal transition-colors duration-300">
                Lifestyle & Design
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex space-x-9 text-[11px] font-button font-medium tracking-[0.2em] uppercase">
              <button 
                onClick={() => handleNavClick('home')} 
                className={`relative py-2 transition-colors duration-300 hover:text-brand-gold ${currentPage === 'home' ? 'text-brand-gold' : 'text-brand-charcoal'}`}
              >
                Home
                {currentPage === 'home' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold" />}
              </button>
              
              <button 
                onClick={() => handleNavClick('shop', 'all')} 
                className={`relative py-2 transition-colors duration-300 hover:text-brand-gold ${currentPage === 'shop' ? 'text-brand-gold' : 'text-brand-charcoal'}`}
              >
                Collections
                {currentPage === 'shop' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold" />}
              </button>

              <button 
                onClick={() => handleNavClick('shop', 'ethnic')} 
                className="py-2 text-brand-charcoal hover:text-brand-gold transition-colors duration-300"
              >
                Ethnic
              </button>

              <button 
                onClick={() => handleNavClick('shop', 'western')} 
                className="py-2 text-brand-charcoal hover:text-brand-gold transition-colors duration-300"
              >
                Western
              </button>

              <button 
                onClick={() => handleNavClick('about')} 
                className={`relative py-2 transition-colors duration-300 hover:text-brand-gold ${currentPage === 'about' ? 'text-brand-gold' : 'text-brand-charcoal'}`}
              >
                About
                {currentPage === 'about' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold" />}
              </button>

              <button 
                onClick={() => handleNavClick('contact')} 
                className={`relative py-2 transition-colors duration-300 hover:text-brand-gold ${currentPage === 'contact' ? 'text-brand-gold' : 'text-brand-charcoal'}`}
              >
                Contact
                {currentPage === 'contact' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold" />}
              </button>
            </div>

            {/* Utility Icons Bar */}
            <div className="flex items-center space-x-4 sm:space-x-6">
              
              {/* Search Toggle */}
              <button 
                onClick={() => setSearchOpen(!searchOpen)} 
                className={`p-1.5 rounded-full transition-colors ${searchOpen ? 'text-brand-gold' : 'text-brand-charcoal hover:text-brand-gold'}`}
                title="Search Products"
              >
                <Search size={19} strokeWidth={1.5} />
              </button>

              {/* Wishlist Link */}
              <button 
                onClick={() => handleNavClick('wishlist')} 
                className={`p-1.5 rounded-full relative transition-colors ${currentPage === 'wishlist' ? 'text-brand-gold' : 'text-brand-charcoal hover:text-brand-gold'}`}
                title="Your Wishlist"
              >
                <Heart size={19} strokeWidth={1.5} fill={wishlist.length > 0 ? '#C9A227' : 'none'} className={wishlist.length > 0 ? 'text-brand-gold' : ''} />
                {wishlist.length > 0 && (
                  <span className="absolute top-0 right-0 bg-brand-gold text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold font-sans">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Shopping Bag Link */}
              <button 
                onClick={() => handleNavClick('cart')} 
                className={`p-1.5 rounded-full relative transition-colors ${currentPage === 'cart' ? 'text-brand-gold' : 'text-brand-charcoal hover:text-brand-gold'}`}
                title="Shopping Bag"
              >
                <ShoppingBag size={19} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-brand-charcoal text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold font-sans">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Dashboard Icon */}
              <button 
                onClick={() => handleNavClick('dashboard')} 
                className={`p-1.5 rounded-full hidden sm:inline-block transition-colors ${currentPage === 'dashboard' ? 'text-brand-gold' : 'text-brand-charcoal hover:text-brand-gold'}`}
                title="My Account"
              >
                <User size={19} strokeWidth={1.5} />
              </button>

              {/* Mobile Drawer Trigger */}
              <button 
                onClick={() => setMobileMenuOpen(true)} 
                className="lg:hidden p-1.5 text-brand-charcoal hover:text-brand-gold transition-colors"
                title="Open Menu"
              >
                <Menu size={22} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Live Search Bar Dropdown */}
        {searchOpen && (
          <div className="bg-brand-cream border-t border-brand-border/60 py-5 transition-all duration-300 animate-fadeIn">
            <div className="max-w-3xl mx-auto px-4 flex items-center gap-3">
              <Search size={18} className="text-brand-gold" />
              <input 
                type="text" 
                placeholder="Search luxurious sarees, elegant co-ords, premium kurtis, western apparel..."
                className="w-full bg-transparent border-none focus:outline-none text-xs sm:text-sm placeholder:text-gray-400 font-sans tracking-wide py-1 text-brand-charcoal"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (currentPage !== 'shop') {
                    setCurrentPage('shop');
                  }
                }}
                autoFocus
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-[10px] text-gray-400 hover:text-brand-charcoal font-sans uppercase tracking-widest font-semibold mr-2"
                >
                  Clear
                </button>
              )}
              <button 
                onClick={() => { setSearchQuery(''); setSearchOpen(false); }} 
                className="text-[10px] tracking-widest uppercase underline text-brand-charcoal hover:text-brand-gold font-button font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Sidebar Navigation Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-brand-charcoal/40 backdrop-blur-sm transition-opacity duration-300">
          <div className="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white p-6 shadow-2xl flex flex-col justify-between h-full animate-slideIn">
            <div>
              {/* Drawer Header */}
              <div className="flex justify-between items-center pb-6 border-b border-brand-border">
                <div>
                  <h3 className="font-serif font-bold text-sm tracking-widest uppercase text-brand-charcoal">LA LA Creation</h3>
                  <p className="text-[8px] uppercase tracking-widest text-gray-400">Boutique Wardrobe</p>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="p-1.5 rounded-full hover:bg-brand-cream text-brand-charcoal hover:text-brand-gold transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Navigation Items */}
              <div className="flex flex-col space-y-4 pt-8 text-xs tracking-[0.25em] uppercase font-button font-medium">
                <button 
                  onClick={() => handleNavClick('home')} 
                  className={`text-left py-2.5 px-3 rounded-lg transition-colors ${currentPage === 'home' ? 'bg-brand-cream text-brand-gold font-bold' : 'text-brand-charcoal hover:bg-brand-cream/50'}`}
                >
                  Home
                </button>
                <button 
                  onClick={() => handleNavClick('shop', 'all')} 
                  className={`text-left py-2.5 px-3 rounded-lg transition-colors ${currentPage === 'shop' ? 'bg-brand-cream text-brand-gold font-bold' : 'text-brand-charcoal hover:bg-brand-cream/50'}`}
                >
                  All Collections
                </button>
                <button 
                  onClick={() => handleNavClick('shop', 'ethnic')} 
                  className="text-left py-2.5 px-3 rounded-lg text-brand-charcoal hover:bg-brand-cream/50 transition-colors"
                >
                  Ethnic Wear
                </button>
                <button 
                  onClick={() => handleNavClick('shop', 'western')} 
                  className="text-left py-2.5 px-3 rounded-lg text-brand-charcoal hover:bg-brand-cream/50 transition-colors"
                >
                  Western Wear
                </button>
                <button 
                  onClick={() => handleNavClick('about')} 
                  className={`text-left py-2.5 px-3 rounded-lg transition-colors ${currentPage === 'about' ? 'bg-brand-cream text-brand-gold font-bold' : 'text-brand-charcoal hover:bg-brand-cream/50'}`}
                >
                  About Our Story
                </button>
                <button 
                  onClick={() => handleNavClick('contact')} 
                  className={`text-left py-2.5 px-3 rounded-lg transition-colors ${currentPage === 'contact' ? 'bg-brand-cream text-brand-gold font-bold' : 'text-brand-charcoal hover:bg-brand-cream/50'}`}
                >
                  Contact
                </button>
                <button 
                  onClick={() => handleNavClick('dashboard')} 
                  className={`text-left py-2.5 px-3 rounded-lg transition-colors ${currentPage === 'dashboard' ? 'bg-brand-cream text-brand-gold font-bold' : 'text-brand-charcoal hover:bg-brand-cream/50'} flex items-center gap-2`}
                >
                  <User size={15} /> My Account
                </button>
              </div>
            </div>

            {/* Quick Mobile Contact Footer info */}
            <div className="pt-6 border-t border-brand-border text-[10px] text-gray-400 space-y-2 font-sans">
              <div className="flex items-center gap-2">
                <MapPin size={12} className="text-brand-gold" />
                <span>Luxury Boulevard, Juhu, Mumbai</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={12} className="text-brand-gold" />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
