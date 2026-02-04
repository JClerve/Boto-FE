import { useState, useRef, useEffect } from 'react';
import { User, LogOut, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context';

const ProfileDropdown = ({ onOpenAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, isAdmin, logout } = useAuth();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  const handleAdminClick = () => {
    onOpenAdmin();
    setIsOpen(false);
  };

  if (!user) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-boto-800 border border-boto-700 hover:border-white/20 transition-colors rounded-sm"
      >
        <div className="w-8 h-8 rounded-full bg-boto-700 flex items-center justify-center">
          <User size={16} className="text-white" />
        </div>
        <span className="text-sm text-white">{user.name}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-56 bg-boto-800 border border-boto-700 shadow-2xl rounded-sm overflow-hidden z-50"
          >
            <div className="px-4 py-3 border-b border-boto-700">
              <div className="text-sm font-medium text-white">{user.name}</div>
              <div className="text-xs text-white/40 mt-1">{user.email}</div>
              {isAdmin && (
                <div className="mt-2">
                  <span className="inline-block px-2 py-1 bg-accent-glow/20 text-accent-glow text-xs font-medium rounded-sm">
                    ADMIN
                  </span>
                </div>
              )}
            </div>

            <div className="py-2">
              {isAdmin && (
                <button
                  onClick={handleAdminClick}
                  className="w-full px-4 py-2 text-left text-sm text-white hover:bg-boto-700 transition-colors flex items-center gap-3"
                >
                  <Settings size={16} />
                  Admin Dashboard
                </button>
              )}
              <button
                onClick={handleLogout}
                className="w-full px-4 py-2 text-left text-sm text-white hover:bg-boto-700 transition-colors flex items-center gap-3"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileDropdown;
