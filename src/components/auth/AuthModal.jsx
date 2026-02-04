import { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context';

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });
  const [error, setError] = useState('');
  const { login, signup } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const success = login(formData.email, formData.password);
      if (success) {
        onClose();
        setFormData({ email: '', password: '', name: '' });
      } else {
        setError('Invalid credentials');
      }
    } else {
      if (!formData.name) {
        setError('Please enter your name');
        return;
      }
      signup(formData.name, formData.email, formData.password);
      onClose();
      setFormData({ email: '', password: '', name: '' });
    }
  };

  const handleClose = () => {
    onClose();
    setFormData({ email: '', password: '', name: '' });
    setError('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          onClick={handleClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-boto-800 border border-boto-700 rounded-sm shadow-2xl z-10"
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>

          <div className="p-8">
            <div className="mb-6">
              <div className="flex gap-4 border-b border-boto-700">
                <button
                  onClick={() => {
                    setIsLogin(true);
                    setError('');
                  }}
                  className={`pb-3 px-1 font-medium transition-colors ${
                    isLogin
                      ? 'text-white border-b-2 border-white'
                      : 'text-white/40 hover:text-white/60'
                  }`}
                >
                  LOGIN
                </button>
                <button
                  onClick={() => {
                    setIsLogin(false);
                    setError('');
                  }}
                  className={`pb-3 px-1 font-medium transition-colors ${
                    !isLogin
                      ? 'text-white border-b-2 border-white'
                      : 'text-white/40 hover:text-white/60'
                  }`}
                >
                  SIGN UP
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-boto-900 border border-boto-700 text-white rounded-sm focus:outline-none focus:border-white/20 transition-colors"
                    required={!isLogin}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-boto-900 border border-boto-700 text-white rounded-sm focus:outline-none focus:border-white/20 transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-boto-900 border border-boto-700 text-white rounded-sm focus:outline-none focus:border-white/20 transition-colors"
                  required
                />
              </div>

              {error && (
                <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-sm">
                  {error}
                </div>
              )}

              {isLogin && (
                <div className="text-xs text-white/40">
                  Demo: admin@boto.com / admin123
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-white text-black py-3 font-medium hover:bg-white/90 transition-colors"
              >
                {isLogin ? 'LOGIN' : 'SIGN UP'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AuthModal;
