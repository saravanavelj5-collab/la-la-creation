import React from 'react';
import { Filter, X, ChevronDown, Check } from 'lucide-react';

interface FilterPanelProps {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
  selectedSize: string;
  setSelectedSize: (size: string) => void;
  selectedColor: string;
  setSelectedColor: (color: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  availableCount: number;
}

export default function FilterPanel({
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  setMaxPrice,
  selectedSize,
  setSelectedSize,
  selectedColor,
  setSelectedColor,
  sortBy,
  setSortBy,
  availableCount
}: FilterPanelProps) {

  const categories = [
    { id: 'all', name: 'All Collections' },
    { id: 'ethnic', name: 'Ethnic Wear' },
    { id: 'western', name: 'Western Wear' },
    { id: 'party', name: 'Party Wear' },
    { id: 'office', name: 'Office Wear' },
    { id: 'maternity', name: 'Maternity Wear' },
    { id: 'accessories', name: 'Accessories' }
  ];

  const sizes = ['all', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const colors = [
    { id: 'all', name: 'All Colors', hex: 'transparent' },
    { id: 'gold', name: 'Luxury Gold', hex: '#C9A227' },
    { id: 'beige', name: 'Champagne Beige', hex: '#F7E7CE' },
    { id: 'cream', name: 'Ivory Cream', hex: '#FFF8F3' },
    { id: 'charcoal', name: 'Onyx Black', hex: '#1E1E1E' }
  ];

  const sortOptions = [
    { id: 'popular', name: 'Popularity & Rating' },
    { id: 'newest', name: 'Newest Arrivals' },
    { id: 'price-low', name: 'Price: Low to High' },
    { id: 'price-high', name: 'Price: High to Low' }
  ];

  const handleClearAll = () => {
    setSelectedCategory('all');
    setMaxPrice(10000);
    setSelectedSize('all');
    setSelectedColor('all');
    setSortBy('popular');
  };

  const isFiltered = 
    selectedCategory !== 'all' || 
    maxPrice !== 10000 || 
    selectedSize !== 'all' || 
    selectedColor !== 'all' ||
    sortBy !== 'popular';

  return (
    <div className="space-y-8 bg-white p-6 sm:p-8 rounded-luxury border border-brand-border/60 shadow-soft h-fit">
      
      {/* Panel Header */}
      <div className="flex justify-between items-center pb-4 border-b border-brand-border">
        <h3 className="text-xs font-button font-bold tracking-[0.25em] uppercase text-brand-charcoal flex items-center gap-2">
          <Filter size={15} className="text-brand-gold" /> Filter Wardrobe
        </h3>
        {isFiltered && (
          <button 
            onClick={handleClearAll}
            className="text-[10px] text-gray-400 hover:text-brand-gold underline font-sans font-medium uppercase tracking-wider"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Sorting select */}
      <div>
        <h4 className="text-[10px] font-button font-bold tracking-[0.2em] uppercase text-brand-charcoal mb-3">Sort By</h4>
        <div className="relative">
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-brand-cream/60 border border-brand-border px-4 py-2.5 rounded-[12px] text-xs font-sans text-brand-charcoal focus:outline-none focus:border-brand-gold appearance-none"
          >
            {sortOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>{opt.name}</option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-4 top-3.5 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Category selector */}
      <div>
        <h4 className="text-[10px] font-button font-bold tracking-[0.2em] uppercase text-brand-charcoal mb-3">Categories</h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button 
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center justify-between w-full text-left text-xs py-1.5 transition-colors font-sans ${
                selectedCategory === cat.id 
                  ? 'text-brand-gold font-semibold' 
                  : 'text-gray-500 hover:text-brand-charcoal'
              }`}
            >
              <span>{cat.name}</span>
              {selectedCategory === cat.id && <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing filter */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h4 className="text-[10px] font-button font-bold tracking-[0.2em] uppercase text-brand-charcoal">Max Price</h4>
          <span className="text-[11px] font-semibold text-brand-charcoal font-sans">₹{maxPrice.toLocaleString()}</span>
        </div>
        <input 
          type="range" 
          min="1500" 
          max="10000" 
          step="100"
          value={maxPrice} 
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-brand-gold bg-brand-cream h-1.5 rounded-full appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-[9px] text-gray-400 font-mono mt-1">
          <span>₹1,500</span>
          <span>₹10,000</span>
        </div>
      </div>

      {/* Size filter */}
      <div>
        <h4 className="text-[10px] font-button font-bold tracking-[0.2em] uppercase text-brand-charcoal mb-3">Sizing</h4>
        <div className="flex flex-wrap gap-2">
          {sizes.map((sz) => (
            <button 
              key={sz}
              onClick={() => setSelectedSize(sz)}
              className={`w-9 h-9 rounded-full border text-[10px] font-button font-medium flex items-center justify-center transition-all ${
                selectedSize === sz 
                  ? 'border-brand-gold bg-brand-cream text-brand-gold font-semibold shadow-sm' 
                  : 'border-brand-border text-gray-500 hover:border-brand-charcoal hover:text-brand-charcoal'
              }`}
            >
              {sz === 'all' ? 'All' : sz}
            </button>
          ))}
        </div>
      </div>

      {/* Color Filter Swatches */}
      <div>
        <h4 className="text-[10px] font-button font-bold tracking-[0.2em] uppercase text-brand-charcoal mb-3">Colors</h4>
        <div className="flex flex-wrap gap-2.5">
          {colors.map((color) => (
            <button 
              key={color.id}
              onClick={() => setSelectedColor(color.id)}
              className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all relative ${
                selectedColor === color.id 
                  ? 'border-brand-gold ring-2 ring-brand-gold/20' 
                  : 'border-brand-border hover:scale-105'
              }`}
              style={{ backgroundColor: color.hex !== 'transparent' ? color.hex : '#FFF' }}
              title={color.name}
            >
              {color.id === 'all' && (
                <span className="text-[8px] uppercase tracking-tighter text-gray-400">All</span>
              )}
              {selectedColor === color.id && color.id !== 'all' && (
                <Check size={12} className={color.id === 'charcoal' ? 'text-white' : 'text-brand-charcoal'} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Count footer info inside filter */}
      <div className="pt-4 border-t border-brand-border/60 text-[10px] text-gray-400 text-center font-sans">
        {availableCount} items found matching criteria
      </div>

    </div>
  );
}
