import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, Heart, Star, Sparkles, ChevronLeft, ChevronRight, 
  MapPin, Phone, Mail, Instagram, ShoppingBag, Eye, Percent, CheckCircle2 
} from 'lucide-react';

// Types & Data imports
import { Product, CartItem, Order } from './types';
import { MOCK_PRODUCTS, MOCK_LOOKBOOK } from './data/products';

// Component imports
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import FilterPanel from './components/FilterPanel';
import ProductDetails from './components/ProductDetails';
import Dashboard from './components/Dashboard';
import CartAndCheckout from './components/CartAndCheckout';

export default function App() {
  // Navigation & Router States
  const [currentPage, setCurrentPage] = useState<'home' | 'shop' | 'product' | 'cart' | 'wishlist' | 'dashboard' | 'about' | 'contact'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product>(MOCK_PRODUCTS[0]);
  
  // Persisted Shopping State (synchronized via LocalStorage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('lala-cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('lala-wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popular');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Auto playing New Arrivals slider index
  const [sliderIndex, setSliderIndex] = useState(0);

  // Special Offer Countdown state (ticks live every second!)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('lala-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('lala-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Timer Tick implementation
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 }; // reset
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Shopping Bag manipulation helpers
  const handleAddToCart = (product: Product, size: string, color: { name: string; hex: string }) => {
    const existingIdx = cart.findIndex(
      (item) => 
        item.product.id === product.id && 
        item.selectedSize === size && 
        item.selectedColor.hex === color.hex
    );

    if (existingIdx > -1) {
      const updated = [...cart];
      updated[existingIdx].quantity += 1;
      setCart(updated);
    } else {
      setCart([...cart, { product, quantity: 1, selectedSize: size, selectedColor: color }]);
    }
    alert(`Added ${product.name} (${size}, ${color.name}) to your shopping bag.`);
  };

  const handleRemoveFromCart = (id: string, size: string, colorHex: string) => {
    setCart(
      cart.filter(
        (item) => 
          !(item.product.id === id && item.selectedSize === size && item.selectedColor.hex === colorHex)
      )
    );
  };

  const handleUpdateCartQty = (idx: number, change: number) => {
    const updated = [...cart];
    const newQty = updated[idx].quantity + change;
    if (newQty <= 0) {
      updated.splice(idx, 1);
    } else {
      updated[idx].quantity = newQty;
    }
    setCart(updated);
  };

  const handleToggleWishlist = (product: Product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryJump = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter application pipeline
  const filteredProducts = MOCK_PRODUCTS.filter((prod) => {
    // 1. Category Filter
    if (selectedCategory !== 'all' && prod.category !== selectedCategory) {
      return false;
    }
    // 2. Max Price Filter
    if (prod.price > maxPrice) {
      return false;
    }
    // 3. Size Filter
    if (selectedSize !== 'all' && !prod.sizes.includes(selectedSize)) {
      return false;
    }
    // 4. Color Filter
    if (selectedColor !== 'all') {
      const hasColor = prod.colors.some((col) => {
        if (selectedColor === 'gold') return col.name.toLowerCase().includes('gold');
        if (selectedColor === 'beige') return col.name.toLowerCase().includes('beige');
        if (selectedColor === 'cream') return col.name.toLowerCase().includes('cream') || col.name.toLowerCase().includes('ivory');
        if (selectedColor === 'charcoal') return col.name.toLowerCase().includes('black') || col.name.toLowerCase().includes('charcoal');
        return false;
      });
      if (!hasColor) return false;
    }
    // 5. Live Search Query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchName = prod.name.toLowerCase().includes(query);
      const matchDesc = prod.description.toLowerCase().includes(query);
      const matchCat = prod.subCategory.toLowerCase().includes(query);
      if (!matchName && !matchDesc && !matchCat) return false;
    }
    return true;
  }).sort((a, b) => {
    // Sorting pipeline
    if (sortBy === 'newest') {
      return b.isNewArrival ? 1 : -1;
    }
    if (sortBy === 'price-low') {
      return a.price - b.price;
    }
    if (sortBy === 'price-high') {
      return b.price - a.price;
    }
    // Default popularity / rating sort
    return b.rating - a.rating;
  });

  const handlePlaceOrder = (shippingAddress: string) => {
    setCart([]); // Clear cart on success
  };

  return (
    <div className="min-h-screen bg-white text-brand-charcoal selection:bg-brand-beige selection:text-brand-charcoal flex flex-col font-sans antialiased">
      
      {/* BRAND NAVIGATION HEADER */}
      <Navbar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        cart={cart}
        wishlist={wishlist}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectCategory={setSelectedCategory}
      />

      {/* RENDER DYNAMIC PAGES */}
      <main className="flex-grow pb-16 sm:pb-24">
        
        {/* ==========================================
            1. HOME VIEW
            ========================================== */}
        {currentPage === 'home' && (
          <div className="animate-fadeIn">
            
            {/* Elegant Hero Split-Layout */}
            <section className="relative bg-brand-cream overflow-hidden min-h-[calc(100vh-140px)] flex items-center border-b border-brand-border/40 py-12 md:py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  
                  {/* Hero Copy (Left) */}
                  <div className="lg:col-span-6 space-y-6 sm:space-y-8 relative z-10 text-left">
                    <div className="inline-flex items-center gap-2.5 text-[10px] tracking-[0.3em] text-brand-gold uppercase font-button font-bold">
                      <span className="w-9 h-px bg-brand-gold" /> Exclusive Craftsmanship
                    </div>
                    
                    <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-brand-charcoal leading-tight font-medium tracking-tight">
                      Redefining <br/>
                      <span className="italic text-brand-gold">Women's</span> Fashion
                    </h2>
                    
                    <p className="text-gray-600 max-w-md text-xs sm:text-sm md:text-base leading-relaxed font-sans">
                      Discover timeless elegance with trendy collections crafted for every occasion. Experience comfort interwoven with global luxury aesthetics designed specifically for you.
                    </p>
                    
                    <div className="flex flex-wrap gap-4 pt-2">
                      <button 
                        onClick={() => handleCategoryJump('all')}
                        className="bg-brand-charcoal text-white hover:bg-brand-gold hover:text-white transition-all duration-300 px-8 py-4 rounded-[18px] text-[11px] font-button font-bold tracking-[0.2em] uppercase flex items-center gap-2 shadow-luxury"
                      >
                        Shop Now <ArrowRight size={13} />
                      </button>
                      
                      <button 
                        onClick={() => handleCategoryJump('ethnic')}
                        className="border border-brand-charcoal hover:border-brand-gold hover:text-brand-gold text-brand-charcoal px-8 py-4 rounded-[18px] text-[11px] font-button font-bold tracking-[0.2em] uppercase transition-all duration-300"
                      >
                        Explore Ethnic
                      </button>
                    </div>
                  </div>

                  {/* Editorial Photo Frames (Right) */}
                  <div className="lg:col-span-6 relative flex justify-center items-center">
                    {/* Primary Image Container */}
                    <div className="relative w-72 h-[450px] sm:w-85 sm:h-[520px] rounded-luxury overflow-hidden shadow-2xl z-10 border-4 border-white transition-transform duration-500 hover:scale-[1.02]">
                      <img 
                        src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1200" 
                        alt="LA LA Creation Premium Festive Saree model"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    
                    {/* Overlay Floating Magazine Card */}
                    <div className="absolute -left-12 bottom-12 bg-white/95 backdrop-blur-md p-5 rounded-luxury shadow-luxury max-w-[240px] border border-brand-border/60 z-20 hidden md:block">
                      <p className="font-serif italic text-base text-brand-gold font-semibold">Festive-Resort '26</p>
                      <p className="text-[10px] text-gray-400 font-sans mt-1.5 leading-relaxed">
                        Diaphanous drapes interwoven with gold zari and tailored to preserve lightweight comfort beautifully.
                      </p>
                    </div>

                    {/* Decorative Asymmetric Border Backdrop */}
                    <div className="absolute top-10 right-10 w-72 h-[450px] sm:w-85 sm:h-[520px] border-2 border-brand-gold/60 rounded-luxury -z-0 translate-x-5 translate-y-5" />
                  </div>

                </div>
              </div>
            </section>

            {/* Premium Feature Highlights */}
            <section className="bg-white py-14 border-b border-brand-border/40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                  {[
                    { title: '🚚 Free Shipping', desc: 'Complimentary delivery on orders above ₹1,999' },
                    { title: '💳 Secure Payments', desc: 'Fully encrypted secure SSL checkouts' },
                    { title: '↩ Easy Exchange', desc: 'No-hassle 7-day pickup window' },
                    { title: '⭐ Elite Quality', desc: '100% verified, curated premium fabrics' },
                  ].map((feat, idx) => (
                    <div key={idx} className="p-5 rounded-luxury bg-brand-cream/40 border border-brand-border/20 text-left transition-all hover:shadow-soft">
                      <h4 className="text-[11px] font-button font-bold tracking-wider uppercase text-brand-charcoal">{feat.title}</h4>
                      <p className="text-[10px] text-gray-500 mt-1.5 font-sans leading-relaxed">{feat.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Shop By Category */}
            <section className="py-20 sm:py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-xl mx-auto mb-16">
                  <span className="text-xs tracking-[0.3em] text-brand-gold uppercase block mb-3 font-button font-bold">Our Wardrobe Segments</span>
                  <h3 className="text-3xl sm:text-4xl font-serif text-brand-charcoal font-medium">Curated Boutique Categories</h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-2 font-sans">Select your style profile tailored precisely to your next luxury gathering.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                  {[
                    { id: 'ethnic', name: 'Ethnic Luxury', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', tag: 'Sarees & Kurtis' },
                    { id: 'western', name: 'Western Chic', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=600', tag: 'Co-ords & Tops' },
                    { id: 'party', name: 'Party Galas', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600', tag: 'Gowns & Dresses' },
                    { id: 'office', name: 'Minimal Office', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600', tag: 'Pleated Worktops' }
                  ].map((cat) => (
                    <div 
                      key={cat.id}
                      onClick={() => handleCategoryJump(cat.id)}
                      className="group relative h-96 rounded-luxury overflow-hidden cursor-pointer shadow-soft hover:shadow-luxury transition-all duration-500"
                    >
                      <img 
                        src={cat.image} 
                        alt={cat.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-6 text-left">
                        <span className="text-[9px] text-brand-beige font-button font-bold uppercase tracking-widest mb-1">{cat.tag}</span>
                        <h4 className="text-lg font-serif text-white tracking-wide font-medium">{cat.name}</h4>
                        <span className="text-[10px] text-white/70 flex items-center gap-1 mt-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 font-button tracking-wider uppercase font-semibold">
                          Explore Collection <ArrowRight size={11} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Trending Collection (Seasonal Edit Grid) */}
            <section className="py-20 sm:py-24 bg-brand-cream/50 border-y border-brand-border/40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-4">
                  <div className="text-left">
                    <span className="text-xs tracking-[0.3em] text-brand-gold uppercase block mb-3 font-button font-bold">Trending Right Now</span>
                    <h3 className="text-3xl sm:text-4xl font-serif text-brand-charcoal font-medium">The Seasonal Edit</h3>
                  </div>
                  <button 
                    onClick={() => handleCategoryJump('all')}
                    className="text-xs font-button font-bold uppercase tracking-[0.2em] text-brand-gold border-b border-brand-gold pb-1 hover:text-brand-charcoal hover:border-brand-charcoal transition-colors duration-300"
                  >
                    View All Products
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {MOCK_PRODUCTS.slice(0, 4).map((prod) => (
                    <ProductCard 
                      key={prod.id}
                      product={prod}
                      wishlisted={wishlist.some(item => item.id === prod.id)}
                      onToggleWishlist={() => handleToggleWishlist(prod)}
                      onSelect={() => handleSelectProduct(prod)}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Limited Collection - Magazine Split Layout */}
            <section className="bg-white py-20 sm:py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  
                  {/* Left Column Model Frame */}
                  <div className="lg:col-span-6 relative aspect-[4/3] rounded-luxury overflow-hidden shadow-luxury">
                    <img 
                      src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200" 
                      alt="Limited capsule model showcase" 
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-103"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>

                  {/* Right Column details with live timer countdown */}
                  <div className="lg:col-span-6 space-y-6 text-left">
                    <span className="text-xs tracking-[0.25em] text-brand-gold uppercase font-button font-bold">Capsule Drop Series</span>
                    <h3 className="text-3xl sm:text-4xl font-serif text-brand-charcoal leading-tight font-medium">The Heritage Co-ord & Party Series</h3>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans">
                      Our signature limited-run drops marry classic handwoven structures with striking, asymmetric silhouettes designed in-house to survive passing seasons.
                    </p>
                    
                    {/* Live Count countdown box */}
                    <div className="bg-brand-cream/80 backdrop-blur-sm p-5 rounded-luxury border border-brand-border/40 max-w-sm">
                      <p className="text-[10px] tracking-wider uppercase font-button font-bold text-brand-gold mb-2.5">Flash Offer Concludes In</p>
                      <div className="flex gap-4 items-center">
                        <div>
                          <span className="block text-2xl font-serif font-medium text-brand-charcoal">{String(timeLeft.hours).padStart(2, '0')}</span>
                          <span className="text-[8px] uppercase tracking-widest text-gray-400 font-button">Hrs</span>
                        </div>
                        <span className="text-lg font-serif text-brand-gold font-bold">:</span>
                        <div>
                          <span className="block text-2xl font-serif font-medium text-brand-charcoal">{String(timeLeft.minutes).padStart(2, '0')}</span>
                          <span className="text-[8px] uppercase tracking-widest text-gray-400 font-button">Mins</span>
                        </div>
                        <span className="text-lg font-serif text-brand-gold font-bold">:</span>
                        <div>
                          <span className="block text-2xl font-serif font-medium text-brand-charcoal text-[#C9A227]">{String(timeLeft.seconds).padStart(2, '0')}</span>
                          <span className="text-[8px] uppercase tracking-widest text-gray-400 font-button">Secs</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => handleCategoryJump('party')}
                      className="bg-brand-charcoal hover:bg-brand-gold text-white px-8 py-4 rounded-[18px] text-[11px] font-button font-bold tracking-[0.2em] uppercase transition-all duration-300"
                    >
                      Shop Limited Series
                    </button>
                  </div>

                </div>
              </div>
            </section>

            {/* New Arrivals Slider section with auto-play & manual controls */}
            <section className="bg-brand-cream py-20 sm:py-24 border-y border-brand-border/40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex justify-between items-end mb-12">
                  <div className="text-left">
                    <span className="text-xs tracking-[0.3em] text-brand-gold uppercase block mb-3 font-button font-bold">Just Dispatched</span>
                    <h3 className="text-3xl sm:text-4xl font-serif text-brand-charcoal font-medium">New Boutique Arrivals</h3>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setSliderIndex((prev) => (prev === 0 ? MOCK_PRODUCTS.length - 1 : prev - 1))}
                      className="p-3 bg-white hover:bg-brand-gold hover:text-white rounded-full transition-colors border border-brand-border/40"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button 
                      onClick={() => setSliderIndex((prev) => (prev === MOCK_PRODUCTS.length - 1 ? 0 : prev + 1))}
                      className="p-3 bg-white hover:bg-brand-gold hover:text-white rounded-full transition-colors border border-brand-border/40"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>

                {/* Horizontal slider box */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {MOCK_PRODUCTS.slice(sliderIndex, sliderIndex + 3).concat(
                    MOCK_PRODUCTS.slice(0, Math.max(0, 3 - (MOCK_PRODUCTS.length - sliderIndex)))
                  ).slice(0, 3).map((prod) => (
                    <ProductCard 
                      key={`new-${prod.id}`}
                      product={prod}
                      wishlisted={wishlist.some(item => item.id === prod.id)}
                      onToggleWishlist={() => handleToggleWishlist(prod)}
                      onSelect={() => handleSelectProduct(prod)}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>

              </div>
            </section>

            {/* Special Offer Promotional Countdown Banner */}
            <section className="py-20 sm:py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-brand-charcoal text-brand-cream rounded-luxury p-8 sm:p-14 relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-10 shadow-2xl">
                  
                  <div className="space-y-4 text-center md:text-left max-w-lg z-10 relative">
                    <div className="inline-flex items-center gap-2 text-brand-beige tracking-[0.2em] text-[10px] uppercase font-button font-bold">
                      <Percent size={12} className="text-brand-gold animate-bounce" /> Summer-End Clearance
                    </div>
                    <h3 className="font-serif text-3xl sm:text-5xl text-white font-medium">Up To 50% Off</h3>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed">
                      Enjoy magnificent savings on curated traditional silk sarees, linen co-ords, and accessories. Premium quality craftsmanship now within comfortable accessibility.
                    </p>
                    <button 
                      onClick={() => handleCategoryJump('all')}
                      className="bg-[#C9A227] hover:bg-white text-white hover:text-brand-charcoal px-8 py-3.5 rounded-[16px] text-[10px] font-button font-bold tracking-[0.2em] uppercase transition-colors"
                    >
                      Shop Exclusive Sale
                    </button>
                  </div>

                  {/* Ticking Clock overlay */}
                  <div className="bg-white/5 backdrop-blur-md p-6 rounded-luxury border border-white/10 shrink-0 z-10 relative text-center">
                    <span className="text-[10px] uppercase tracking-widest text-brand-beige block font-button font-semibold mb-3">Ticking Countdown Clock</span>
                    <div className="flex gap-4 items-center">
                      <div className="text-center">
                        <span className="block text-3xl font-serif font-semibold text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                        <span className="text-[8px] uppercase tracking-widest text-gray-400 font-button">Hrs</span>
                      </div>
                      <span className="text-xl font-serif text-brand-gold font-bold">:</span>
                      <div className="text-center">
                        <span className="block text-3xl font-serif font-semibold text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                        <span className="text-[8px] uppercase tracking-widest text-gray-400 font-button">Mins</span>
                      </div>
                      <span className="text-xl font-serif text-brand-gold font-bold">:</span>
                      <div className="text-center">
                        <span className="block text-3xl font-serif font-semibold text-brand-gold">{String(timeLeft.seconds).padStart(2, '0')}</span>
                        <span className="text-[8px] uppercase tracking-widest text-gray-400 font-button">Secs</span>
                      </div>
                    </div>
                  </div>

                  {/* Aesthetic Background vector blobs */}
                  <div className="absolute -top-12 -right-12 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />
                </div>
              </div>
            </section>

            {/* Lookbook Pinterest-style Gallery */}
            <section className="py-20 sm:py-24 bg-brand-cream/30 border-t border-brand-border/40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-xl mx-auto mb-16">
                  <span className="text-xs tracking-[0.3em] text-brand-gold uppercase block mb-3 font-button font-bold">Seasonal Lookbook</span>
                  <h3 className="text-3xl sm:text-4xl font-serif text-brand-charcoal font-medium">Boutique Editorial Visuals</h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-2 font-sans">Explore the aesthetic coordination drafted by our professional stylists.</p>
                </div>

                {/* Pinterest asymmetric grid layout */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {MOCK_LOOKBOOK.map((lb) => (
                    <div 
                      key={lb.id} 
                      className="group relative rounded-luxury overflow-hidden aspect-[2/3] cursor-pointer shadow-soft hover:shadow-luxury transition-all duration-500"
                    >
                      <img 
                        src={lb.image} 
                        alt={lb.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 to-transparent flex flex-col justify-end p-5 text-left">
                        <span className="text-[9px] uppercase tracking-wider text-[#C9A227] font-button font-bold">{lb.tag}</span>
                        <h5 className="font-serif text-white text-sm font-medium mt-1">{lb.title}</h5>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Instagram section */}
            <section className="py-20 sm:py-24 bg-white border-t border-brand-border/40" id="instagram">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-xl mx-auto mb-14">
                  <span className="text-xs tracking-[0.3em] text-brand-gold uppercase block mb-3 font-button font-bold">Social Runway</span>
                  <h3 className="text-3xl sm:text-4xl font-serif text-brand-charcoal font-medium">Follow #LALACreation</h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-2 font-sans">Tag your boutique ensembles to win exclusive VIP invitations.</p>
                </div>

                <div className="grid grid-cols-3 lg:grid-cols-6 gap-4">
                  {[
                    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=300',
                    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=300',
                    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=300',
                    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
                    'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=300',
                    'https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&q=80&w=300'
                  ].map((img, idx) => (
                    <div 
                      key={idx}
                      className="group relative aspect-square rounded-[12px] overflow-hidden cursor-pointer bg-brand-cream/40"
                    >
                      <img src={img} alt="Runway post" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-brand-charcoal/60 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Instagram size={18} className="text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Newsletter Subscription */}
            <section className="py-24 bg-brand-cream">
              <div className="max-w-4xl mx-auto px-4 text-center">
                <span className="text-xs tracking-[0.3em] text-brand-gold uppercase block mb-3 font-button font-bold">The Luxury Circle</span>
                <h3 className="text-3xl sm:text-4xl font-serif text-brand-charcoal font-medium">Join Our Fashion Club</h3>
                <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto mb-8 font-sans leading-relaxed">
                  Receive private invitations to seasonal clearance drops, stylist guides, and custom boutique fits.
                </p>
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Welcome! You have been added to our private club list.");
                  }} 
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                >
                  <input 
                    type="email" 
                    required
                    placeholder="Enter your email address *" 
                    className="flex-grow bg-white px-5 py-4 rounded-[18px] text-xs focus:outline-none border border-brand-border focus:border-brand-gold transition-colors font-sans"
                  />
                  <button 
                    type="submit"
                    className="bg-brand-charcoal hover:bg-brand-gold text-white px-8 py-4 rounded-[18px] text-xs font-button font-semibold tracking-widest uppercase transition-colors shadow-md"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </section>

          </div>
        )}

        {/* ==========================================
            2. SHOP VIEW (PRODUCT LISTINGS + FILTERS)
            ========================================== */}
        {currentPage === 'shop' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              
              {/* Filter Panel (Left) */}
              <div className="w-full lg:w-72 shrink-0">
                <FilterPanel 
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  maxPrice={maxPrice}
                  setMaxPrice={setMaxPrice}
                  selectedSize={selectedSize}
                  setSelectedSize={setSelectedSize}
                  selectedColor={selectedColor}
                  setSelectedColor={setSelectedColor}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                  availableCount={filteredProducts.length}
                />
              </div>

              {/* Product Listing Grid (Right) */}
              <div className="flex-grow w-full">
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-brand-border/40">
                  <p className="text-xs text-gray-500 font-sans uppercase tracking-wider">
                    Viewing <strong className="text-brand-charcoal">{filteredProducts.length}</strong> luxurious masterworks
                  </p>
                  
                  {/* Category Display name */}
                  <span className="text-xs font-serif font-semibold italic text-brand-gold">
                    {selectedCategory === 'all' ? 'All Collections' : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1) + ' Collection'}
                  </span>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="text-center py-20 bg-brand-cream/20 rounded-luxury border border-brand-border/40">
                    <p className="text-sm text-gray-500 font-sans mb-4">No gorgeous pieces match your exact filter criteria.</p>
                    <button 
                      onClick={() => {
                        setSelectedCategory('all');
                        setMaxPrice(10000);
                        setSelectedSize('all');
                        setSelectedColor('all');
                      }}
                      className="text-xs text-brand-gold hover:text-brand-charcoal font-button uppercase font-bold tracking-widest underline"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((prod) => (
                      <ProductCard 
                        key={prod.id}
                        product={prod}
                        wishlisted={wishlist.some(item => item.id === prod.id)}
                        onToggleWishlist={() => handleToggleWishlist(prod)}
                        onSelect={() => handleSelectProduct(prod)}
                        onAddToCart={handleAddToCart}
                      />
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* ==========================================
            3. PRODUCT DETAIL VIEW
            ========================================== */}
        {currentPage === 'product' && (
          <div className="animate-fadeIn">
            <ProductDetails 
              product={selectedProduct}
              relatedProducts={MOCK_PRODUCTS.filter(p => p.id !== selectedProduct.id && p.category === selectedProduct.category).concat(MOCK_PRODUCTS.filter(p => p.id !== selectedProduct.id))}
              wishlisted={wishlist.some(item => item.id === selectedProduct.id)}
              onToggleWishlist={() => handleToggleWishlist(selectedProduct)}
              onAddToCart={handleAddToCart}
              onBack={() => setCurrentPage('shop')}
            />
          </div>
        )}

        {/* ==========================================
            4. CART & CHECKOUT PAGE VIEW
            ========================================== */}
        {currentPage === 'cart' && (
          <div className="animate-fadeIn">
            <CartAndCheckout 
              cart={cart}
              onRemoveItem={handleRemoveFromCart}
              onUpdateQty={handleUpdateCartQty}
              onBackToShop={() => setCurrentPage('shop')}
              onPlaceOrder={handlePlaceOrder}
            />
          </div>
        )}

        {/* ==========================================
            5. WISHLIST VIEW
            ========================================== */}
        {currentPage === 'wishlist' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn text-left">
            <h2 className="text-3xl font-serif text-brand-charcoal mb-10 font-medium">Your Private Wishlist</h2>

            {wishlist.length === 0 ? (
              <div className="text-center py-20 bg-brand-cream/40 rounded-luxury border border-brand-border/60">
                <Heart size={44} className="mx-auto text-brand-gold mb-4" />
                <p className="text-sm text-gray-500 font-sans mb-6">No items currently reside in your personal boutique wishlist.</p>
                <button 
                  onClick={() => setCurrentPage('shop')}
                  className="bg-brand-charcoal hover:bg-brand-gold text-white transition-colors px-8 py-4 rounded-[18px] text-xs font-button font-semibold tracking-widest uppercase"
                >
                  Explore Garments
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {wishlist.map((prod) => (
                  <div key={prod.id} className="group bg-white rounded-luxury border border-brand-border/60 shadow-soft overflow-hidden flex flex-col h-full">
                    <div className="relative aspect-[3/4] overflow-hidden bg-brand-cream/30">
                      <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                      <button 
                        onClick={() => handleToggleWishlist(prod)}
                        className="absolute top-4 right-4 p-2.5 rounded-full bg-brand-gold text-white shadow-md"
                        title="Remove from Wishlist"
                      >
                        <Heart size={14} fill="currentColor" />
                      </button>
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] font-button font-semibold tracking-wider text-gray-400 uppercase">{prod.subCategory}</span>
                        <h4 
                          onClick={() => handleSelectProduct(prod)}
                          className="font-serif text-sm font-medium text-brand-charcoal hover:text-brand-gold cursor-pointer line-clamp-1 mt-1 mb-2"
                        >
                          {prod.name}
                        </h4>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t border-brand-border/30 mt-4">
                        <span className="text-xs font-semibold text-brand-charcoal font-sans">₹{prod.price.toLocaleString()}</span>
                        <button 
                          onClick={() => {
                            handleAddToCart(prod, prod.sizes[0], prod.colors[0]);
                            setCurrentPage('cart');
                          }}
                          className="bg-brand-charcoal hover:bg-brand-gold text-white text-[10px] font-button font-semibold uppercase px-4 py-2 rounded-lg transition-colors"
                        >
                          Add to Bag
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==========================================
            6. USER CLIENT DASHBOARD VIEW
            ========================================== */}
        {currentPage === 'dashboard' && (
          <div className="animate-fadeIn">
            <Dashboard onBackToShop={() => setCurrentPage('shop')} />
          </div>
        )}

        {/* ==========================================
            7. ABOUT HERITAGE STORY VIEW
            ========================================== */}
        {currentPage === 'about' && (
          <div className="max-w-4xl mx-auto px-4 py-16 space-y-16 animate-fadeIn text-left">
            <div className="text-center space-y-3">
              <span className="text-xs tracking-[0.3em] text-brand-gold uppercase block font-button font-bold">Our Curated Heritage</span>
              <h2 className="text-4xl sm:text-5xl font-serif text-brand-charcoal font-medium">LA LA Creation</h2>
              <p className="text-xs text-gray-400 tracking-[0.25em] uppercase font-sans">Lifestyle & Design</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="rounded-luxury overflow-hidden shadow-luxury aspect-[4/5] border border-brand-border/60">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000" 
                  alt="Textile designers inspecting raw silk blends" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="space-y-6">
                <h3 className="font-serif text-2xl text-brand-charcoal leading-snug font-medium">Bridging Indian Craft & Minimalist Luxury</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                  Founded with a vision to make premium, high-caliber luxury clothing accessible, LA LA Creation marries elegant traditional structures with clean, modern, and minimal sensibilities.
                </p>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                  Each piece is designed carefully in-house, sourcing only elite breathable linen blends, Mulberry silks, and organic cotton. We embrace fashion built to survive trends, focusing strictly on comfort, elegance, and durability.
                </p>
                <div className="p-4 bg-brand-cream/50 rounded-luxury border border-brand-border/40 text-xs text-brand-gold tracking-wide font-medium italic">
                  "Clothing that drapes like an extension of your own grace."
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            8. CONTACT VIEW
            ========================================== */}
        {currentPage === 'contact' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fadeIn text-left">
            <div className="text-center space-y-3 mb-16">
              <span className="text-xs tracking-[0.3em] text-brand-gold uppercase block font-button font-bold">Assistance Center</span>
              <h2 className="text-4xl font-serif text-brand-charcoal font-medium">We Are At Your Service</h2>
              <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                Have questions regarding orders, custom drapes, size guidelines, or shipping speeds? Reach our concierge team easily.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left Column Address Info */}
              <div className="lg:col-span-5 bg-brand-cream/40 p-8 sm:p-10 rounded-luxury border border-brand-border/60 space-y-8">
                <h3 className="font-serif text-2xl text-brand-charcoal font-medium">Boutique Headquarters</h3>
                
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <MapPin className="text-brand-gold shrink-0 mt-0.5" size={20} />
                    <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed">
                      LA LA Creation, Luxury Fashion Boulevard, Road No. 4, Juhu Scheme, Mumbai, Maharashtra 400049
                    </p>
                  </div>
                  <div className="flex gap-4 items-center">
                    <Phone className="text-brand-gold shrink-0" size={20} />
                    <p className="text-xs sm:text-sm text-gray-600 font-sans">+91 98765 43210</p>
                  </div>
                  <div className="flex gap-4 items-center">
                    <Mail className="text-brand-gold shrink-0" size={20} />
                    <p className="text-xs sm:text-sm text-gray-600 font-sans">concierge@lalacreation.com</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-border/40 text-xs text-gray-400">
                  <p className="font-semibold text-brand-charcoal mb-1">Hours of Service:</p>
                  <p>Monday - Saturday: 10:00 AM - 08:30 PM IST</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>

              {/* Right Column message inputs */}
              <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-luxury border border-brand-border/60 shadow-soft space-y-6">
                <h3 className="font-serif text-2xl text-brand-charcoal font-medium">Send A Private Message</h3>
                
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Message sent! Our concierge team will reply within 12 hours.");
                    (e.target as any).reset();
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      required
                      placeholder="Your Name *" 
                      className="bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans text-brand-charcoal" 
                    />
                    <input 
                      type="email" 
                      required
                      placeholder="Your Email *" 
                      className="bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans text-brand-charcoal" 
                    />
                  </div>
                  
                  <input 
                    type="text" 
                    required
                    placeholder="Subject Topic *" 
                    className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans text-brand-charcoal" 
                  />
                  
                  <textarea 
                    rows={5} 
                    required
                    placeholder="Describe your inquiry (order code, size queries, custom fits)... *" 
                    className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans text-brand-charcoal" 
                  />
                  
                  <button 
                    type="submit"
                    className="bg-brand-charcoal hover:bg-brand-gold text-white font-button text-xs font-semibold tracking-widest uppercase py-4 px-8 rounded-[18px] transition-colors"
                  >
                    Transmit Message
                  </button>
                </form>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* FULL RESPONSIVE BRANDEE EDITORIAL FOOTER */}
      <Footer 
        setCurrentPage={setCurrentPage}
        onSelectCategory={setSelectedCategory}
      />

      {/* Floating Mobile Sticky bottom-navigation bar (Only visible on screens <= md) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-brand-border/60 py-3.5 px-4 flex justify-around items-center md:hidden shadow-lg">
        
        <button 
          onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
          className={`flex flex-col items-center gap-1 transition-colors ${currentPage === 'home' ? 'text-[#C9A227]' : 'text-gray-400 hover:text-brand-charcoal'}`}
        >
          <span className="text-[10px] font-button font-bold tracking-widest uppercase">Home</span>
        </button>

        <button 
          onClick={() => { setSelectedCategory('all'); setCurrentPage('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
          className={`flex flex-col items-center gap-1 transition-colors ${currentPage === 'shop' ? 'text-[#C9A227]' : 'text-gray-400 hover:text-brand-charcoal'}`}
        >
          <span className="text-[10px] font-button font-bold tracking-widest uppercase">Browse</span>
        </button>

        <button 
          onClick={() => { setCurrentPage('wishlist'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
          className={`flex flex-col items-center gap-1 transition-colors relative ${currentPage === 'wishlist' ? 'text-[#C9A227]' : 'text-gray-400 hover:text-brand-charcoal'}`}
        >
          <span className="text-[10px] font-button font-bold tracking-widest uppercase">Wishlist</span>
          {wishlist.length > 0 && (
            <span className="absolute -top-1 right-0 bg-brand-gold w-1.5 h-1.5 rounded-full" />
          )}
        </button>

        <button 
          onClick={() => { setCurrentPage('cart'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
          className={`flex flex-col items-center gap-1 transition-colors relative ${currentPage === 'cart' ? 'text-[#C9A227]' : 'text-gray-400 hover:text-brand-charcoal'}`}
        >
          <span className="text-[10px] font-button font-bold tracking-widest uppercase">My Bag</span>
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-brand-charcoal text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          )}
        </button>
      </div>

    </div>
  );
}
