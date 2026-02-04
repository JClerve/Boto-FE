import { useState } from 'react';
import { X, Package, ShoppingBag, DollarSign, TrendingUp, Edit2, Trash2, Plus, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS, SALES_DATA } from '../../data/products';
import StatCard from './StatCard';
import ProductForm from './ProductForm';

const AdminDashboard = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [products, setProducts] = useState(PRODUCTS);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);

  // Calculate stats
  const totalProducts = products.length;
  const totalCategories = [...new Set(products.map(p => p.category))].length;
  const totalSales = products.reduce((sum, p) => sum + p.sales, 0);
  const totalRevenue = products.reduce((sum, p) => sum + (p.price * p.sales), 0);
  const lowStockProducts = products.filter(p => p.stock < 20).length;

  const handleSaveProduct = (formData) => {
    if (editingProduct) {
      // Update existing product
      setProducts(products.map(p => 
        p.id === editingProduct.id 
          ? {
              ...p,
              name: formData.name,
              price: parseFloat(formData.price),
              category: formData.category,
              stock: parseInt(formData.stock),
              offer: parseInt(formData.offer),
              description: formData.description,
              images: [formData.image],
              isNew: formData.isNew,
              badge: formData.isBestseller ? 'BESTSELLER' : (formData.isNew ? 'NEW' : p.badge)
            }
          : p
      ));
    } else {
      // Add new product
      const newProduct = {
        id: Math.max(...products.map(p => p.id)) + 1,
        name: formData.name,
        price: parseFloat(formData.price),
        category: formData.category,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['#000000'],
        images: [formData.image],
        description: formData.description,
        badge: formData.isBestseller ? 'BESTSELLER' : (formData.isNew ? 'NEW' : null),
        stock: parseInt(formData.stock),
        sales: 0,
        offer: parseInt(formData.offer),
        isNew: formData.isNew
      };
      setProducts([...products, newProduct]);
    }
    setShowProductForm(false);
    setEditingProduct(null);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowProductForm(true);
    setActiveTab('add-product');
  };

  const handleDeleteProduct = (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setShowProductForm(true);
    setActiveTab('add-product');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-boto-900"
      >
        <div className="h-full flex">
          {/* Sidebar */}
          <div className="w-64 bg-boto-800 border-r border-boto-700 p-6">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">ADMIN</h2>
              <p className="text-sm text-white/40">Dashboard Panel</p>
            </div>

            <nav className="space-y-2">
              {[
                { id: 'overview', label: 'Overview', icon: TrendingUp },
                { id: 'products', label: 'Products', icon: Package },
                { id: 'add-product', label: 'Add Product', icon: Plus },
                { id: 'offers', label: 'Offers', icon: ShoppingBag }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id !== 'add-product') {
                      setShowProductForm(false);
                      setEditingProduct(null);
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm transition-colors ${
                    activeTab === tab.id
                      ? 'bg-white text-black'
                      : 'text-white/60 hover:text-white hover:bg-boto-700'
                  }`}
                >
                  <tab.icon size={18} />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Header with Back to Shop Button */}
            <div className="sticky top-0 z-10 bg-boto-900 border-b border-boto-700 px-8 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h1 className="text-xl font-bold font-display text-white">Admin Dashboard</h1>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-white text-black hover:bg-white/90 transition-colors rounded-sm flex items-center gap-2 font-medium text-sm"
              >
                <Home size={16} />
                Back to Shop
              </button>
            </div>
            <div className="p-8">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div>
                  
                  <div className="grid grid-cols-4 gap-6 mb-8">
                    <StatCard
                      title="Total Products"
                      value={totalProducts}
                      icon={Package}
                      trend={12}
                    />
                    <StatCard
                      title="Categories"
                      value={totalCategories}
                      icon={ShoppingBag}
                    />
                    <StatCard
                      title="Total Sales"
                      value={totalSales}
                      icon={TrendingUp}
                      trend={8}
                    />
                    <StatCard
                      title="Revenue"
                      value={`$${totalRevenue.toLocaleString()}`}
                      icon={DollarSign}
                      trend={15}
                    />
                  </div>

                  {/* Sales Chart */}
                  <div className="bg-boto-800 border border-boto-700 p-6 rounded-sm mb-8">
                    <h3 className="text-xl font-bold text-white mb-6">Sales Analytics</h3>
                    <div className="h-64 flex items-end gap-2">
                      {SALES_DATA.map((day, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center gap-2">
                          <div className="w-full bg-boto-700 rounded-sm relative group cursor-pointer">
                            <div
                              className="bg-white rounded-sm transition-all group-hover:bg-accent-glow"
                              style={{ height: `${(day.amount / 5000) * 100}%` }}
                            />
                            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-boto-900 border border-boto-700 px-3 py-2 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                              <div className="text-xs text-white font-bold">${day.amount}</div>
                              <div className="text-xs text-white/40">{day.orders} orders</div>
                            </div>
                          </div>
                          <div className="text-xs text-white/40">
                            {new Date(day.date).getDate()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-boto-800 border border-boto-700 p-6 rounded-sm">
                      <h3 className="text-lg font-bold text-white mb-4">Top Selling Products</h3>
                      <div className="space-y-3">
                        {products
                          .sort((a, b) => b.sales - a.sales)
                          .slice(0, 5)
                          .map(product => (
                            <div key={product.id} className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="w-10 h-10 object-cover rounded-sm"
                                />
                                <div>
                                  <div className="text-sm text-white font-medium">{product.name}</div>
                                  <div className="text-xs text-white/40">{product.category}</div>
                                </div>
                              </div>
                              <div className="text-sm text-white/60">{product.sales} sold</div>
                            </div>
                          ))}
                      </div>
                    </div>

                    <div className="bg-boto-800 border border-boto-700 p-6 rounded-sm">
                      <h3 className="text-lg font-bold text-white mb-4">Low Stock Alert</h3>
                      {lowStockProducts > 0 ? (
                        <div className="space-y-3">
                          {products
                            .filter(p => p.stock < 20)
                            .map(product => (
                              <div key={product.id} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={product.images[0]}
                                    alt={product.name}
                                    className="w-10 h-10 object-cover rounded-sm"
                                  />
                                  <div>
                                    <div className="text-sm text-white font-medium">{product.name}</div>
                                    <div className="text-xs text-white/40">{product.category}</div>
                                  </div>
                                </div>
                                <div className="text-sm text-red-400 font-medium">{product.stock} left</div>
                              </div>
                            ))}
                        </div>
                      ) : (
                        <div className="text-sm text-white/40">All products well stocked</div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Products Tab */}
              {activeTab === 'products' && (
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold text-white">Products Management</h1>
                    <button
                      onClick={handleAddNew}
                      className="px-6 py-3 bg-white text-black font-medium hover:bg-white/90 transition-colors flex items-center gap-2"
                    >
                      <Plus size={18} />
                      Add New Product
                    </button>
                  </div>

                  <div className="bg-boto-800 border border-boto-700 rounded-sm overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-boto-700">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                            Product
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                            Category
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                            Price
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                            Stock
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                            Sales
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                            Offer
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-white/60 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-boto-700">
                        {products.map(product => (
                          <tr key={product.id} className="hover:bg-boto-700/50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="w-12 h-12 object-cover rounded-sm"
                                />
                                <div>
                                  <div className="text-sm font-medium text-white">{product.name}</div>
                                  {product.badge && (
                                    <span className="text-xs text-accent-glow">{product.badge}</span>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-white/60">{product.category}</td>
                            <td className="px-6 py-4 text-sm text-white">${product.price}</td>
                            <td className="px-6 py-4">
                              <span className={`text-sm ${product.stock < 20 ? 'text-red-400' : 'text-white/60'}`}>
                                {product.stock}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-white/60">{product.sales}</td>
                            <td className="px-6 py-4">
                              {product.offer > 0 ? (
                                <span className="px-2 py-1 bg-accent-glow/20 text-accent-glow text-xs font-medium rounded-sm">
                                  {product.offer}% OFF
                                </span>
                              ) : (
                                <span className="text-sm text-white/40">-</span>
                              )}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleEditProduct(product)}
                                  className="p-2 text-white/60 hover:text-white hover:bg-boto-700 transition-colors rounded-sm"
                                >
                                  <Edit2 size={16} />
                                </button>
                                <button
                                  onClick={() => handleDeleteProduct(product.id)}
                                  className="p-2 text-red-400/60 hover:text-red-400 hover:bg-boto-700 transition-colors rounded-sm"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Add/Edit Product Tab */}
              {activeTab === 'add-product' && (
                <div>
                  <h1 className="text-3xl font-bold text-white mb-8">
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </h1>
                  <ProductForm
                    product={editingProduct}
                    onSave={handleSaveProduct}
                    onCancel={() => {
                      setShowProductForm(false);
                      setEditingProduct(null);
                      setActiveTab('products');
                    }}
                  />
                </div>
              )}

              {/* Offers Tab */}
              {activeTab === 'offers' && (
                <div>
                  <h1 className="text-3xl font-bold text-white mb-8">Active Offers</h1>
                  
                  <div className="grid grid-cols-3 gap-6">
                    {products
                      .filter(p => p.offer > 0)
                      .map(product => (
                        <div key={product.id} className="bg-boto-800 border border-boto-700 rounded-sm overflow-hidden">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-48 object-cover"
                          />
                          <div className="p-4">
                            <h3 className="text-lg font-bold text-white mb-2">{product.name}</h3>
                            <div className="flex items-center justify-between mb-3">
                              <div>
                                <div className="text-sm text-white/40 line-through">${product.price}</div>
                                <div className="text-xl font-bold text-white">
                                  ${(product.price * (1 - product.offer / 100)).toFixed(2)}
                                </div>
                              </div>
                              <div className="px-3 py-1 bg-accent-glow text-black text-sm font-bold rounded-sm">
                                {product.offer}% OFF
                              </div>
                            </div>
                            <div className="text-sm text-white/60">
                              {product.sales} sold • {product.stock} in stock
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>

                  {products.filter(p => p.offer > 0).length === 0 && (
                    <div className="text-center py-12">
                      <div className="text-white/40 mb-4">No active offers</div>
                      <button
                        onClick={() => setActiveTab('products')}
                        className="px-6 py-3 bg-white text-black font-medium hover:bg-white/90 transition-colors"
                      >
                        Add Offers to Products
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AdminDashboard;
