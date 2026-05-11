import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { Filter, ChevronDown } from 'lucide-react';

export default function Shop() {
  const [activeSort, setActiveSort] = useState('Featured');
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-serif mb-4 text-charcoal-900">The Catalog</h1>
        <p className="text-charcoal-600 max-w-2xl text-lg">Permanent styles crafted with intention. Browse our complete collection of footwear.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="font-medium text-sm uppercase tracking-widest mb-4 pb-2 border-b border-charcoal-200">Category</h3>
            <ul className="space-y-3 text-sm text-charcoal-600">
              <li className="flex justify-between items-center cursor-pointer hover:text-charcoal-900">
                <span className="font-medium text-charcoal-900">All Footwear</span>
                <span className="text-xs text-charcoal-400">12</span>
              </li>
              <li className="flex justify-between items-center cursor-pointer hover:text-charcoal-900">
                <span>Oxfords</span>
                <span className="text-xs text-charcoal-400">4</span>
              </li>
              <li className="flex justify-between items-center cursor-pointer hover:text-charcoal-900">
                <span>Derbies</span>
                <span className="text-xs text-charcoal-400">3</span>
              </li>
              <li className="flex justify-between items-center cursor-pointer hover:text-charcoal-900">
                <span>Boots</span>
                <span className="text-xs text-charcoal-400">3</span>
              </li>
              <li className="flex justify-between items-center cursor-pointer hover:text-charcoal-900">
                <span>Loafers</span>
                <span className="text-xs text-charcoal-400">2</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-sm uppercase tracking-widest mb-4 pb-2 border-b border-charcoal-200">Material</h3>
            <ul className="space-y-3 text-sm text-charcoal-600">
              <li className="flex items-center gap-2 cursor-pointer hover:text-charcoal-900">
                <input type="checkbox" className="accent-charcoal-900 rounded-none w-4 h-4 cursor-pointer" /> Calfskin
              </li>
              <li className="flex items-center gap-2 cursor-pointer hover:text-charcoal-900">
                <input type="checkbox" className="accent-charcoal-900 rounded-none w-4 h-4 cursor-pointer" /> Suede
              </li>
              <li className="flex items-center gap-2 cursor-pointer hover:text-charcoal-900">
                <input type="checkbox" className="accent-charcoal-900 rounded-none w-4 h-4 cursor-pointer" /> Chromexcel
              </li>
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {/* Controls */}
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-charcoal-200">
            <button className="lg:hidden flex items-center gap-2 text-sm uppercase tracking-widest font-medium">
              <Filter size={16} /> Filters
            </button>
            <div className="hidden lg:block text-sm text-charcoal-500">
              Showing {PRODUCTS.length} results
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-charcoal-500 hidden sm:inline">Sort by:</span>
              <button className="font-medium flex items-center gap-1 uppercase tracking-widest">
                {activeSort} <ChevronDown size={14} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
            {PRODUCTS.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col relative">
                {product.isNewArrival && (
                  <span className="absolute top-4 left-4 z-10 bg-brand-600 text-white text-[10px] uppercase font-bold tracking-widest px-2 py-1">New</span>
                )}
                <div className="aspect-[4/5] bg-charcoal-100 overflow-hidden mb-4 relative mix-blend-multiply">
                  <img 
                    src={product.images[0]} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
                  <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-cream/90 backdrop-blur opacity-0 group-hover:opacity-100 text-charcoal-900 px-6 py-2 text-sm uppercase tracking-widest transition-all duration-300 translate-y-4 group-hover:translate-y-0 hover:bg-charcoal-950 hover:text-cream shadow-sm">
                    Quick View
                  </button>
                </div>
                <h3 className="font-serif text-lg mb-1">{product.name}</h3>
                <p className="text-charcoal-500 text-sm mb-2">{product.category}</p>
                <p className="text-charcoal-900 font-medium">${product.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
