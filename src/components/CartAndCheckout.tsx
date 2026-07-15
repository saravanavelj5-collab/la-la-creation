import React, { useState } from 'react';
import { ShoppingBag, Trash2, Lock, Check, CreditCard, Gift, ArrowRight, ChevronLeft, MapPin, Truck } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartAndCheckoutProps {
  cart: CartItem[];
  onRemoveItem: (id: string, size: string, colorHex: string) => void;
  onUpdateQty: (idx: number, change: number) => void;
  onBackToShop: () => void;
  onPlaceOrder: (shippingAddress: string) => void;
}

export default function CartAndCheckout({
  cart,
  onRemoveItem,
  onUpdateQty,
  onBackToShop,
  onPlaceOrder
}: CartAndCheckoutProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'payment' | 'success'>('cart');
  
  // Promo code states
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState('');

  // Shipping Form states
  const [shippingForm, setShippingForm] = useState({
    firstName: 'Sherin',
    lastName: 'Samuel',
    street: 'Suite 402, Sea Glimpse Apt, Carter Road',
    city: 'Bandra West, Mumbai',
    state: 'Maharashtra',
    zip: '400050',
    phone: '+91 98765 43210'
  });

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [cardDetails, setCardDetails] = useState({ number: '', name: '', expiry: '', cvv: '' });

  // Math Calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const shippingCost = subtotal > 1999 ? 0 : 150;
  const grandTotal = subtotal - discountAmount + shippingCost;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'LALA10') {
      setDiscountPercent(10);
      setAppliedPromo('LALA10');
      setPromoCode('');
      alert("Promo Applied! You have unlocked 10% Boutique Discount.");
    } else if (code === 'GOLD20') {
      setDiscountPercent(20);
      setAppliedPromo('GOLD20');
      setPromoCode('');
      alert("VIP Promo Applied! You have unlocked 20% Luxury Discount.");
    } else {
      alert("Invalid boutique promo code. Try 'LALA10' or 'GOLD20'.");
    }
  };

  const handlePlaceFinalOrder = () => {
    const fullAddress = `${shippingForm.street}, ${shippingForm.city}, ${shippingForm.state} - ${shippingForm.zip}`;
    onPlaceOrder(fullAddress);
    setCheckoutStep('success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* CHECKOUT STEP HEADER INDICATORS */}
      {checkoutStep !== 'success' && (
        <div className="flex justify-between items-center max-w-xl mx-auto mb-16 relative">
          {[
            { id: 'cart', name: 'Your Bag' },
            { id: 'shipping', name: 'Shipping' },
            { id: 'payment', name: 'Secure Payment' }
          ].map((step, idx) => {
            const stepsKeys = ['cart', 'shipping', 'payment'];
            const currentIdx = stepsKeys.indexOf(checkoutStep);
            const thisIdx = stepsKeys.indexOf(step.id);
            const isCompleted = thisIdx < currentIdx;
            const isActive = checkoutStep === step.id;

            return (
              <div key={step.id} className="flex flex-col items-center flex-1 relative z-10">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-brand-gold text-white shadow-luxury' 
                    : isActive 
                      ? 'bg-brand-charcoal text-white ring-4 ring-brand-beige' 
                      : 'bg-brand-cream border border-brand-border text-gray-400'
                }`}>
                  {isCompleted ? <Check size={14} /> : idx + 1}
                </div>
                <span className={`text-[10px] uppercase tracking-[0.2em] mt-2.5 font-button font-medium ${
                  isActive ? 'text-brand-gold font-bold' : 'text-gray-400'
                }`}>
                  {step.name}
                </span>
              </div>
            );
          })}
          {/* Progress Connecting Line */}
          <div className="absolute top-4.5 left-10 right-10 h-0.5 bg-brand-border -z-0" />
        </div>
      )}

      {/* VIEW RENDERED BY CURRENT CHECKOUT STEP */}
      {checkoutStep === 'cart' && (
        <div>
          <h2 className="text-3xl font-serif text-brand-charcoal mb-10">Your Selection Bag</h2>

          {cart.length === 0 ? (
            <div className="text-center py-20 bg-brand-cream/40 rounded-luxury border border-brand-border/60">
              <ShoppingBag size={48} className="mx-auto text-brand-gold mb-4" />
              <p className="text-sm text-gray-500 font-sans mb-6">Your luxury shopping bag is currently empty.</p>
              <button 
                onClick={onBackToShop}
                className="bg-brand-charcoal hover:bg-brand-gold text-white hover:text-white transition-colors px-8 py-4 rounded-[18px] text-xs font-button font-semibold tracking-widest uppercase"
              >
                Start Collecting
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left Column: Cart items list */}
              <div className="lg:col-span-8 space-y-5">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex gap-5 p-5 bg-white rounded-luxury border border-brand-border/60 shadow-soft">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-20 h-28 object-cover rounded-[12px] border border-brand-border/40" referrerPolicy="no-referrer" />
                    
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-4">
                          <h4 className="font-serif text-base font-medium text-brand-charcoal">{item.product.name}</h4>
                          <button 
                            onClick={() => onRemoveItem(item.product.id, item.selectedSize, item.selectedColor.hex)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1 font-sans">
                          Size: <span className="text-brand-charcoal font-semibold">{item.selectedSize}</span> / 
                          Color: <span className="text-brand-charcoal font-semibold">{item.selectedColor.name}</span>
                        </p>
                      </div>

                      <div className="flex justify-between items-end mt-4">
                        <span className="text-xs sm:text-sm font-semibold text-brand-charcoal font-sans">
                          ₹{item.product.price.toLocaleString()}
                        </span>

                        {/* Interactive Quantity Adjuster */}
                        <div className="flex items-center border border-brand-border rounded-full px-2.5 py-1 gap-3.5 bg-brand-cream/30">
                          <button 
                            onClick={() => onUpdateQty(idx, -1)}
                            className="text-gray-500 hover:text-brand-gold font-bold px-1"
                          >
                            -
                          </button>
                          <span className="text-xs font-semibold font-mono text-brand-charcoal">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQty(idx, 1)}
                            className="text-gray-500 hover:text-brand-gold font-bold px-1"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column: Order price summary & promo codes */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Coupon Code section */}
                <div className="bg-white p-6 rounded-luxury border border-brand-border/60 shadow-soft">
                  <h4 className="text-[10px] font-button font-bold tracking-[0.2em] uppercase text-brand-charcoal mb-4 flex items-center gap-2">
                    <Gift size={14} className="text-brand-gold" /> Offer Vouchers
                  </h4>
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="e.g. LALA10 or GOLD20" 
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-grow bg-brand-cream/40 border border-brand-border px-4 py-2.5 rounded-[12px] text-xs font-sans text-brand-charcoal focus:outline-none focus:border-brand-gold placeholder:text-gray-400"
                    />
                    <button 
                      type="submit"
                      className="bg-brand-charcoal hover:bg-brand-gold text-white text-[10px] font-button font-semibold tracking-widest uppercase px-5 py-2.5 rounded-[12px] transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                  {appliedPromo && (
                    <div className="mt-3 text-[10px] font-semibold text-green-600 bg-green-50 p-2.5 rounded-[8px] flex justify-between items-center">
                      <span>Promo "{appliedPromo}" Applied! ({discountPercent}%)</span>
                      <button onClick={() => { setDiscountPercent(0); setAppliedPromo(''); }} className="underline uppercase tracking-wider">Remove</button>
                    </div>
                  )}
                  <p className="text-[9px] text-gray-400 mt-3 font-sans">
                    Use VIP code <strong className="text-brand-gold font-bold font-mono">GOLD20</strong> to get 20% discount or <strong className="text-brand-gold font-bold font-mono">LALA10</strong> for 10% discount.
                  </p>
                </div>

                {/* Subtotal summary panel */}
                <div className="bg-brand-cream/40 p-6 sm:p-8 rounded-luxury border border-brand-border/60 space-y-5">
                  <h3 className="font-serif text-lg text-brand-charcoal border-b border-brand-border pb-3.5 font-medium">Order Subtotal</h3>
                  
                  <div className="space-y-3.5 text-xs text-gray-600 font-sans">
                    <div className="flex justify-between">
                      <span>Bag Items Value</span>
                      <span className="font-semibold text-brand-charcoal">₹{subtotal.toLocaleString()}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-green-600 font-medium">
                        <span>Boutique Discounts</span>
                        <span>-₹{discountAmount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Express Shipping</span>
                      {shippingCost === 0 ? (
                        <span className="text-green-600 font-semibold tracking-wide">FREE</span>
                      ) : (
                        <span>₹{shippingCost.toLocaleString()}</span>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-brand-border pt-4 flex justify-between text-base font-semibold text-brand-charcoal font-sans">
                    <span>Grand Total</span>
                    <span className="text-lg">₹{grandTotal.toLocaleString()}</span>
                  </div>

                  <button 
                    onClick={() => setCheckoutStep('shipping')}
                    className="w-full bg-brand-charcoal hover:bg-brand-gold text-white hover:text-white transition-all duration-300 py-4 rounded-[18px] text-xs font-button font-semibold tracking-widest uppercase shadow-luxury flex items-center justify-center gap-2"
                  >
                    Proceed to Delivery <Lock size={14} />
                  </button>
                </div>

              </div>
            </div>
          )}
        </div>
      )}

      {/* STEP 2: SHIPPING ADDRESS ENTRY */}
      {checkoutStep === 'shipping' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-4xl mx-auto items-start">
          
          {/* Shipping Form Left */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-luxury border border-brand-border/60 shadow-soft space-y-6">
            <h3 className="font-serif text-2xl text-brand-charcoal pb-2 border-b border-brand-border/40 font-medium">Delivery Destination</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[9px] uppercase tracking-wider text-gray-400 mb-1.5 font-button">First Name *</label>
                <input 
                  type="text" 
                  value={shippingForm.firstName} 
                  onChange={(e) => setShippingForm({ ...shippingForm, firstName: e.target.value })}
                  className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans"
                />
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-wider text-gray-400 mb-1.5 font-button">Last Name *</label>
                <input 
                  type="text" 
                  value={shippingForm.lastName} 
                  onChange={(e) => setShippingForm({ ...shippingForm, lastName: e.target.value })}
                  className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans"
                />
              </div>
            </div>

            <div>
              <label className="block text-[9px] uppercase tracking-wider text-gray-400 mb-1.5 font-button">Street Address *</label>
              <input 
                type="text" 
                value={shippingForm.street} 
                onChange={(e) => setShippingForm({ ...shippingForm, street: e.target.value })}
                className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2">
                <label className="block text-[9px] uppercase tracking-wider text-gray-400 mb-1.5 font-button">City *</label>
                <input 
                  type="text" 
                  value={shippingForm.city} 
                  onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                  className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans"
                />
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-wider text-gray-400 mb-1.5 font-button">Postal Code *</label>
                <input 
                  type="text" 
                  value={shippingForm.zip} 
                  onChange={(e) => setShippingForm({ ...shippingForm, zip: e.target.value })}
                  className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[9px] uppercase tracking-wider text-gray-400 mb-1.5 font-button">State *</label>
                <input 
                  type="text" 
                  value={shippingForm.state} 
                  onChange={(e) => setShippingForm({ ...shippingForm, state: e.target.value })}
                  className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans"
                />
              </div>
              <div>
                <label className="block text-[9px] uppercase tracking-wider text-gray-400 mb-1.5 font-button">Mobile Number *</label>
                <input 
                  type="text" 
                  value={shippingForm.phone} 
                  onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                  className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans"
                />
              </div>
            </div>

            {/* Navigation back and forth */}
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => setCheckoutStep('cart')}
                className="w-1/3 border border-brand-border hover:border-brand-charcoal text-brand-charcoal text-xs font-button font-semibold tracking-widest uppercase py-4 rounded-[18px] transition-colors"
              >
                Back
              </button>
              <button 
                onClick={() => setCheckoutStep('payment')}
                className="w-2/3 bg-brand-charcoal hover:bg-brand-gold text-white text-xs font-button font-semibold tracking-widest uppercase py-4 rounded-[18px] transition-colors shadow-luxury"
              >
                Continue to Payment
              </button>
            </div>
          </div>

          {/* Right Column simple order review card */}
          <div className="lg:col-span-4 bg-brand-cream/40 p-6 rounded-luxury border border-brand-border/60 space-y-4">
            <h4 className="font-serif text-sm font-semibold text-brand-charcoal border-b border-brand-border/40 pb-2">Bag Items ({cart.length})</h4>
            <div className="space-y-3.5 max-h-60 overflow-y-auto pr-2">
              {cart.map((item, idx) => (
                <div key={idx} className="flex gap-3 text-xs items-center">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-10 h-14 object-cover rounded-[6px]" referrerPolicy="no-referrer" />
                  <div className="flex-grow">
                    <h5 className="font-serif text-[11px] font-semibold line-clamp-1">{item.product.name}</h5>
                    <span className="text-[10px] text-gray-400 font-sans">Size: {item.selectedSize} / Qty: {item.quantity}</span>
                  </div>
                  <span className="font-semibold text-[11px] font-sans">₹{item.product.price.toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-brand-border/40 pt-4 text-xs font-sans space-y-1.5 text-gray-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discounts</span>
                  <span>-₹{discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-brand-charcoal pt-1.5 border-t border-brand-border/20 text-sm">
                <span>Final Amount</span>
                <span>₹{grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* STEP 3: PAYMENT METHOD CHOOSE */}
      {checkoutStep === 'payment' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-4xl mx-auto items-start">
          
          {/* Payment selector and forms left */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-luxury border border-brand-border/60 shadow-soft space-y-6">
            <h3 className="font-serif text-2xl text-brand-charcoal pb-2 border-b border-brand-border/40 font-medium">Payment Protocol</h3>
            
            <div className="space-y-3">
              {[
                { id: 'upi', name: 'UPI Gateway (Instant & Secure)', icon: <Check size={14} className="text-green-500" /> },
                { id: 'card', name: 'Credit or Debit Card', icon: <CreditCard size={15} /> },
                { id: 'cod', name: 'Cash on Delivery (Standard)', icon: <Truck size={15} /> }
              ].map((pm) => (
                <label 
                  key={pm.id} 
                  className={`flex items-center gap-3.5 p-4 rounded-[14px] border cursor-pointer transition-all ${
                    paymentMethod === pm.id 
                      ? 'border-brand-gold bg-brand-cream/40 shadow-sm font-semibold' 
                      : 'border-brand-border hover:bg-brand-cream/10'
                  }`}
                >
                  <input 
                    type="radio" 
                    name="payOpt"
                    checked={paymentMethod === pm.id}
                    onChange={() => setPaymentMethod(pm.id as any)}
                    className="accent-brand-gold w-4 h-4"
                  />
                  <span className="text-xs uppercase tracking-wider font-button text-brand-charcoal flex items-center gap-2">
                    {pm.icon}
                    {pm.name}
                  </span>
                </label>
              ))}
            </div>

            {/* Conditional Card inputs */}
            {paymentMethod === 'card' && (
              <div className="p-5 rounded-[14px] border border-brand-border bg-brand-cream/10 space-y-4 animate-fadeIn">
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-gray-400 mb-1 font-button">Card Number</label>
                  <input 
                    type="text" 
                    placeholder="XXXX XXXX XXXX XXXX" 
                    value={cardDetails.number}
                    onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                    className="w-full bg-white px-4 py-2.5 rounded-[10px] text-xs border border-brand-border focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-gray-400 mb-1 font-button">Expiry Date</label>
                    <input 
                      type="text" 
                      placeholder="MM/YY" 
                      value={cardDetails.expiry}
                      onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                      className="w-full bg-white px-4 py-2.5 rounded-[10px] text-xs border border-brand-border focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-gray-400 mb-1 font-button">Secure CVV</label>
                    <input 
                      type="password" 
                      placeholder="***" 
                      maxLength={3}
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                      className="w-full bg-white px-4 py-2.5 rounded-[10px] text-xs border border-brand-border focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* UPI specific text */}
            {paymentMethod === 'upi' && (
              <div className="p-4 rounded-[14px] border border-brand-border bg-brand-cream/15 text-[11px] text-gray-500 leading-relaxed font-sans animate-fadeIn">
                Upon order placement, a secure UPI request will be sent instantly to your linked mobile app (GPay/PhonePe/Paytm) for immediate approval. Safe, fluid, and encrypted.
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => setCheckoutStep('shipping')}
                className="w-1/3 border border-brand-border hover:border-brand-charcoal text-brand-charcoal text-xs font-button font-semibold tracking-widest uppercase py-4 rounded-[18px] transition-colors"
              >
                Back
              </button>
              <button 
                onClick={handlePlaceFinalOrder}
                className="w-2/3 bg-brand-gold hover:bg-brand-charcoal text-white text-xs font-button font-semibold tracking-widest uppercase py-4 rounded-[18px] transition-colors shadow-luxury"
              >
                Confirm Order Payment (₹{grandTotal.toLocaleString()})
              </button>
            </div>
          </div>

          {/* Right side billing card */}
          <div className="lg:col-span-4 bg-brand-cream/40 p-6 rounded-luxury border border-brand-border/60 space-y-4 font-sans text-xs">
            <h4 className="font-serif text-sm font-semibold text-brand-charcoal border-b border-brand-border/40 pb-2">Delivery Summary</h4>
            <div className="space-y-1 text-gray-600">
              <p className="font-semibold text-brand-charcoal">{shippingForm.firstName} {shippingForm.lastName}</p>
              <p>{shippingForm.street}</p>
              <p>{shippingForm.city}, {shippingForm.state} - {shippingForm.zip}</p>
              <p className="pt-2 text-gray-400 font-mono">Mobile: {shippingForm.phone}</p>
            </div>
          </div>

        </div>
      )}

      {/* STEP 4: SUCCESS CONGRATULATIONS PAGE */}
      {checkoutStep === 'success' && (
        <div className="max-w-xl mx-auto bg-white p-10 sm:p-14 rounded-luxury border border-brand-border shadow-luxury text-center space-y-7 animate-scaleUp">
          <div className="w-18 h-18 bg-brand-cream text-brand-gold rounded-full flex items-center justify-center mx-auto shadow-luxury border-2 border-brand-gold/10">
            <Check size={32} strokeWidth={2.5} />
          </div>
          
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C9A227] font-semibold font-button block">Boutique Purchase Successful</span>
            <h3 className="font-serif text-3xl text-brand-charcoal">Your Wardrobe is Ready</h3>
          </div>

          <p className="text-xs text-gray-500 font-sans max-w-sm mx-auto leading-relaxed">
            Thank you for selecting **LA LA Creation Lifestyle & Design**. A secure confirmation ticket and a live dispatch invoice have been transmitted to your email address: 
            <strong className="text-brand-charcoal font-semibold block mt-1">sherin.samuel@lalacreation.com</strong>
          </p>

          <div className="p-4 rounded-[14px] bg-brand-cream/40 border border-brand-border/40 text-left space-y-2 text-xs font-sans max-w-md mx-auto">
            <div className="flex justify-between text-gray-500">
              <span>Delivery Status</span>
              <span className="text-green-600 font-semibold uppercase tracking-wider text-[10px]">Processing</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Estimated Delivery</span>
              <span className="text-brand-charcoal font-semibold">2-4 Business Days</span>
            </div>
          </div>

          <div className="pt-4">
            <button 
              onClick={() => {
                setCheckoutStep('cart');
                onBackToShop();
              }}
              className="bg-brand-charcoal hover:bg-brand-gold text-white font-button text-xs font-semibold tracking-widest uppercase px-8 py-4 rounded-[18px] transition-colors shadow-md"
            >
              Continue Collecting Clothes
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
