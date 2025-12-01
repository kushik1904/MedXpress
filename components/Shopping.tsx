
import React, { useState } from 'react';
import { Search, ShoppingBag, Plus, Star, Tag, Filter, Sparkles, Check } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: 'Medicine' | 'Skin Care' | 'Essentials';
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  discount?: number;
  isNew?: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Vitamin C Serum 20%",
    category: "Skin Care",
    price: 499,
    rating: 4.8,
    reviews: 1205,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600",
    description: "Brightening serum for radiant, glowing skin.",
    discount: 15
  },
  {
    id: 2,
    name: "Hyaluronic Acid Moisturizer",
    category: "Skin Care",
    price: 650,
    rating: 4.9,
    reviews: 892,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&q=80&w=600",
    description: "Deep hydration for dry and sensitive skin.",
    isNew: true
  },
  {
    id: 3,
    name: "Paracetamol 650mg",
    category: "Medicine",
    price: 30,
    rating: 4.5,
    reviews: 850,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=600",
    description: "Effective fever and pain reliever.",
  },
  {
    id: 4,
    name: "Salicylic Acid Face Wash",
    category: "Skin Care",
    price: 399,
    rating: 4.7,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=600",
    description: "Fights acne and controls oil production.",
  },
  {
    id: 5,
    name: "Hydrating Sunscreen SPF 50",
    category: "Skin Care",
    price: 599,
    rating: 4.9,
    reviews: 2300,
    image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=600",
    description: "Broad spectrum protection, no white cast.",
    discount: 10
  },
  {
    id: 6,
    name: "Niacinamide 10% Serum",
    category: "Skin Care",
    price: 450,
    rating: 4.6,
    reviews: 560,
    image: "https://images.unsplash.com/photo-1601049541289-9b3b7d68e329?auto=format&fit=crop&q=80&w=600",
    description: "Reduces blemishes and improves skin texture.",
  },
  {
    id: 7,
    name: "Daily Multivitamin",
    category: "Medicine",
    price: 350,
    rating: 4.7,
    reviews: 540,
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=600",
    description: "Essential nutrients for daily immunity.",
    discount: 5
  },
  {
    id: 8,
    name: "Aloe Vera Gel",
    category: "Skin Care",
    price: 249,
    rating: 4.6,
    reviews: 900,
    image: "https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?auto=format&fit=crop&q=80&w=600",
    description: "Soothing gel for irritated skin.",
  },
  {
    id: 9,
    name: "Pain Relief Spray",
    category: "Medicine",
    price: 199,
    rating: 4.4,
    reviews: 320,
    image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=600",
    description: "Instant relief from muscle aches.",
  },
  {
    id: 10,
    name: "Retinol Night Cream",
    category: "Skin Care",
    price: 899,
    rating: 4.8,
    reviews: 670,
    image: "https://images.unsplash.com/photo-1612817288484-96916a0816a0?auto=format&fit=crop&q=80&w=600",
    description: "Anti-aging cream for overnight repair.",
    discount: 20
  },
  {
    id: 11,
    name: "Digital Thermometer",
    category: "Medicine",
    price: 299,
    rating: 4.5,
    reviews: 150,
    image: "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&q=80&w=600",
    description: "Accurate and fast temperature reading.",
  },
  {
    id: 12,
    name: "Clay Face Mask",
    category: "Skin Care",
    price: 350,
    rating: 4.7,
    reviews: 420,
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&q=80&w=600",
    description: "Detoxifies pores and brightens skin.",
    isNew: true
  },
  {
    id: 13,
    name: "Under Eye Cream",
    category: "Skin Care",
    price: 550,
    rating: 4.3,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600",
    description: "Reduces dark circles and puffiness.",
  },
  {
    id: 14,
    name: "Antibacterial Bandages",
    category: "Essentials",
    price: 150,
    rating: 4.8,
    reviews: 1200,
    image: "https://images.unsplash.com/photo-1616353329119-460f6e2a2753?auto=format&fit=crop&q=80&w=600",
    description: "Waterproof bandages for minor cuts.",
  },
  {
    id: 15,
    name: "Rose Water Toner",
    category: "Skin Care",
    price: 199,
    rating: 4.5,
    reviews: 670,
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=600",
    description: "Natural toner to balance skin pH.",
  }
];

const Shopping: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Medicine' | 'Skin Care' | 'Essentials'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [animateCart, setAnimateCart] = useState(false);

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    setAnimateCart(true);
    setTimeout(() => setAnimateCart(false), 300);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex-shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            MediStore
            <span className="bg-emerald-100 text-emerald-600 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Live</span>
          </h2>
          <p className="text-slate-500 text-sm">Essentials delivered to your doorstep</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
          <button 
            className={`relative p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200 ${animateCart ? 'scale-110' : 'scale-100'}`}
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white animate-bounce-in">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto py-4 px-1 flex-shrink-0">
        {(['All', 'Medicine', 'Skin Care', 'Essentials'] as const).map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap border ${
              activeCategory === cat 
                ? 'bg-slate-800 text-white border-slate-800 shadow-md transform scale-105' 
                : 'bg-white text-slate-600 hover:bg-slate-50 border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="flex-1 overflow-y-auto pr-2 pb-20 scroll-smooth">
        {filteredProducts.length === 0 ? (
           <div className="flex flex-col items-center justify-center h-64 text-slate-400">
             <Filter size={48} className="mb-4 opacity-20" />
             <p>No products found in this category.</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm hover:shadow-xl transition-all group flex flex-col h-full relative">
                
                {/* Image Area */}
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-slate-50">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-2 left-2 flex flex-col gap-2">
                    {product.discount && (
                      <div className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                        <Tag size={10} />
                        {product.discount}% OFF
                      </div>
                    )}
                    {product.isNew && (
                      <div className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                        <Sparkles size={10} />
                        NEW
                      </div>
                    )}
                  </div>
                  
                  <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                     <Star size={10} className="text-amber-400 fill-current" />
                     {product.rating} <span className="text-slate-400 font-normal">({product.reviews})</span>
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md">{product.category}</span>
                  </div>
                  <h3 className="font-bold text-slate-800 mb-1 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">{product.name}</h3>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2">{product.description}</p>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-lg font-bold text-slate-800">₹{product.price}</span>
                      {product.discount && (
                        <span className="text-xs text-slate-400 line-through">₹{Math.round(product.price * (100 / (100 - product.discount)))}</span>
                      )}
                    </div>
                    <button 
                      onClick={handleAddToCart}
                      className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                      title="Add to Cart"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shopping;
