import React, { useState } from 'react';
import { ChevronLeft, Star, Heart, ShoppingBag, Check, Shield, Award, Sparkles, RefreshCw } from 'lucide-react';
import { Product, Review } from '../types';
import { MOCK_REVIEWS } from '../data/products';

interface ProductDetailsProps {
  product: Product;
  relatedProducts: Product[];
  wishlisted: boolean;
  onToggleWishlist: () => void;
  onAddToCart: (product: Product, size: string, color: { name: string; hex: string }) => void;
  onBack: () => void;
}

export default function ProductDetails({
  product,
  relatedProducts,
  wishlisted,
  onToggleWishlist,
  onAddToCart,
  onBack
}: ProductDetailsProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  
  // Dynamic Frequently Bought Together bundle states
  const [includeBundle, setIncludeBundle] = useState(true);
  const bundleProduct = relatedProducts[0] || product; // matching companion
  const bundleDiscountedPrice = Math.round((product.price + bundleProduct.price) * 0.9); // 10% bundle discount

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim()) return;

    const added: Review = {
      id: `rev-${Date.now()}`,
      userName: 'Prestige Member',
      rating: newRating,
      date: 'Today',
      comment: newReviewComment,
      userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
    };

    setReviews([added, ...reviews]);
    setNewReviewComment('');
    alert("Thank you! Your verified review has been posted successfully.");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Return link */}
      <button 
        onClick={onBack}
        className="group flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 hover:text-brand-gold mb-10 transition-colors font-button font-semibold"
      >
        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Collections
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* LEFT COLUMN: Gallery & Zoom */}
        <div className="lg:col-span-7 space-y-4">
          <div 
            className="aspect-[3/4] rounded-luxury overflow-hidden bg-brand-cream/40 border border-brand-border/60 relative cursor-zoom-in"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
          >
            <img 
              src={product.images[activeImageIdx]} 
              alt={product.name} 
              className={`w-full h-full object-cover transition-transform duration-100 ${
                isZoomed ? 'scale-150' : 'scale-100'
              }`}
              style={
                isZoomed 
                  ? { transformOrigin: `${mousePos.x}% ${mousePos.y}%` } 
                  : undefined
              }
              referrerPolicy="no-referrer"
            />
            {isZoomed && (
              <div className="absolute bottom-4 right-4 bg-brand-charcoal/80 backdrop-blur-sm text-white text-[9px] font-button font-semibold uppercase px-3 py-1.5 rounded-[6px]">
                Hover to Zoom
              </div>
            )}
          </div>

          {/* Thumbnails list */}
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImageIdx(idx)}
                className={`aspect-square rounded-[12px] overflow-hidden border-2 bg-brand-cream/20 transition-all ${
                  activeImageIdx === idx 
                    ? 'border-brand-gold shadow-sm scale-102' 
                    : 'border-transparent hover:border-gray-300'
                }`}
              >
                <img src={img} alt={`${product.name} thumbnail`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Buying specifications controls */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Header Metadata */}
          <div>
            <span className="text-xs tracking-[0.25em] text-brand-gold uppercase font-button font-bold">
              {product.subCategory}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium text-brand-charcoal mt-2 mb-3 leading-tight">
              {product.name}
            </h2>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1 text-brand-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} className="text-brand-gold" />
                ))}
                <span className="text-xs font-semibold font-sans ml-1">{product.rating}</span>
              </div>
              <span className="text-xs text-gray-400">({product.reviewsCount} Verified Reviews)</span>
            </div>

            <div className="flex items-baseline gap-3.5">
              <span className="text-2xl font-bold text-brand-charcoal font-sans">
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through font-sans">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed font-sans">
            {product.description}
          </p>

          {/* Color swatches */}
          <div>
            <h4 className="text-[10px] font-button font-bold tracking-[0.2em] uppercase text-brand-charcoal mb-3">
              Color Select: <span className="text-gray-400 font-sans normal-case ml-1">{selectedColor.name}</span>
            </h4>
            <div className="flex gap-2.5">
              {product.colors.map((color, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedColor(color)}
                  className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedColor.name === color.name 
                      ? 'border-brand-gold ring-2 ring-brand-gold/15' 
                      : 'border-brand-border hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                >
                  {selectedColor.name === color.name && (
                    <Check size={14} className={color.name.toLowerCase().includes('black') ? 'text-white' : 'text-brand-charcoal'} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selectors */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-[10px] font-button font-bold tracking-[0.2em] uppercase text-brand-charcoal">
                Size Range
              </h4>
              <span className="text-[9px] uppercase tracking-wider text-brand-gold underline font-semibold cursor-pointer">
                Sizing Guidance
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((size) => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-full border text-xs font-button font-medium flex items-center justify-center transition-all ${
                    selectedSize === size 
                      ? 'border-brand-gold bg-brand-cream text-brand-gold font-semibold shadow-sm' 
                      : 'border-brand-border text-gray-500 hover:border-brand-charcoal'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Bag CTA */}
          <div className="flex gap-4 pt-2">
            <button 
              onClick={() => onAddToCart(product, selectedSize, selectedColor)}
              className="flex-grow bg-brand-charcoal text-white hover:bg-brand-gold transition-all duration-300 py-4 rounded-[18px] text-xs font-button font-semibold tracking-widest uppercase shadow-luxury flex items-center justify-center gap-2"
            >
              Add To Cart Bag <ShoppingBag size={14} />
            </button>
            <button 
              onClick={onToggleWishlist}
              className={`p-4 rounded-[18px] border transition-all ${
                wishlisted 
                  ? 'border-brand-gold bg-brand-cream text-brand-gold' 
                  : 'border-brand-border hover:border-brand-gold text-brand-charcoal hover:text-brand-gold'
              }`}
            >
              <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} strokeWidth={1.5} />
            </button>
          </div>

          {/* Garment details technical specs */}
          <div className="pt-6 border-t border-brand-border/60">
            <h4 className="text-[10px] font-button font-bold tracking-[0.2em] uppercase text-brand-charcoal mb-3">
              Technical Specifications
            </h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-xs text-gray-500 font-sans">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className="flex justify-between border-b border-brand-border/30 pb-1.5">
                  <span className="font-medium text-brand-charcoal">{key}:</span>
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Trust Guarantees indicators */}
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-gray-500 font-sans pt-4">
            <div className="flex flex-col items-center p-3 rounded-[12px] bg-brand-cream/30 border border-brand-border/20">
              <Award size={16} className="text-brand-gold mb-1" />
              <span className="font-semibold block">Elite Quality</span>
              <span>100% Verified Craft</span>
            </div>
            <div className="flex flex-col items-center p-3 rounded-[12px] bg-brand-cream/30 border border-brand-border/20">
              <RefreshCw size={16} className="text-brand-gold mb-1" />
              <span className="font-semibold block">Easy Exchange</span>
              <span>7 Day Returns</span>
            </div>
            <div className="flex flex-col items-center p-3 rounded-[12px] bg-brand-cream/30 border border-brand-border/20">
              <Shield size={16} className="text-brand-gold mb-1" />
              <span className="font-semibold block">Secure Checkout</span>
              <span>SSL Protected</span>
            </div>
          </div>

        </div>
      </div>

      {/* FREQUENTLY BOUGHT TOGETHER BUNDLE AD */}
      <section className="mt-24 bg-brand-cream/50 p-6 sm:p-10 rounded-luxury border border-brand-border/60">
        <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-brand-gold uppercase font-button font-bold mb-6">
          <Sparkles size={14} /> Frequently Bought Companion Set
        </div>
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start">
            
            {/* Primary Product Card */}
            <div className="flex items-center gap-3 bg-white p-3 rounded-[14px] border border-brand-border shadow-sm max-w-xs">
              <img src={product.images[0]} alt={product.name} className="w-14 h-18 object-cover rounded-[8px]" />
              <div>
                <h5 className="font-serif text-xs font-semibold line-clamp-1">{product.name}</h5>
                <span className="text-xs text-brand-charcoal font-sans font-medium">₹{product.price.toLocaleString()}</span>
              </div>
            </div>

            <span className="text-xl font-serif text-brand-gold font-bold">+</span>

            {/* Companion product Card */}
            <div className="flex items-center gap-3 bg-white p-3 rounded-[14px] border border-brand-border shadow-sm max-w-xs">
              <img src={bundleProduct.images[0]} alt={bundleProduct.name} className="w-14 h-18 object-cover rounded-[8px]" />
              <div>
                <h5 className="font-serif text-xs font-semibold line-clamp-1">{bundleProduct.name}</h5>
                <span className="text-xs text-brand-charcoal font-sans font-medium">₹{bundleProduct.price.toLocaleString()}</span>
              </div>
            </div>

          </div>

          {/* Bundle buying button */}
          <div className="text-center lg:text-right space-y-4 shrink-0">
            <div className="space-y-1">
              <span className="text-[10px] tracking-wider uppercase text-gray-400 block font-button">Companion Bundle Price</span>
              <div className="flex justify-center lg:justify-end items-baseline gap-2.5">
                <span className="text-xl font-bold text-brand-charcoal">₹{bundleDiscountedPrice.toLocaleString()}</span>
                <span className="text-xs text-gray-400 line-through">₹{(product.price + bundleProduct.price).toLocaleString()}</span>
              </div>
              <span className="text-[10px] text-[#C9A227] font-semibold tracking-wider font-button uppercase block">Save 10% Extra on combined bundle</span>
            </div>

            <button 
              onClick={() => {
                onAddToCart(product, selectedSize, selectedColor);
                onAddToCart(bundleProduct, bundleProduct.sizes[0], bundleProduct.colors[0]);
                alert("Bundle successfully added to bag with automatic discount applied!");
              }}
              className="bg-brand-charcoal hover:bg-brand-gold text-white text-[11px] font-button font-semibold tracking-widest uppercase px-6 py-3.5 rounded-[12px] transition-colors shadow-md"
            >
              Add Bundle Companion to Bag
            </button>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="mt-24 border-t border-brand-border/60 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Reviews List Column */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="font-serif text-2xl text-brand-charcoal mb-6">Client Experiences</h3>
            
            <div className="space-y-6">
              {reviews.map((rev) => (
                <div key={rev.id} className="p-6 bg-white/70 backdrop-blur-sm rounded-[18px] border border-brand-border shadow-soft">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <img src={rev.userImage || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"} alt={rev.userName} className="w-10 h-10 rounded-full object-cover border border-brand-border" />
                      <div>
                        <h5 className="text-xs font-semibold tracking-wide uppercase text-brand-charcoal">{rev.userName}</h5>
                        <span className="text-[10px] text-gray-400 font-sans">{rev.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 text-brand-gold">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} size={11} fill={idx < rev.rating ? 'currentColor' : 'none'} />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed font-sans">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Post a Review form Column */}
          <div className="lg:col-span-5 bg-brand-cream/40 p-6 sm:p-8 rounded-luxury border border-brand-border/60">
            <h3 className="font-serif text-xl text-brand-charcoal mb-4">Post a Verified Review</h3>
            <p className="text-xs text-gray-500 mb-6 font-sans">We treasure your voice. Share your luxury clothing fitting and drape experiences with our brand audience.</p>
            
            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-2">Selected Rating</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button 
                      key={val} 
                      type="button" 
                      onClick={() => setNewRating(val)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star size={20} fill={val <= newRating ? '#C9A227' : 'none'} className="text-brand-gold" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-2">Review Comment</label>
                <textarea 
                  rows={4} 
                  required
                  placeholder="Describe fabric texture, color saturation, and fit comfort..."
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  className="w-full bg-white px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold placeholder:text-gray-400 font-sans"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-brand-charcoal hover:bg-brand-gold text-white font-button text-[10px] tracking-widest uppercase py-3.5 rounded-[12px] transition-colors font-semibold"
              >
                Submit Verified Review
              </button>
            </form>
          </div>

        </div>
      </section>

    </div>
  );
}
