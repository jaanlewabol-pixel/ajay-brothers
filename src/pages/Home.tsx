import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function Home() {
  const newArrivals = PRODUCTS.filter(p => p.isNewArrival);

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full bg-charcoal-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1499013819532-e4ff41b00669?q=80&w=2000&auto=format&fit=crop" 
          alt="Heritage Footwear" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-charcoal-950/30" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl text-cream">
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-5xl sm:text-7xl font-serif mb-6 leading-tight"
            >
              Mastery in <br/><i className="font-normal font-serif text-brand-300">Every Step</i>.
            </motion.h1>
            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-lg sm:text-xl font-light mb-10 text-charcoal-100"
            >
              Generations of craftsmanship converge to create footwear that transcends time. Discover the Autumn Archive.
            </motion.p>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="flex gap-4"
            >
              <Link to="/shop" className="bg-brand-600 hover:bg-brand-500 text-white px-8 py-3.5 text-sm uppercase tracking-widest font-medium transition-colors flex items-center gap-2">
                Explore Collection
              </Link>
              <Link to="/about" className="bg-transparent border border-cream hover:bg-cream/10 text-white px-8 py-3.5 text-sm uppercase tracking-widest font-medium transition-colors">
                Our Heritage
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-serif text-charcoal-900 mb-2">New Arrivals</h2>
            <p className="text-charcoal-500">The latest additions to our permanent collection.</p>
          </div>
          <Link to="/shop" className="hidden sm:flex items-center gap-2 text-sm font-medium uppercase tracking-widest hover:text-brand-600 transition-colors border-b border-transparent hover:border-brand-600 pb-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newArrivals.map((product) => (
            <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col relative">
              <div className="aspect-[4/5] bg-charcoal-100 overflow-hidden mb-4 relative">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-cream/90 backdrop-blur opacity-0 group-hover:opacity-100 text-charcoal-900 px-6 py-2 text-sm uppercase tracking-widest transition-all duration-300 translate-y-4 group-hover:translate-y-0 hover:bg-charcoal-950 hover:text-cream">
                  Quick View
                </button>
              </div>
              <h3 className="font-serif text-lg mb-1">{product.name}</h3>
              <p className="text-charcoal-500 text-sm mb-2">{product.category}</p>
              <p className="text-charcoal-900 font-medium">${product.price}</p>
            </Link>
          ))}
        </div>
        
        <div className="mt-8 sm:hidden flex justify-center">
          <Link to="/shop" className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-charcoal-900 border-b border-charcoal-900 pb-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Brand Story Split */}
      <section className="bg-brand-50 py-24 sm:py-0 w-full mb-24">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center">
          <div className="w-full sm:w-1/2 px-4 sm:px-12 lg:px-24 mb-12 sm:mb-0">
            <span className="text-brand-600 text-xs font-bold uppercase tracking-[0.2em] mb-4 block">Since 1985</span>
            <h2 className="text-4xl font-serif mb-6 leading-tight">Crafted for generations. Never compromised.</h2>
            <p className="text-charcoal-600 mb-8 leading-relaxed">
              Every pair of Ajay Brothers footwear undergoes over 200 distinct operations during manufacturing. Sourcing only the finest full-grain leathers and utilizing traditional Goodyear welting techniques.
            </p>
            <Link to="/about" className="inline-flex border-b border-charcoal-900 pb-1 text-sm font-medium tracking-widest uppercase hover:text-brand-600 hover:border-brand-600 transition-colors">
              Read Our Story
            </Link>
          </div>
          <div className="w-full sm:w-1/2 aspect-square sm:aspect-[4/5]">
            <img src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop" alt="Craftsmanship" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-32">
        <h2 className="text-3xl font-serif text-charcoal-900 mb-12 text-center">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Oxfords', 'Boots', 'Loafers'].map((cat, i) => (
            <Link to={`/shop?category=${cat.toLowerCase()}`} key={cat} className="group relative aspect-square overflow-hidden bg-charcoal-900">
              <img 
                src={
                  i === 0 ? "https://images.unsplash.com/photo-1614252339474-df31c4e7ab2a?q=80&w=800&auto=format&fit=crop" :
                  i === 1 ? "https://images.unsplash.com/photo-1620800650965-0ae09968bede?q=80&w=800&auto=format&fit=crop" :
                  "https://images.unsplash.com/photo-1620914838446-dc2ac79aa48d?q=80&w=800&auto=format&fit=crop"
                } 
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000" 
                alt={cat} 
              />
              <div className="absolute inset-0 bg-charcoal-950/20 group-hover:bg-charcoal-950/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <h3 className="text-white text-3xl font-serif mb-3 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">{cat}</h3>
                <span className="text-cream text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-medium border-b border-cream pb-1">Shop Collection</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Reviews/Testimonials */}
      <section className="bg-charcoal-950 text-cream py-24 mb-0 w-full text-center px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center gap-1 mb-8 text-brand-400">
            {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={20} />)}
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif italic mb-8 leading-relaxed">
            "These oxfords broke in beautifully. The craftsmanship rivals historic names that charge three times the price. Customers for life."
          </h2>
          <p className="text-sm tracking-widest uppercase text-charcoal-300 mb-2">Michael T.</p>
          <p className="text-xs text-charcoal-500">Verified Buyer — The Heritage Oxford</p>
        </div>
      </section>
    </div>
  );
}
