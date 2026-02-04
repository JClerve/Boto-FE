import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ProductForm = ({ product, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    offer: 0,
    description: '',
    image: '',
    isNew: false,
    isBestseller: false
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        price: product.price || '',
        category: product.category || '',
        stock: product.stock || '',
        offer: product.offer || 0,
        description: product.description || '',
        image: product.images?.[0] || '',
        isNew: product.isNew || false,
        isBestseller: product.badge === 'BESTSELLER'
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="bg-boto-800 border border-boto-700 rounded-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">
          {product ? 'Edit Product' : 'Add New Product'}
        </h3>
        <button
          onClick={onCancel}
          className="text-white/60 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-boto-900 border border-boto-700 text-white rounded-sm focus:outline-none focus:border-white/20"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-boto-900 border border-boto-700 text-white rounded-sm focus:outline-none focus:border-white/20"
              required
            >
              <option value="">Select Category</option>
              <option value="Oversized">Oversized</option>
              <option value="Graphic">Graphic</option>
              <option value="Box Fit">Box Fit</option>
              <option value="Vintage">Vintage</option>
              <option value="Performance">Performance</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Price ($)
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-boto-900 border border-boto-700 text-white rounded-sm focus:outline-none focus:border-white/20"
              required
              min="0"
              step="0.01"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Stock
            </label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-boto-900 border border-boto-700 text-white rounded-sm focus:outline-none focus:border-white/20"
              required
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Offer (%)
            </label>
            <input
              type="number"
              name="offer"
              value={formData.offer}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-boto-900 border border-boto-700 text-white rounded-sm focus:outline-none focus:border-white/20"
              min="0"
              max="100"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-white/80 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            className="w-full px-4 py-2 bg-boto-900 border border-boto-700 text-white rounded-sm focus:outline-none focus:border-white/20 resize-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white/80 mb-2">
            Image URL
          </label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-boto-900 border border-boto-700 text-white rounded-sm focus:outline-none focus:border-white/20"
            required
          />
        </div>

        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="isNew"
              checked={formData.isNew}
              onChange={handleChange}
              className="w-4 h-4 bg-boto-900 border border-boto-700 rounded-sm focus:outline-none focus:ring-2 focus:ring-white/20"
            />
            <span className="text-sm text-white/80">Mark as New</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="isBestseller"
              checked={formData.isBestseller}
              onChange={handleChange}
              className="w-4 h-4 bg-boto-900 border border-boto-700 rounded-sm focus:outline-none focus:ring-2 focus:ring-white/20"
            />
            <span className="text-sm text-white/80">Mark as Bestseller</span>
          </label>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-white text-black py-3 font-medium hover:bg-white/90 transition-colors"
          >
            {product ? 'Update Product' : 'Add Product'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 border border-boto-700 text-white hover:bg-boto-700 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
