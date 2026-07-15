import { Product } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'lala-saree-1',
    name: 'Aurelia Silk Organza Saree',
    category: 'ethnic',
    subCategory: 'Sarees',
    price: 4899,
    originalPrice: 8499,
    rating: 4.9,
    reviewsCount: 142,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
    description: 'A diaphanous, premium organza saree woven with pure silk threads. Features delicate, handcrafted gold zari border work and a matching raw silk blouse piece. A masterpiece of luxury and grace.',
    sizes: ['Free Size'],
    colors: [
      { name: 'Champagne Gold', hex: '#C9A227' },
      { name: 'Ivory Cream', hex: '#FFF8F3' }
    ],
    specs: {
      Fabric: 'Premium Organza Silk',
      Occasion: 'Party Wear / Festive',
      Care: 'Dry Clean Only',
      Fit: 'Elegant Drape'
    },
    inStock: true,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: false,
    discountTag: '42% OFF'
  },
  {
    id: 'lala-coord-1',
    name: 'Monaco Tailored Linen Co-ord',
    category: 'western',
    subCategory: 'Co-ord Sets',
    price: 3499,
    originalPrice: 4999,
    rating: 4.8,
    reviewsCount: 96,
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000',
    description: 'This chic double-breasted linen waistcoat is paired with high-waisted wide-leg trousers for a tailored aesthetic. Breathable, structured, and perfect for resort style or warm afternoons.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Champagne Beige', hex: '#F7E7CE' },
      { name: 'Midnight Charcoal', hex: '#1E1E1E' }
    ],
    specs: {
      Fabric: 'Organic Linen-Cotton Blend',
      Occasion: 'Casual Wear / Cruise',
      Sleeve: 'Sleeveless',
      'Neck Type': 'V-Neck Lapel',
      Fit: 'Tailored Wide-Leg'
    },
    inStock: true,
    isTrending: true,
    isBestSeller: false,
    isNewArrival: true,
    discountTag: '30% OFF'
  },
  {
    id: 'lala-kurti-1',
    name: 'Kashmiri Hand-Embroidered Kurti',
    category: 'ethnic',
    subCategory: 'Kurtis',
    price: 2890,
    originalPrice: 4200,
    rating: 4.7,
    reviewsCount: 78,
    images: [
      'https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000',
    description: 'Crafted from ultra-soft georgette, this stunning kurti showcases detailed Aari hand-embroidery directly from local Kashmiri artisans. Lightweight, luxurious, and timelessly traditional.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Peach Cream', hex: '#FFF8F3' },
      { name: 'Sunset Rose', hex: '#E5A99E' }
    ],
    specs: {
      Fabric: 'Premium Faux Georgette',
      Occasion: 'Office Wear / Casual Wear',
      Sleeve: 'Three-Quarter Sleeves',
      'Neck Type': 'Round Neck',
      Fit: 'Straight A-Line'
    },
    inStock: true,
    isTrending: false,
    isBestSeller: true,
    isNewArrival: false,
    discountTag: '31% OFF'
  },
  {
    id: 'lala-dress-1',
    name: 'Sienna Plissé Editorial Gown',
    category: 'party',
    subCategory: 'Party Wear',
    price: 6400,
    originalPrice: 9999,
    rating: 5.0,
    reviewsCount: 52,
    images: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1000'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1000',
    description: 'A magnificent party gown highlighting delicate micro-pleated layers, an asymmetric halter neck, and a sweeping satin ribbon tie. Tailored to captivate at any luxury event.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Gold Champagne', hex: '#C9A227' },
      { name: 'Burgundy Crimson', hex: '#800020' }
    ],
    specs: {
      Fabric: 'Pleated Satin Georgette',
      Occasion: 'Party Wear / Evening Gala',
      Sleeve: 'Sleeveless',
      'Neck Type': 'Halter Neck',
      Fit: 'Flowy Empire Waist'
    },
    inStock: true,
    isTrending: true,
    isBestSeller: false,
    isNewArrival: true,
    discountTag: '35% OFF'
  },
  {
    id: 'lala-suit-1',
    name: 'Anarkali Chanderi Silk Set',
    category: 'ethnic',
    subCategory: 'Chudithars',
    price: 5200,
    originalPrice: 7999,
    rating: 4.8,
    reviewsCount: 112,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&q=80&w=1000'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&q=80&w=1000',
    description: 'A regal Chanderi silk Anarkali suit set, adorned with gold gota patti embroidery on the neckline, paired with elegant churidar pants and a sheer designer organza dupatta.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Sunset Ivory', hex: '#FFF8F3' },
      { name: 'Luxury Gold', hex: '#C9A227' }
    ],
    specs: {
      Fabric: 'Chanderi Silk',
      Occasion: 'Festive / Weddings',
      Sleeve: 'Full Sleeves',
      'Neck Type': 'Keyhole Neck',
      Fit: 'Voluminous Flare'
    },
    inStock: true,
    isTrending: false,
    isBestSeller: true,
    isNewArrival: true,
    discountTag: 'New'
  },
  {
    id: 'lala-top-1',
    name: 'Satin Pleated Crepe Top',
    category: 'office',
    subCategory: 'Tops',
    price: 1899,
    originalPrice: 2999,
    rating: 4.6,
    reviewsCount: 64,
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000',
    description: 'A luxurious satin crepe top featuring architectural pleats on the shoulders, a mock neck, and a tailored keyhole back. Exudes professional sophistication and minimal luxury.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Onyx Black', hex: '#1E1E1E' },
      { name: 'Blush Cream', hex: '#FFF8F3' }
    ],
    specs: {
      Fabric: 'Premium Satin Crepe',
      Occasion: 'Office Wear / Casual',
      Sleeve: 'Long Sleeves with French Cuffs',
      'Neck Type': 'Mock Neck',
      Fit: 'Relaxed Tailored'
    },
    inStock: true,
    isTrending: true,
    isBestSeller: false,
    isNewArrival: false,
    discountTag: '36% OFF'
  },
  {
    id: 'lala-maternity-1',
    name: 'Empress Silk Maternity Wrap Gown',
    category: 'maternity',
    subCategory: 'Maternity Wear',
    price: 4200,
    originalPrice: 5999,
    rating: 4.9,
    reviewsCount: 38,
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
    description: 'A luxurious silk-blend wrap dress specially tailored to adapt gracefully. Features an adjustable velvet tie and an ultra-soft inner lining that prioritize sublime comfort without sacrificing supreme style.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Sage Mint', hex: '#A2B997' },
      { name: 'Dusty Peach', hex: '#E5A99E' }
    ],
    specs: {
      Fabric: 'Silk Mulberry Blend',
      Occasion: 'Casual Wear / Baby Shower',
      Sleeve: 'Flutter Sleeve',
      'Neck Type': 'Surplice V-Neck',
      Fit: 'Adjustable Wrap'
    },
    inStock: true,
    isTrending: false,
    isBestSeller: false,
    isNewArrival: true,
    discountTag: '30% OFF'
  },
  {
    id: 'lala-jewelry-1',
    name: 'Baroque Pearl Choker & Earrings Set',
    category: 'accessories',
    subCategory: 'Accessories',
    price: 2100,
    originalPrice: 3500,
    rating: 4.9,
    reviewsCount: 82,
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1000'
    ],
    hoverImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1000',
    description: 'Exquisite baroque fresh-water pearls hand-strung with a 24k gold-plated luxury clasp. Complete with beautiful drop earrings, delivering an aura of high fashion editorial prestige.',
    sizes: ['One Size'],
    colors: [
      { name: 'Pearl Gold', hex: '#C9A227' }
    ],
    specs: {
      Fabric: 'Fresh Water Pearl & 24k Gold Plated Brass',
      Occasion: 'Party Wear / Formal Galas',
      Fit: 'Adjustable Clasp'
    },
    inStock: true,
    isTrending: true,
    isBestSeller: true,
    isNewArrival: false,
    discountTag: '40% OFF'
  }
];

