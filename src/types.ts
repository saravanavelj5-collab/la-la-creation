export interface Product {
  id: string;
  name: string;
  category: 'ethnic' | 'western' | 'party' | 'office' | 'casual' | 'plus-size' | 'maternity' | 'accessories';
  subCategory: string; // e.g. 'Sarees', 'Kurtis', 'Co-ord Sets', 'Tops', 'Palazzo'
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  images: string[]; // multi-image gallery support
  hoverImage?: string; // for hover second image effect
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  specs: {
    Fabric?: string;
    Occasion?: string;
    Sleeve?: string;
    'Neck Type'?: string;
    Fit?: string;
    Care?: string;
  };
  inStock: boolean;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  discountTag?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  userImage?: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Returned';
  items: {
    productName: string;
    quantity: number;
    price: number;
    image: string;
    size: string;
    color: string;
  }[];
  shippingAddress: string;
  trackingNumber?: string;
}
