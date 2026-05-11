import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero */}
      <section className="relative h-[60vh] bg-charcoal-950 flex items-center justify-center text-center px-4">
        <img 
          src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=2000&auto=format&fit=crop" 
          alt="Vintage Crafting Tools" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity"
        />
        <div className="relative z-10 max-w-3xl">
          <motion.span 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-brand-300 text-xs font-bold uppercase tracking-[0.2em] mb-4 block"
          >
            Our Story
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-serif text-cream mb-6"
          >
            A legacy forged in leather and time.
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-charcoal-100 text-lg font-light max-w-xl mx-auto"
          >
            Since 1985, Ajay Brothers has remained an independent, family-owned workshop dedicated to the art of traditional shoemaking.
          </motion.p>
        </div>
      </section>

      {/* Intro Text */}
      <section className="py-24 px-4 max-w-4xl mx-auto sm:text-center">
        <h2 className="text-3xl font-serif mb-8 leading-snug">
          "We don't make shoes for a season. We craft companions for a lifetime's journey."
        </h2>
        <p className="text-charcoal-600 leading-relaxed max-w-2xl mx-auto">
          What began as a small bench operation in a converted garage has grown into an internationally recognized bastion of heritage footwear. Despite our growth, our methods haven't changed. We still utilize the Goodyear welt. We still cork our footbeds. We still hand-paint and burnish every toe. Because shortcuts fade, but craftsmanship endures.
        </p>
      </section>

      {/* Image Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
          <div className="aspect-[4/3] bg-charcoal-200">
            <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1000&auto=format&fit=crop" alt="Factory Worker" className="w-full h-full object-cover mix-blend-multiply" />
          </div>
          <div className="aspect-[4/3] bg-charcoal-200 mt-0 md:mt-12">
            <img src="https://images.unsplash.com/photo-1621644788102-1a48c6f966b9?q=80&w=1000&auto=format&fit=crop" alt="Leather Rolls" className="w-full h-full object-cover mix-blend-multiply" />
          </div>
        </div>
      </section>

      {/* Sustainable Section */}
      <section className="bg-charcoal-50 py-24 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12 lg:gap-24">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-serif mb-6">Made to be repaired, not replaced.</h2>
            <p className="text-charcoal-600 mb-6 leading-relaxed">
              In an era of disposable fashion, we stand defiant. The Goodyear welt construction means every pair of Ajay Brothers can be fully resoled multiple times. This isn't just a nod to tradition—it's genuine sustainability. 
            </p>
            <p className="text-charcoal-600 leading-relaxed mb-8">
              We source our hides from tanneries that utilize vegetable tanning processes and strict water-recycling protocols, ensuring our footprint is as refined as our product.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 border-b border-charcoal-900 pb-1 text-sm font-medium tracking-widest uppercase hover:text-brand-600 hover:border-brand-600 transition-colors">
              Our Repair Services <ArrowRight size={16} />
            </Link>
          </div>
          <div className="w-full md:w-1/2 aspect-square bg-charcoal-200">
             <img src="https://images.unsplash.com/photo-1533827432537-70133748f5c8?q=80&w=1000&auto=format&fit=crop" alt="Resoling a shoe" className="w-full h-full object-cover mix-blend-multiply" />
          </div>
        </div>
      </section>
    </div>
  );
}
