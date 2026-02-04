import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge, Button } from '../common';

const ProductCard = ({ product, onQuickView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const discountedPrice = product.offer > 0 
    ? (product.price * (1 - product.offer / 100)).toFixed(2)
    : null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] bg-boto-800 overflow-hidden mb-4">
        <motion.img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.6 }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-boto-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {product.badge && (
          <div className="absolute top-4 left-4">
            <Badge text={product.badge} />
          </div>
        )}

        {product.offer > 0 && (
          <div className="absolute top-4 right-4 bg-accent-glow text-black px-3 py-1 text-xs font-bold rounded-sm">
            {product.offer}% OFF
          </div>
        )}

        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-0 left-0 right-0 p-4"
            >
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickView(product);
                }}
                className="w-full backdrop-blur-md bg-white/90"
              >
                Quick View
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <h3 className="font-medium text-lg tracking-wide group-hover:text-gray-300 transition-colors">
            {product.name}
          </h3>
          <div className="flex flex-col items-end">
            {discountedPrice ? (
              <>
                <span className="text-gray-500 line-through text-sm">${product.price}</span>
                <span className="text-accent-glow font-bold">${discountedPrice}</span>
              </>
            ) : (
              <span className="text-gray-400">${product.price}</span>
            )}
          </div>
        </div>
        <p className="text-sm text-gray-500">{product.category}</p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
