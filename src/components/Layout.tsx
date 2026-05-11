import { Link, Outlet } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <div className="bg-charcoal-950 text-cream text-xs sm:text-sm font-medium text-center py-2 px-4 selection:bg-brand-500">
        Free shipping on domestic orders over $200. <Link to="/shop" className="underline hover:text-brand-300">Shop Now</Link>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-charcoal-200/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 -ml-2 text-charcoal-800" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-charcoal-800">
            <Link to="/shop" className="hover:text-brand-600 transition-colors hover:underline underline-offset-4">Shop</Link>
            <Link to="/about" className="hover:text-brand-600 transition-colors hover:underline underline-offset-4">Our Story</Link>
            <Link to="/blog" className="hover:text-brand-600 transition-colors hover:underline underline-offset-4">Style Guide</Link>
          </nav>

          {/* Brand/Logo */}
          <Link to="/" className="text-xl sm:text-2xl font-serif font-semibold tracking-wide text-charcoal-950 absolute left-1/2 -translate-x-1/2">
            AJAY BROTHERS
          </Link>

          {/* Right Icons */}
          <div className="flex items-center gap-4 sm:gap-6 text-charcoal-800">
            <button className="hover:text-brand-600 transition-colors hidden sm:block delay-75">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link to="/account" className="hover:text-brand-600 transition-colors">
              <User size={20} strokeWidth={1.5} />
            </Link>
            <Link to="/checkout" className="hover:text-brand-600 transition-colors relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -top-1.5 -right-2 bg-brand-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                0
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-cream border-b border-charcoal-200/50 py-4 px-4 shadow-lg flex flex-col gap-4 text-center text-lg font-serif">
            <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)}>Our Story</Link>
            <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Style Guide</Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col relative w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-charcoal-950 text-cream py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-serif mb-4">AJAY BROTHERS</h3>
            <p className="text-sm text-charcoal-300 leading-relaxed max-w-xs">
              Crafting premium footwear and heritage leather goods with uncompromising standards since 1985.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4 text-charcoal-100 uppercase tracking-widest text-xs">Customer Care</h4>
            <ul className="space-y-3 text-sm text-charcoal-400">
              <li><Link to="/account" className="hover:text-brand-300 transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/about" className="hover:text-brand-300 transition-colors">Size Guide</Link></li>
              <li><Link to="/blog" className="hover:text-brand-300 transition-colors">Shoe Care</Link></li>
              <li><Link to="/account" className="hover:text-brand-300 transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4 text-charcoal-100 uppercase tracking-widest text-xs">Discover</h4>
            <ul className="space-y-3 text-sm text-charcoal-400">
              <li><Link to="/shop" className="hover:text-brand-300 transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-brand-300 transition-colors">Oxford Collection</Link></li>
              <li><Link to="/about" className="hover:text-brand-300 transition-colors">Our Factory</Link></li>
              <li><Link to="/blog" className="hover:text-brand-300 transition-colors">Style Guide</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4 text-charcoal-100 uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-sm text-charcoal-400 mb-4">Join our inner circle for early access and editorial insights.</p>
            <form className="flex border-b border-charcoal-600 pb-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-transparent flex-grow outline-none text-sm placeholder-charcoal-500"
              />
              <button className="text-sm font-medium hover:text-brand-300 uppercase tracking-wide">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-charcoal-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-charcoal-500">
          <p>© {new Date().getFullYear()} Ajay Brothers. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-cream transition-colors">Instagram</a>
            <a href="#" className="hover:text-cream transition-colors">Facebook</a>
            <a href="#" className="hover:text-cream transition-colors">Pinterest</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
