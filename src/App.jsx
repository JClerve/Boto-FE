import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useCart } from './context';
import { Navigation, Footer, CartDrawer, LookBook } from './components';
import AuthModal from './components/auth/AuthModal';
import AdminDashboard from './components/admin/AdminDashboard';
import { Home, Shop, Collections, About } from './pages';

const App = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeLookBook, setActiveLookBook] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const { count, addToCart } = useCart();

  const handleAddToCartFromLookBook = (product) => {
    addToCart(product, "M", "#000000");
  };

  return (
    <div className="min-h-screen bg-boto-900 text-white">
      <div className="grain-overlay" />
      <Navigation 
        onCartClick={() => setIsCartOpen(true)} 
        cartCount={count}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      <AdminDashboard isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/collections" element={<Collections onOpenLookBook={setActiveLookBook} />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />

      <AnimatePresence>
        {activeLookBook && (
          <LookBook
            collectionName={activeLookBook.name}
            onClose={() => setActiveLookBook(null)}
            onAddToCart={handleAddToCartFromLookBook}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