export const MOCK_REVIEWS = [
  {
    id: 'rev-1',
    userName: 'Kavita Iyer',
    rating: 5,
    date: 'July 10, 2026',
    comment: 'An absolutely stunning saree. The drapes are extremely fluid and the gold detailing is subtle, refined, and looks very high-end. I wore it for my anniversary dinner and received endless compliments.',
    userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'rev-2',
    userName: 'Malini Hegde',
    rating: 5,
    date: 'July 05, 2026',
    comment: 'The tailored linen co-ord set fits like a glove! Unbelievable fabric quality—incredibly soft against the skin, heavy drape, and keeps me remarkably cool. I am shopping for more colors!',
    userImage: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'rev-3',
    userName: 'Sherin Samuel',
    rating: 4,
    date: 'June 28, 2026',
    comment: 'Beautiful Kashmiri hand embroidery kurti. Clean stitches, looks handmade and authentic. Highly recommend LA LA Creation for their dedication to real craft.',
    userImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=200'
  }
];

export const MOCK_LOOKBOOK = [
  {
    id: 'lb-1',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800',
    title: 'Ethereal Grace',
    tag: 'Resort Wear'
  },
  {
    id: 'lb-2',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
    title: 'Heritage Revitalized',
    tag: 'Classic Sarees'
  },
  {
    id: 'lb-3',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
    title: 'Modern Silhouette',
    tag: 'Co-ord Sets'
  },
  {
    id: 'lb-4',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800',
    title: 'Monochromatic Lux',
    tag: 'Office wear'
  }
];
