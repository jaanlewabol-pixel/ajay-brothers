import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useState } from 'react';
import { ChevronRight, Star, Heart, Share, Ruler, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [isAdded, setIsAdded] = useState(false);

  const sizes = ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'];

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="w-full bg-cream min-h-screen">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center text-xs text-charcoal-500 uppercase tracking-widest font-medium gap-2">
          <Link to="/" className="hover:text-charcoal-900">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-charcoal-900">Footwear</Link>
          <ChevronRight size={12} />
          <span className="text-charcoal-900">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          
          {/* Image Gallery */}
          <div className="w-full lg:w-3/5 flex flex-col-reverse sm:flex-row gap-4">
            <div className="flex sm:flex-col gap-4 overflow-x-auto sm:overflow-visible no-scrollbar pb-2 sm:pb-0">
              {product.images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-20 h-24 flex-shrink-0 bg-charcoal-100 overflow-hidden mix-blend-multiply ${activeImage === idx ? 'ring-1 ring-charcoal-900 ring-offset-2 ring-offset-cream' : 'opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="w-full aspect-[4/5] bg-charcoal-100 mix-blend-multiply relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={product.images[activeImage]} 
                  alt={product.name} 
                  className="w-full h-full object-cover" 
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-2/5 flex flex-col pt-4">
            <h1 className="text-3xl sm:text-4xl font-serif text-charcoal-950 mb-2">{product.name}</h1>
            <p className="text-xl font-medium text-charcoal-800 mb-6">${product.price}</p>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="flex text-brand-600 gap-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={16} />)}
              </div>
              <span className="text-sm text-charcoal-500 underline underline-offset-4 cursor-pointer hover:text-charcoal-900">42 Reviews</span>
            </div>

            <p className="text-charcoal-600 leading-relaxed max-w-md bg-transparent mb-8">
              {product.description}
            </p>

            <div className="mb-8">
              <div className="flex justify-between items-end mb-4">
                <h3 className="text-sm uppercase tracking-widest font-medium">Select Size (US)</h3>
                <button className="flex items-center gap-1 text-xs uppercase tracking-widest font-medium text-charcoal-500 hover:text-charcoal-900 border-b border-charcoal-500 hover:border-charcoal-900 pb-0.5 transition-colors">
                  <Ruler size={14} /> Size Guide
                </button>
              </div>
              
              <div className="grid grid-cols-5 gap-2 sm:gap-3">
                {sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 border text-sm font-medium transition-colors flex items-center justify-center ${selectedSize === size ? 'border-charcoal-950 bg-charcoal-950 text-cream' : 'border-charcoal-300 text-charcoal-700 hover:border-charcoal-950 hover:bg-charcoal-50'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4 mb-12">
              <button 
                onClick={handleAddToCart}
                className={`flex-1 h-14 font-medium uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-2 ${isAdded ? 'bg-green-700 text-white' : 'bg-charcoal-950 text-white hover:bg-charcoal-800'}`}
              >
                {isAdded ? <><Check size={18} /> Added</> : 'Add to Cart'}
              </button>
              <button className="h-14 w-14 border border-charcoal-300 text-charcoal-700 hover:border-charcoal-950 hover:text-charcoal-950 flex items-center justify-center transition-colors">
                <Heart size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="border-t border-charcoal-200">
              <div className="py-6 border-b border-charcoal-200">
                <h3 className="font-medium text-sm uppercase tracking-widest mb-4">Details & Care</h3>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal-600">
                  {product.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </div>
              <div className="py-6 border-b border-charcoal-200 text-sm text-charcoal-600 flex items-center gap-2 cursor-pointer hover:text-charcoal-900">
                <Share size={16} /> <span className="uppercase tracking-widest font-medium text-xs">Share</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
