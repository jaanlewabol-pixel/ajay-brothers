import { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { Link } from 'react-router-dom';
import { Trash2, Lock, CreditCard, CheckCircle } from 'lucide-react';

export default function CartCheckout() {
  const [step, setStep] = useState(1);
  const cartItem = PRODUCTS[0];

  if (step === 4) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <CheckCircle size={64} className="text-brand-600 mx-auto mb-6" />
        <h1 className="text-4xl font-serif mb-4">Order Confirmed</h1>
        <p className="text-charcoal-600 mb-8">Thank you for your purchase. Your order number is #AJY-849302.</p>
        <Link to="/shop" className="bg-charcoal-950 text-cream px-8 py-3.5 text-sm uppercase tracking-widest font-medium">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full min-h-[70vh]">
      <h1 className="text-3xl font-serif text-center mb-8">Checkout</h1>
      
      {/* Progress Steps */}
      <div className="flex justify-center items-center mb-16 max-w-xl mx-auto">
        {[1, 2, 3].map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${step >= s ? 'bg-charcoal-950 text-cream' : 'bg-charcoal-200 text-charcoal-500'}`}>
              {s}
            </div>
            {i < 2 && (
              <div className={`w-16 sm:w-24 h-px ${step > s ? 'bg-charcoal-950' : 'bg-charcoal-200'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        
        {/* Left Column - Steps */}
        <div className="w-full lg:w-3/5">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-serif mb-6 pb-4 border-b border-charcoal-200">1. Information</h2>
              <form className="space-y-4">
                <input type="email" placeholder="Email address" className="w-full bg-transparent border border-charcoal-300 p-3 text-sm focus:border-charcoal-950 focus:outline-none placeholder-charcoal-500" />
                <h3 className="font-medium text-sm pt-4">Shipping address</h3>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First name" className="w-full bg-transparent border border-charcoal-300 p-3 text-sm focus:border-charcoal-950 focus:outline-none placeholder-charcoal-500" />
                  <input type="text" placeholder="Last name" className="w-full bg-transparent border border-charcoal-300 p-3 text-sm focus:border-charcoal-950 focus:outline-none placeholder-charcoal-500" />
                </div>
                <input type="text" placeholder="Address" className="w-full bg-transparent border border-charcoal-300 p-3 text-sm focus:border-charcoal-950 focus:outline-none placeholder-charcoal-500" />
                <input type="text" placeholder="City" className="w-full bg-transparent border border-charcoal-300 p-3 text-sm focus:border-charcoal-950 focus:outline-none placeholder-charcoal-500" />
                
                <button 
                  type="button" 
                  onClick={() => setStep(2)}
                  className="w-full mt-6 bg-charcoal-950 text-white p-4 font-medium uppercase tracking-widest text-sm hover:bg-charcoal-800 transition-colors"
                >
                  Continue to Shipping
                </button>
              </form>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-serif mb-6 pb-4 border-b border-charcoal-200">2. Shipping</h2>
              <div className="border border-charcoal-200 rounded-sm divide-y divide-charcoal-200 mb-8">
                <div className="flex justify-between items-center p-4">
                  <div className="flex items-center gap-3">
                    <input type="radio" checked readOnly className="accent-charcoal-900 w-4 h-4" />
                    <div>
                      <p className="text-sm font-medium">Standard Shipping</p>
                      <p className="text-xs text-charcoal-500">3-5 business days</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium">Free</span>
                </div>
                <div className="flex justify-between items-center p-4">
                  <div className="flex items-center gap-3">
                    <input type="radio" readOnly className="accent-charcoal-900 w-4 h-4" />
                    <div>
                      <p className="text-sm font-medium">Express Shipping</p>
                      <p className="text-xs text-charcoal-500">1-2 business days</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium">$25.00</span>
                </div>
              </div>
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setStep(1)}
                  className="w-1/3 bg-transparent border border-charcoal-300 text-charcoal-900 p-4 font-medium uppercase tracking-widest text-sm hover:bg-charcoal-50 transition-colors"
                >
                  Back
                </button>
                <button 
                  type="button" 
                  onClick={() => setStep(3)}
                  className="w-2/3 bg-charcoal-950 text-white p-4 font-medium uppercase tracking-widest text-sm hover:bg-charcoal-800 transition-colors"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-serif mb-6 pb-4 border-b border-charcoal-200">3. Payment</h2>
              <div className="space-y-4 mb-8">
                <div className="border border-charcoal-900 p-4 bg-charcoal-50">
                  <div className="flex items-center gap-2 mb-4">
                    <CreditCard size={18} />
                    <span className="text-sm font-medium">Credit Card</span>
                  </div>
                  <input type="text" placeholder="Card number" className="w-full bg-transparent border border-charcoal-300 p-3 mb-3 text-sm focus:border-charcoal-950 focus:outline-none bg-white" />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="Expiration date (MM/YY)" className="w-full bg-transparent border border-charcoal-300 p-3 text-sm focus:border-charcoal-950 focus:outline-none bg-white" />
                    <input type="text" placeholder="Security code" className="w-full bg-transparent border border-charcoal-300 p-3 text-sm focus:border-charcoal-950 focus:outline-none bg-white" />
                  </div>
                </div>
              </div>

              <div className="flex justify-center items-center gap-2 mb-6 text-xs text-charcoal-500">
                <Lock size={12} /> Secure, encrypted checkout.
              </div>

              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setStep(2)}
                  className="w-1/3 bg-transparent border border-charcoal-300 text-charcoal-900 p-4 font-medium uppercase tracking-widest text-sm hover:bg-charcoal-50 transition-colors"
                >
                  Back
                </button>
                <button 
                  type="button" 
                  onClick={() => setStep(4)}
                  className="w-2/3 bg-charcoal-950 text-white p-4 font-medium uppercase tracking-widest text-sm hover:bg-charcoal-800 transition-colors"
                >
                  Pay ${cartItem.price.toFixed(2)}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Order Summary */}
        <div className="w-full lg:w-2/5 mt-12 lg:mt-0">
          <div className="bg-charcoal-50 p-6 sm:p-8 border border-charcoal-200">
            <h2 className="text-lg font-serif mb-6 pb-4 border-b border-charcoal-200">Order Summary</h2>
            
            <div className="flex items-start gap-4 mb-6">
              <div className="relative w-20 aspect-square bg-charcoal-200 overflow-hidden mix-blend-multiply">
                <img src={cartItem.images[0]} alt={cartItem.name} className="w-full h-full object-cover" />
                <span className="absolute -top-2 -right-2 bg-charcoal-500 text-white w-5 h-5 rounded-full flex justify-center items-center text-[10px]">1</span>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-medium mb-1">{cartItem.name}</h3>
                <p className="text-xs text-charcoal-500 mb-2">Size: 9 / Color: Tan</p>
                <p className="text-sm font-medium text-charcoal-900">${cartItem.price.toFixed(2)}</p>
              </div>
            </div>

            <div className="space-y-3 pb-4 border-b border-charcoal-200 text-sm">
              <div className="flex justify-between text-charcoal-600">
                <span>Subtotal</span>
                <span>${cartItem.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-charcoal-600">
                <span>Shipping</span>
                <span className="italic text-xs">Calculated at next step</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end pt-4">
              <span className="text-base font-medium">Total</span>
              <span className="text-xl font-medium">${cartItem.price.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
