import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../../context';
import { Badge, Button } from '../common';
import SizeSelector from './SizeSelector';
import ColorSelector from './ColorSelector';

const QuickViewModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity] = useState(1);

  const discountedPrice = product.offer > 0 
    ? (product.price * (1 - product.offer / 100)).toFixed(2)
    : product.price;
  const savings = product.offer > 0 ? (product.price - discountedPrice).toFixed(2) : 0;

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-boto-800 w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar rounded-sm"
        onClick={e => e.stopPropagation()}
      >
        <div className="grid md:grid-cols-2 gap-0">
          <div className="aspect-square md:aspect-auto relative bg-boto-700">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <button
              onClick={onClose}
              className="absolute top-4 left-4 md:hidden w-10 h-10 bg-black/50 flex items-center justify-center rounded-full"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 6-12 12"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>

          <div className="p-8 md:p-12 flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                {product.badge && <Badge text={product.badge} />}
                {product.offer > 0 && (
                  <div className="inline-block bg-accent-glow text-black px-3 py-1 text-xs font-bold rounded-sm mt-2">
                    {product.offer}% OFF - SAVE ${savings}
                  </div>
                )}
                <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-2 font-display">{product.name}</h2>
                <div className="flex items-center gap-3">
                  {product.offer > 0 && (
                    <p className="text-lg text-gray-500 line-through">${product.price}</p>
                  )}
                  <p className={`text-2xl ${product.offer > 0 ? 'text-accent-glow' : 'text-gray-300'}`}>
                    ${discountedPrice}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="hidden md:flex w-10 h-10 items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 6-12 12"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>

            <p className="text-gray-400 mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-6 mb-8">
              <div>
                <label className="text-xs uppercase tracking-wider text-gray-500 mb-3 block">Color</label>
                <ColorSelector
                  colors={product.colors}
                  selected={selectedColor}
                  onSelect={setSelectedColor}
                />
              </div>

              <div>
                <label className="(discountedPrice * quantity).toFixed(2)ng-wider text-gray-500 mb-3 block">Size</label>
                <SizeSelector
                  sizes={product.sizes}
                  selected={selectedSize}
                  onSelect={setSelectedSize}
                />
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-boto-700 space-y-4">
              <div className="flex gap-4">
                <Button onClick={handleAddToCart} className="flex-1">
                  Add to Cart - ${product.price * quantity}
                </Button>
              </div>
              <p className="text-xs text-gray-500 text-center">
                Free shipping on orders over $150
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default QuickViewModal;
