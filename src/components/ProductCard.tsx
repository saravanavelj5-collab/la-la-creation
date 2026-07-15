import React, { useState } from 'react';
import { Heart, Eye, Star, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  wishlisted: boolean;
  onToggleWishlist: () => void;
  onSelect: () => void;
  onAddToCart: (prod: Product, size: string, color: { name: string; hex: string }) => void;
}

export default function ProductCard({
  product,
  wishlisted,
  onToggleWishlist,
  onSelect,
  onAddToCart
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Calculate discount percentage
  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div 
      className="group bg-white rounded-luxury overflow-hidden border border-brand-border/60 shadow-soft hover:shadow-luxury transition-all duration-500 flex flex-col h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Stage */}
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-cream/40 cursor-pointer" onClick={onSelect}>
        <img 
          src={isHovered && product.hoverImage ? product.hoverImage : product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Floating Discount Badge */}
        {product.discountTag && (
          <span className="absolute top-4 left-4 bg-brand-charcoal text-white text-[9px] font-button font-semibold tracking-wider uppercase px-3 py-1.5 rounded-[6px] z-10 shadow-sm">
            {product.discountTag}
          </span>
        )}

        {/* Floating Heart Icon */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist();
          }}
          className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md border border-white/20 transition-all shadow-md z-10 ${
            wishlisted 
              ? 'bg-brand-gold text-white scale-110' 
              : 'bg-white/90 text-brand-charcoal hover:text-brand-gold hover:scale-110'
          }`}
          title="Add to Wishlist"
        >
          <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} strokeWidth={1.5} />
        </button>

        {/* Dynamic Interactive Drawer Panel - slide-up on hover */}
        <div className="absolute inset-x-4 bottom-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex gap-2 z-10">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            className="flex-1 bg-white/95 hover:bg-brand-charcoal text-brand-charcoal hover:text-white transition-all duration-300 py-3 rounded-[12px] text-[10px] font-button font-semibold tracking-[0.15em] uppercase flex items-center justify-center gap-1.5 shadow-md border border-brand-border/40"
          >
            <Eye size={12} strokeWidth={2} /> Quick View
          </button>
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, product.sizes[0], product.colors[0]);
            }}
            className="p-3 bg-brand-gold hover:bg-brand-charcoal text-white rounded-[12px] transition-all duration-300 shadow-md"
            title="Instant Add to Bag"
          >
            <ShoppingBag size={14} />
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[9px] font-button font-semibold tracking-[0.2em] text-gray-400 uppercase">
            {product.subCategory}
          </span>
          <div className="flex items-center gap-1 text-brand-gold">
            <Star size={12} fill="currentColor" />
            <span className="text-[11px] font-semibold font-sans">{product.rating}</span>
          </div>
        </div>

        <h4 
          onClick={onSelect}
          className="font-serif text-sm font-medium text-brand-charcoal hover:text-brand-gold transition-colors cursor-pointer line-clamp-1 mb-2 tracking-wide"
        >
          {product.name}
        </h4>

        <div className="flex items-baseline gap-2.5 mt-auto">
          <span className="text-xs sm:text-sm font-semibold text-brand-charcoal font-sans">
            ₹{product.price.toLocaleString()}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <span className="text-[10px] sm:text-xs text-gray-400 line-through font-sans">
                ₹{product.originalPrice.toLocaleString()}
              </span>
              <span className="text-[9px] font-button text-[#C9A227] font-semibold tracking-wider ml-auto">
                ({discountPercent}% OFF)
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
