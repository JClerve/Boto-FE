import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context';
import { PRODUCTS } from '../data/products';
import {
  Hero,
  QualitySection,
  Footer,
  ProductCard,
  QuickViewModal,
  Filters
} from '../components';

const Home = () => {
  const [filter, setFilter] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    if (filter === "All") return PRODUCTS;
    return PRODUCTS.filter(p => p.category === filter);
  }, [filter]);

  return (
    <>
      <Hero />

      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">Latest Drops</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Curated essentials featuring heavyweight cotton, box silhouettes, and subtle distressing.
          </p>
        </div>

        <Filters activeFilter={filter} onFilterChange={setFilter} />

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <QualitySection />

      <AnimatePresence>
        {selectedProduct && (
          <QuickViewModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Home;
