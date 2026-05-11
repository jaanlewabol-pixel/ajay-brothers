import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: "The Essential Guide to Calfskin Care",
      category: "Shoe Care",
      date: "October 10, 2024",
      image: "https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=800&auto=format&fit=crop",
      excerpt: "Nourish the leather. Extend the life. Discover the 5-step process our master cobblers use to maintain the rich patina of Italian calfskin."
    },
    {
      id: 2,
      title: "Autumn Lookbook: The Chelsea Boot",
      category: "Style Guide",
      date: "September 28, 2024",
      image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=800&auto=format&fit=crop",
      excerpt: "From tailored woolen trousers to rigid selvedge denim, see how the Chelsea Boot No. 4 anchors the modern autumn wardrobe."
    },
    {
      id: 3,
      title: "Anatomy of a Goodyear Welt",
      category: "Craftsmanship",
      date: "September 15, 2024",
      image: "https://images.unsplash.com/photo-1621644788102-1a48c6f966b9?q=80&w=800&auto=format&fit=crop",
      excerpt: "Why do we insist on a 150-year-old manufacturing method? An inside look at the stitch that makes Ajay Brothers footwear immortal."
    },
    {
      id: 4,
      title: "Suede in the Rain: Myth vs. Reality",
      category: "Shoe Care",
      date: "August 30, 2024",
      image: "https://images.unsplash.com/photo-1620800650965-0ae09968bede?q=80&w=800&auto=format&fit=crop",
      excerpt: "Don't let a drizzle relegate your favorite loafers to the closet. How to prep, protect, and restore water-repellent suede."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24 w-full">
      <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
        <span className="text-brand-600 text-xs font-bold uppercase tracking-[0.2em] mb-4 block">Editorial</span>
        <h1 className="text-4xl sm:text-5xl font-serif text-charcoal-950 mb-6">Style & Substance</h1>
        <p className="text-charcoal-600 text-lg">Insights on maintaining your investment, understanding the craft, and wearing it well.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
        {articles.map((article, i) => (
          <article key={article.id} className={`group ${i === 0 ? 'md:col-span-2' : ''}`}>
            <Link to={`/blog`} className="block overflow-hidden relative bg-charcoal-100 aspect-[16/9] mb-6">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
            </Link>
            <div className={`max-w-3xl ${i === 0 ? 'mx-auto text-center' : ''}`}>
              <div className={`flex items-center gap-3 text-xs uppercase tracking-widest font-medium mb-3 ${i === 0 ? 'justify-center' : ''}`}>
                <span className="text-brand-600">{article.category}</span>
                <span className="text-charcoal-300">•</span>
                <span className="text-charcoal-500">{article.date}</span>
              </div>
              <h2 className={`${i === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'} font-serif mb-4 group-hover:text-brand-600 transition-colors`}>
                <Link to="/blog">{article.title}</Link>
              </h2>
              <p className="text-charcoal-600 leading-relaxed mb-6">
                {article.excerpt}
              </p>
              <Link to="/blog" className={`inline-flex items-center gap-2 border-b border-charcoal-900 pb-1 text-xs font-medium tracking-widest uppercase hover:text-brand-600 hover:border-brand-600 transition-colors ${i === 0 ? 'justify-center' : ''}`}>
                Read Article <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
