import { LogOut, Package, MapPin, Heart } from 'lucide-react';

export default function Account() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24 w-full flex flex-col md:flex-row gap-12 lg:gap-24">
      {/* Sidebar */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <h1 className="text-3xl font-serif mb-8">My Account</h1>
        <nav className="flex flex-col space-y-2">
          <button className="flex items-center gap-3 p-3 text-sm font-medium bg-charcoal-50 text-charcoal-900 border-l-2 border-charcoal-900">
            <Package size={18} strokeWidth={1.5} /> Orders
          </button>
          <button className="flex items-center gap-3 p-3 text-sm font-medium text-charcoal-600 hover:text-charcoal-900 hover:bg-charcoal-50 border-l-2 border-transparent hover:border-charcoal-200 transition-colors">
            <Heart size={18} strokeWidth={1.5} /> Wishlist
          </button>
          <button className="flex items-center gap-3 p-3 text-sm font-medium text-charcoal-600 hover:text-charcoal-900 hover:bg-charcoal-50 border-l-2 border-transparent hover:border-charcoal-200 transition-colors">
            <MapPin size={18} strokeWidth={1.5} /> Addresses
          </button>
          <button className="flex items-center gap-3 p-3 text-sm font-medium text-charcoal-600 mt-8 pt-8 border-t border-charcoal-200 hover:text-brand-600 transition-colors">
            <LogOut size={18} strokeWidth={1.5} /> Log Out
          </button>
        </nav>
      </aside>

      {/* Main Panel */}
      <div className="flex-1">
        <h2 className="text-xl font-serif mb-6 pb-4 border-b border-charcoal-200">Order History</h2>
        
        {/* Empty State / Sample Order */}
        <div className="border border-charcoal-200 p-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 pb-4 border-b border-charcoal-100">
            <div>
              <p className="text-xs text-charcoal-500 uppercase tracking-widest font-medium mb-1">Order #AJY-109283</p>
              <p className="text-sm">Placed on October 12, 2024</p>
            </div>
            <div className="text-right">
              <span className="inline-block px-3 py-1 bg-charcoal-100 text-charcoal-800 text-xs font-medium uppercase tracking-widest">Delivered</span>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="w-16 h-20 bg-charcoal-100 mix-blend-multiply overflow-hidden">
              <img src="https://images.unsplash.com/photo-1614252235316-ac623cb254eb?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Oxford" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-sm">The Heritage Oxford</h3>
              <p className="text-xs text-charcoal-500 mb-2">Size: 9 | Color: Brown</p>
              <div className="flex gap-4">
                <button className="text-xs uppercase tracking-widest border-b border-charcoal-400 hover:border-charcoal-900 transition-colors">View Details</button>
                <button className="text-xs uppercase tracking-widest border-b border-charcoal-400 hover:border-charcoal-900 transition-colors">Write Review</button>
              </div>
            </div>
            <div className="text-sm font-medium">$295.00</div>
          </div>
        </div>

        <div className="mt-12 bg-brand-50 p-6 md:p-8 flex items-center gap-6">
          <div className="w-12 h-12 bg-brand-600 rounded-full flex justify-center items-center text-cream flex-shrink-0">
            <span className="font-serif italic text-xl">A</span>
          </div>
          <div>
            <h3 className="font-serif text-lg mb-1">Ajay Brothers Loyalty</h3>
            <p className="text-sm text-charcoal-600 max-w-md">You have <strong className="text-charcoal-900">450 points</strong>. You are 50 points away from unlocking a $50 credit.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
