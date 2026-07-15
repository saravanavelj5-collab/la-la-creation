import React from 'react';
import { Mail, Phone, MapPin, Sparkles, Send } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: any) => void;
  onSelectCategory: (cat: string) => void;
}

export default function Footer({ setCurrentPage, onSelectCategory }: FooterProps) {
  const handleNavClick = (page: any, category?: string) => {
    if (category) {
      onSelectCategory(category);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! You have joined our luxury fashion newsletter club.");
  };

  return (
    <footer className="bg-[#121212] text-brand-cream pt-20 pb-8 border-t border-brand-border/10 selection:bg-brand-gold selection:text-brand-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Magazine-style upper section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Brand Presentation column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="cursor-pointer" onClick={() => handleNavClick('home')}>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-[0.2em] text-white uppercase">
                LA LA Creation
              </h3>
              <span className="block text-[8px] tracking-[0.45em] uppercase text-brand-beige font-sans mt-0.5">
                Lifestyle & Design
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-sans max-w-sm">
              LA LA Creation is a premier luxury ladies readymade fashion boutique. We design and curate elegant garments that redefine contemporary heritage with meticulous craftsmanship.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-brand-beige tracking-[0.2em] uppercase">
              <Sparkles size={12} className="text-brand-gold" />
              <span>Crafted for timeless moments</span>
            </div>
          </div>

          {/* Categories Grid */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] text-[#C9A227] font-semibold uppercase tracking-[0.25em]">Collections</h4>
            <div className="flex flex-col space-y-2.5 text-xs text-gray-400 font-sans">
              <button onClick={() => handleNavClick('shop', 'ethnic')} className="text-left hover:text-white transition-colors">Ethnic Wear</button>
              <button onClick={() => handleNavClick('shop', 'western')} className="text-left hover:text-white transition-colors">Western Wear</button>
              <button onClick={() => handleNavClick('shop', 'party')} className="text-left hover:text-white transition-colors">Party Series</button>
              <button onClick={() => handleNavClick('shop', 'office')} className="text-left hover:text-white transition-colors">Office Wear</button>
              <button onClick={() => handleNavClick('shop', 'accessories')} className="text-left hover:text-white transition-colors">Accessories</button>
            </div>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] text-[#C9A227] font-semibold uppercase tracking-[0.25em]">Customer Care</h4>
            <div className="flex flex-col space-y-2.5 text-xs text-gray-400 font-sans">
              <button onClick={() => handleNavClick('contact')} className="text-left hover:text-white transition-colors">Reach Support</button>
              <button onClick={() => handleNavClick('contact')} className="text-left hover:text-white transition-colors">Custom Size Guide</button>
              <button className="text-left hover:text-white transition-colors">Shipping & Deliveries</button>
              <button className="text-left hover:text-white transition-colors">Easy Exchange Windows</button>
              <button className="text-left hover:text-white transition-colors">Privacy Policy</button>
            </div>
          </div>

          {/* Boutique Contact Details */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="text-[11px] text-[#C9A227] font-semibold uppercase tracking-[0.25em]">Boutique Address</h4>
            <div className="space-y-4 text-xs text-gray-400 font-sans">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-brand-gold shrink-0 mt-0.5" />
                <p className="leading-relaxed">LA LA Creation Boutique, Luxury Boulevard, Next to Sea Pearl Residence, Juhu Scheme, Juhu, Mumbai, Maharashtra 400049</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-brand-gold shrink-0" />
                <p>Hotline: +91 98765 43210 / +91 22 2671 4920</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-brand-gold shrink-0" />
                <p>concierge@lalacreation.com</p>
              </div>
            </div>

            {/* Micro Instagram-style connection text */}
            <div className="pt-2">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Join the Club on Instagram</p>
              <a href="#instagram" className="text-xs text-[#C9A227] hover:underline font-sans mt-1 block">@LaLaCreation_Boutique</a>
            </div>
          </div>

        </div>

        {/* Lower footer copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-gray-500 font-sans tracking-wider">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} LA LA Creation Lifestyle & Design. Crafted with premium standards. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="hover:text-white transition-colors cursor-pointer">Sitemap</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-white transition-colors cursor-pointer">Accessibility Statement</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
