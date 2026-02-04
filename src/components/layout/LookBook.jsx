import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LookBook = ({ collectionName = "VOID ESSENTIALS", onClose, onAddToCart }) => {
  const looks = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&q=80",
      title: "Midnight Layering",
      products: [
        { name: "VOID OVERSIZED", price: 89, x: 30, y: 40 },
        { name: "TECHNICAL PANTS", price: 140, x: 50, y: 70 }
      ]
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80",
      title: "Urban Minimal",
      products: [
        { name: "STENCIL LOGO", price: 75, x: 45, y: 35 },
        { name: "CHAIN NECKLACE", price: 45, x: 48, y: 25 }
      ]
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200&q=80",
      title: "Concrete Grey",
      products: [
        { name: "RAW HEM BOX", price: 95, x: 40, y: 45 }
      ]
    }
  ];

  const [currentLook, setCurrentLook] = useState(0);
  const [showProducts, setShowProducts] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-boto-900 overflow-hidden"
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center p-6 bg-gradient-to-b from-boto-900/80 to-transparent">
        <div>
          <h2 className="text-2xl font-bold font-display">{collectionName}</h2>
          <p className="text-sm text-gray-400">LookBook SS24</p>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 6-12 12"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>

      {/* Main Image */}
      <div className="relative h-full w-full">
        <AnimatePresence mode='wait'>
          <motion.img
            key={currentLook}
            src={looks[currentLook].image}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="w-full h-full object-cover"
            alt={looks[currentLook].title}
          />
        </AnimatePresence>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-boto-900 via-transparent to-transparent" />

        {/* Product Hotspots */}
        <AnimatePresence>
          {showProducts && looks[currentLook].products.map((product, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              style={{ left: `${product.x}%`, top: `${product.y}%` }}
              className="absolute group cursor-pointer"
            >
              <div className="relative">
                <div className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-full border-2 border-white flex items-center justify-center animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>

                {/* Tooltip */}
                <div className="absolute left-10 top-0 bg-white text-boto-900 p-3 rounded-sm w-48 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  <p className="font-bold text-sm">{product.name}</p>
                  <p className="text-xs">${product.price}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product);
                    }}
                    className="mt-2 text-xs bg-boto-900 text-white px-3 py-1 rounded-sm w-full pointer-events-auto"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Navigation */}
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-boto-900 to-transparent">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-end mb-6">
              <div>
                <motion.h3
                  key={`title-${currentLook}`}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-3xl font-bold font-display mb-2"
                >
                  {looks[currentLook].title}
                </motion.h3>
                <p className="text-gray-400">Look {currentLook + 1} of {looks.length}</p>
              </div>

              <button
                onClick={() => setShowProducts(!showProducts)}
                className={`px-6 py-3 border transition-colors ${showProducts ? 'bg-white text-boto-900 border-white' : 'border-white/30 text-white hover:bg-white/10'}`}
              >
                {showProducts ? 'Hide Details' : 'Shop This Look'}
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-4">
              {looks.map((look, idx) => (
                <button
                  key={look.id}
                  onClick={() => setCurrentLook(idx)}
                  className={`relative w-24 h-16 overflow-hidden transition-all ${currentLook === idx ? 'ring-2 ring-white' : 'opacity-50 hover:opacity-100'}`}
                >
                  <img src={look.image} alt={look.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Side Arrows */}
        <button
          onClick={() => setCurrentLook(prev => prev === 0 ? looks.length - 1 : prev - 1)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button
          onClick={() => setCurrentLook(prev => prev === looks.length - 1 ? 0 : prev + 1)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
    </motion.div>
  );
};

export default LookBook;
