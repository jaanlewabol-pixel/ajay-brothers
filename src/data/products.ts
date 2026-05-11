import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'oxford-1',
    name: 'The Heritage Oxford',
    price: 295,
    category: 'Oxfords',
    images: [
      'https://images.unsplash.com/photo-1614252235316-ac623cb254eb?q=80&w=800&auto=format&fit=crop', // classic brown oxford
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Crafted from full-grain calfskin leather, the Heritage Oxford features a classic cap-toe design and a Goodyear welt construction ensuring they will last a lifetime.',
    features: ['Full-grain Italian calfskin', 'Goodyear welted construction', 'Cork footbed', 'Hand-painted finish'],
    isNewArrival: true,
  },
  {
    id: 'boot-1',
    name: 'Chelsea Boot No. 4',
    price: 345,
    category: 'Boots',
    images: [
      'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=800&auto=format&fit=crop',
    ],
    description: 'Sleek, versatile, and enduring. The Chelsea Boot No. 4 is built on an elegant last with premium suede and a resilient Danite sole.',
    features: ['Water-repellent suede', 'Twin elastic gores', 'Studded rubber sole', 'Fully leather lined'],
  },
  {
    id: 'loafer-1',
    name: 'Penny Loafer',
    price: 275,
    category: 'Loafers',
    images: [
      'https://images.unsplash.com/photo-1533681473216-db181a8bba14?q=80&w=800&auto=format&fit=crop',
    ],
    description: 'The definitive American slip-on. Hand-sewn on the last using Horween Chromexcel leather that develops a rich patina over time.',
    features: ['Horween Chromexcel leather', 'Hand-sewn moc-toe', 'Leather sole with rubber heel combo'],
    isNewArrival: true,
  },
  {
    id: 'derby-1',
    name: 'Classic Derby',
    price: 285,
    category: 'Derbies',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop',
    ],
    description: 'A versatile blucher combining premium materials with an effortless silhouette. Perfect for both tailored and smart-casual wear.',
    features: ['Pebble grain leather', 'Storm welt', 'Double leather sole'],
  }
];
