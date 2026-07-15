import React, { useState } from 'react';
import { User, ShoppingBag, MapPin, Shield, Check, Truck, Box, RotateCcw } from 'lucide-react';
import { Order } from '../types';

interface DashboardProps {
  onBackToShop: () => void;
}

export default function Dashboard({ onBackToShop }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses'>('profile');

  // Real-time editable user profile details
  const [profile, setProfile] = useState({
    firstName: 'Sherin',
    lastName: 'Samuel',
    email: 'sherin.samuel@lalacreation.com',
    phone: '+91 98765 43210',
    tier: 'Prestige VIP Member',
    joined: 'Jan 2026'
  });

  const [savedAddresses, setSavedAddresses] = useState([
    { id: '1', title: 'Home Address', street: 'Suite 402, Sea Glimpse Apt, Carter Road', city: 'Bandra West, Mumbai', state: 'Maharashtra', zip: '400050', isDefault: true },
    { id: '2', title: 'Office Address', street: '12th Floor, Maker Chambers VI, Nariman Point', city: 'Mumbai', state: 'Maharashtra', zip: '400021', isDefault: false }
  ]);

  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'LALA-92842',
      date: 'July 11, 2026',
      total: 4899,
      status: 'Shipped',
      trackingNumber: 'AWB-892410402',
      shippingAddress: 'Suite 402, Sea Glimpse Apt, Carter Road, Bandra West, Mumbai, Maharashtra 400050',
      items: [
        {
          productName: 'Aurelia Silk Organza Saree',
          quantity: 1,
          price: 4899,
          image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=200',
          size: 'Free Size',
          color: 'Champagne Gold'
        }
      ]
    },
    {
      id: 'LALA-78324',
      date: 'June 18, 2026',
      total: 1899,
      status: 'Delivered',
      shippingAddress: 'Suite 402, Sea Glimpse Apt, Carter Road, Bandra West, Mumbai, Maharashtra 400050',
      items: [
        {
          productName: 'Satin Pleated Crepe Top',
          quantity: 1,
          price: 1899,
          image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=200',
          size: 'M',
          color: 'Blush Cream'
        }
      ]
    }
  ]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Profile configurations saved securely!");
  };

  const handleDeleteAddress = (id: string) => {
    setSavedAddresses(savedAddresses.filter(addr => addr.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h2 className="text-3xl font-serif text-brand-charcoal">Prestige Client Account</h2>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Welcome back, {profile.firstName}! Since {profile.joined} • <span className="text-[#C9A227] font-semibold">{profile.tier}</span>
          </p>
        </div>
        <button 
          onClick={onBackToShop}
          className="bg-brand-charcoal hover:bg-brand-gold text-white text-xs font-button font-semibold tracking-widest uppercase px-6 py-3.5 rounded-[12px] transition-colors shadow-luxury"
        >
          Continue Shopping
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side Tab Navigation */}
        <div className="lg:col-span-3 space-y-2">
          {[
            { id: 'profile', name: 'Profile Information', icon: <User size={15} /> },
            { id: 'orders', name: 'Order History', icon: <ShoppingBag size={15} /> },
            { id: 'addresses', name: 'Saved Addresses', icon: <MapPin size={15} /> }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-3 w-full text-left px-5 py-4 rounded-[12px] text-xs font-button font-medium tracking-wider uppercase transition-all ${
                activeTab === tab.id 
                  ? 'bg-brand-cream text-brand-gold font-bold border-l-4 border-brand-gold shadow-sm' 
                  : 'text-gray-500 hover:bg-brand-cream/40'
              }`}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Right Side Content Body */}
        <div className="lg:col-span-9 bg-white p-6 sm:p-8 rounded-luxury border border-brand-border/60 shadow-soft">
          
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl border-b border-brand-border pb-4 mb-6">Profile Settings</h3>
              
              <form onSubmit={handleProfileSave} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-button">First Name</label>
                    <input 
                      type="text" 
                      value={profile.firstName} 
                      onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                      className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans text-brand-charcoal"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-button">Last Name</label>
                    <input 
                      type="text" 
                      value={profile.lastName} 
                      onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                      className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans text-brand-charcoal"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-button">Email Address</label>
                    <input 
                      type="email" 
                      value={profile.email} 
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans text-brand-charcoal"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-button">Contact Phone</label>
                    <input 
                      type="text" 
                      value={profile.phone} 
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full bg-brand-cream/30 px-4 py-3 rounded-[12px] text-xs border border-brand-border focus:outline-none focus:border-brand-gold font-sans text-brand-charcoal"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="bg-brand-charcoal hover:bg-brand-gold text-white font-button text-[10px] tracking-widest uppercase py-3.5 px-8 rounded-[12px] transition-colors font-semibold shadow-md"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ORDERS HISTORY TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl border-b border-brand-border pb-4 mb-6">Recent Orders</h3>
              
              {orders.length === 0 ? (
                <div className="text-center py-12 text-gray-400 font-sans">
                  No orders found in history.
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((ord) => (
                    <div key={ord.id} className="border border-brand-border rounded-[18px] overflow-hidden bg-brand-cream/10">
                      
                      {/* Order metadata banner */}
                      <div className="bg-brand-cream/50 px-6 py-4 border-b border-brand-border flex flex-wrap justify-between gap-4 text-xs font-sans">
                        <div>
                          <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Date Placed</span>
                          <span className="font-semibold text-brand-charcoal">{ord.date}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Order ID</span>
                          <span className="font-semibold text-brand-charcoal font-mono">#{ord.id}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Total Paid</span>
                          <span className="font-semibold text-brand-charcoal font-sans">₹{ord.total.toLocaleString()}</span>
                        </div>
                        <div className="ml-auto flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-semibold font-button uppercase tracking-wider ${
                            ord.status === 'Shipped' 
                              ? 'bg-blue-50 text-blue-600' 
                              : 'bg-green-50 text-green-600'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${ord.status === 'Shipped' ? 'bg-blue-500' : 'bg-green-500'}`} />
                            {ord.status}
                          </span>
                        </div>
                      </div>

                      {/* Order items content */}
                      <div className="p-6 space-y-4">
                        {ord.items.map((item, idx) => (
                          <div key={idx} className="flex gap-4 items-center">
                            <img src={item.image} alt={item.productName} className="w-14 h-18 object-cover rounded-[8px]" referrerPolicy="no-referrer" />
                            <div className="flex-grow">
                              <h5 className="font-serif text-sm font-medium text-brand-charcoal">{item.productName}</h5>
                              <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">Size: {item.size} / Color: {item.color} / Qty: {item.quantity}</p>
                            </div>
                            <span className="text-sm font-semibold font-sans">₹{item.price.toLocaleString()}</span>
                          </div>
                        ))}

                        {ord.trackingNumber && (
                          <div className="pt-4 border-t border-brand-border/40 flex flex-wrap items-center justify-between text-xs font-sans text-gray-500">
                            <div>
                              <span className="font-medium text-brand-charcoal">Tracking Number: </span>
                              <span className="font-mono">{ord.trackingNumber}</span>
                            </div>
                            <button 
                              onClick={() => alert(`Tracking package ${ord.trackingNumber}: Shipment in transit near Mumbai Hub.`)}
                              className="text-brand-gold underline font-semibold tracking-wider uppercase text-[10px]"
                            >
                              Track Live Delivery
                            </button>
                          </div>
                        )}
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SAVED ADDRESSES TAB */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-brand-border pb-4 mb-6">
                <h3 className="font-serif text-xl">Saved Addresses</h3>
                <button 
                  onClick={() => alert("Address addition form opened. (Aesthetic feature)")}
                  className="text-xs text-brand-gold hover:text-brand-charcoal underline font-semibold tracking-wider uppercase"
                >
                  Add New Address
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedAddresses.map((addr) => (
                  <div key={addr.id} className="p-5 rounded-[18px] border border-brand-border relative flex flex-col justify-between bg-brand-cream/5 hover:border-brand-gold transition-colors">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal">{addr.title}</h4>
                        {addr.isDefault && (
                          <span className="bg-brand-cream text-[#C9A227] border border-brand-gold/10 text-[8px] uppercase tracking-widest font-button font-bold px-2 py-0.5 rounded-full">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed font-sans">{addr.street}</p>
                      <p className="text-xs text-gray-500 font-sans mt-0.5">{addr.city}, {addr.state} - {addr.zip}</p>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-brand-border/40 mt-4 text-[10px] uppercase tracking-wider font-button">
                      <button className="text-gray-400 hover:text-brand-gold transition-colors">Edit</button>
                      <button 
                        onClick={() => handleDeleteAddress(addr.id)}
                        className="text-red-400 hover:text-red-600 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
