import { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context';
import { PRODUCTS } from '../data/products';
import { Badge, Button } from '../components/common';

const Shop = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const initialFilter = location.state?.filter || "All";
  const collectionName = location.state?.collectionName;
  
  const [filter, setFilter] = useState(initialFilter);
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    if (location.state?.filter) {
      setFilter(location.state.filter);
    }
  }, [location.state]);

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    if (filter !== "All") {
      result = result.filter(p => p.category === filter);
    }

    result = result.filter(p =>
      p.price >= priceRange[0] && p.price <= priceRange[1] &&
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    switch (sortBy) {
      case "price-low": return [...result].sort((a, b) => a.price - b.price);
      case "price-high": return [...result].sort((a, b) => b.price - a.price);
      case "newest": return [...result].reverse();
      default: return result;
    }
  }, [filter, sortBy, priceRange, searchQuery]);

  return (
    <div className="min-h-screen bg-boto-900 pt-20">
      <div className="bg-boto-800 border-b border-boto-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {collectionName && (
              <button
                onClick={() => navigate('/collections')}
                className="text-gray-400 hover:text-white mb-4 flex items-center gap-2 text-sm"
              >
                ← Back to Collections
              </button>
            )}
            <h1 className="text-5xl md:text-6xl font-bold font-display mb-4">
              {collectionName || "Shop All"}
            </h1>
            <p className="text-gray-400 max-w-2xl">
              {collectionName
                ? `Explore items from the ${collectionName} collection.`
                : "Explore our complete collection of heavyweight essentials."}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sticky top-20 z-30 bg-boto-900/95 backdrop-blur-md border-b border-boto-800 mb-8">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {["All", "Oversized", "Graphic", "Box Fit", "Vintage"].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-sm whitespace-nowrap transition-all ${
                  filter === cat ? 'bg-white text-boto-900' : 'bg-boto-800 text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-4 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-boto-800 border border-boto-700 px-4 py-2 text-sm focus:outline-none focus:border-white w-full md:w-64"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-boto-800 border border-boto-700 px-4 py-2 text-sm focus:outline-none focus:border-white text-gray-300"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group"
              >
                <div className="relative aspect-[3/4] bg-boto-800 mb-4 overflow-hidden">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  {product.badge && (
                    <div className="absolute top-3 left-3">
                      <Badge text={product.badge} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button 
                      onClick={() => addToCart(product, product.sizes[1] || product.sizes[0], product.colors[0])}
                      className="bg-white text-boto-900 px-4 py-2 text-sm font-medium hover:bg-gray-200 transition-colors"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-lg mb-1 group-hover:text-gray-300 transition-colors">{product.name}</h3>
                    <p className="text-sm text-gray-500">{product.category}</p>
                  </div>
                  <span className="font-medium">${product.price}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24 text-gray-500">
            <p className="text-xl mb-4">No products found</p>
            <Button onClick={() => { setFilter("All"); setSearchQuery(""); setPriceRange([0, 200]) }} variant="ghost">
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
