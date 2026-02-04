import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/common';

const Collections = ({ onOpenLookBook }) => {
  const navigate = useNavigate();
  
  const collections = [
    {
      id: "void-essentials",
      name: "VOID ESSENTIALS",
      season: "FW24",
      image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200&q=80",
      description: "The foundation. Monochromatic heavyweight pieces designed for layering.",
      itemCount: 12,
      categories: ["Oversized", "Box Fit"],
      featured: true
    },
    {
      id: "stencil-series",
      name: "STENCIL SERIES",
      season: "SS24",
      image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1200&q=80",
      description: "Graphic-heavy drops featuring industrial-inspired stencil artwork.",
      itemCount: 8,
      categories: ["Graphic"],
      featured: false
    },
    {
      id: "technical-layers",
      name: "TECHNICAL LAYERS",
      season: "FW24",
      image: "https://images.unsplash.com/photo-1559582798-678dfc71ccd8?w=1200&q=80",
      description: "Performance fabrics meet street aesthetics. Moisture-wicking and reflective details.",
      itemCount: 6,
      categories: ["Performance"],
      featured: false
    }
  ];

  const handleViewCollection = (collection) => {
    navigate('/shop', { 
      state: { 
        filter: collection.categories[0], 
        collectionName: collection.name 
      } 
    });
  };

  const handleViewLookBook = (collection) => {
    if (onOpenLookBook) {
      onOpenLookBook(collection);
    }
  };

  return (
    <div className="min-h-screen bg-boto-900 pt-20">
      <div className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-boto-900 via-boto-900/50 to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80"
          alt="Collections Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold font-display mb-6">COLLECTIONS</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">Curated drops and seasonal releases</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-32">
        {collections.map((collection, index) => (
          <motion.div
            key={collection.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
          >
            <div className={`relative ${index % 2 === 1 ? 'md:order-2' : ''}`}>
              <div 
                className="aspect-[4/5] overflow-hidden bg-boto-800 cursor-pointer group"
                onClick={() => handleViewLookBook(collection)}
              >
                <img 
                  src={collection.image} 
                  alt={collection.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-boto-900 px-6 py-3 font-medium tracking-wide">View LookBook</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-boto-800 border border-boto-700 p-6 hidden md:block">
                <span className="block text-3xl font-bold text-accent-glow">{collection.itemCount}</span>
                <span className="text-xs text-gray-400">items</span>
              </div>
            </div>

            <div className={`space-y-6 ${index % 2 === 1 ? 'md:order-1 md:text-right' : ''}`}>
              <div className="space-y-2">
                <span className="text-accent-glow text-sm tracking-[0.3em] uppercase">{collection.season}</span>
                <h3 className="text-4xl font-bold font-display">{collection.name}</h3>
                <p className="text-gray-400 leading-relaxed">{collection.description}</p>
              </div>

              <div className={`flex flex-wrap gap-2 ${index % 2 === 1 ? 'md:justify-end' : ''}`}>
                {collection.categories.map(cat => (
                  <span key={cat} className="px-3 py-1 bg-boto-800 text-xs text-gray-400 border border-boto-700">
                    {cat}
                  </span>
                ))}
              </div>

              <div className={`flex gap-4 ${index % 2 === 1 ? 'md:justify-end' : ''}`}>
                <Button onClick={() => handleViewCollection(collection)}>
                  View Collection
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={() => handleViewLookBook(collection)}
                >
                  LookBook
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-boto-800 py-24 border-y border-boto-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8 font-display">Archive</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["SS23", "FW23", "SS22", "FW22"].map((season) => (
              <div key={season} className="aspect-video bg-boto-900 border border-boto-700 flex items-center justify-center group cursor-pointer hover:border-white/30 transition-colors">
                <span className="text-2xl font-bold text-gray-600 group-hover:text-white transition-colors">{season}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collections;
