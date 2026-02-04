import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context';
import { Button } from '../common';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity } = useCart();

  // Calculate discounted total
  const getItemPrice = (item) => {
    const discount = item.offer || 0;
    return item.price * (1 - discount / 100);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountedTotal = cart.reduce((sum, item) => sum + (getItemPrice(item) * item.quantity), 0);
  const totalSavings = subtotal - discountedTotal;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-boto-800 z-50 shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-boto-700 flex justify-between items-center">
              <h2 className="text-xl font-bold tracking-wide">CART ({cart.length})</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 6-12 12"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                  <p>Your cart is empty</p>
                  <Button onClick={onClose} variant="ghost">Continue Shopping</Button>
                </div>
              ) : (
                cart.map((item) => {
                  const itemPrice = getItemPrice(item);
                  const hasDiscount = item.offer > 0;
                  
                  return (
                    <motion.div
                      layout
                      key={item.cartId}
                      className="flex gap-4 bg-boto-700/50 p-4 rounded-sm"
                    >
                      <div className="w-20 h-24 bg-boto-600 flex-shrink-0 relative">
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                        {hasDiscount && (
                          <div className="absolute top-1 right-1 bg-accent-glow text-black px-1.5 py-0.5 text-[10px] font-bold rounded-sm">
                            {item.offer}%
                          </div>
                        )}
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="text-sm text-gray-500">{item.size} / <span className="inline-block w-3 h-3 rounded-full border border-gray-600" style={{ backgroundColor: item.color }}></span></p>
                          {hasDiscount && (
                            <p className="text-xs text-accent-glow mt-1">
                              Save ${((item.price - itemPrice) * item.quantity).toFixed(2)}
                            </p>
                          )}
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-3 bg-boto-800 rounded-full px-3 py-1">
                            <button
                              onClick={() => updateQuantity(item.cartId, -1)}
                              className="text-gray-400 hover:text-white"
                            >-</button>
                            <span className="text-sm w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.cartId, 1)}
                              className="text-gray-400 hover:text-white"
                            >+</button>
                          </div>
                          <div className="text-right">
                            {hasDiscount && (
                              <div className="text-xs text-gray-500 line-through">
                                ${(item.price * item.quantity).toFixed(2)}
                              </div>
                            )}
                            <span className="font-medium">${(itemPrice * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartId)}
                        className="text-gray-500 hover:text-accent-glow transition-colors self-start"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                      </button>
                    </motion.div>
                  );
                })
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-boto-700 space-y-4 bg-boto-800">
                {totalSavings > 0 && (
                  <div className="flex justify-between text-sm text-accent-glow bg-accent-glow/10 px-3 py-2 rounded-sm">
                    <span>You're saving</span>
                    <span className="font-bold">${totalSavings.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="font-bold">${discountedTotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-500">Shipping and taxes calculated at checkout</p>
                <Button className="w-full">Checkout</Button>
                <Button onClick={onClose} variant="ghost" className="w-full">Continue Shopping</Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
