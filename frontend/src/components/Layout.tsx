import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  ShoppingCartIcon, 
  UserCircleIcon, 
  PlusIcon,
  HeartIcon,
  Bars3Icon,
  XMarkIcon 
} from '@heroicons/react/24/outline';
import { useState } from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo and primary navigation */}
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-blue-600">
                ThriftLoop
              </Link>
              <div className="hidden md:ml-10 md:flex md:items-baseline md:space-x-8">
                <Link 
                  to="/" 
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Home
                </Link>
                <Link 
                  to="/shop" 
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Shop
                </Link>
                {isAuthenticated && (
                  <Link 
                    to="/add-product" 
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1"
                  >
                    <PlusIcon className="h-4 w-4" />
                    <span>Sell</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Desktop user menu */}
            <div className="hidden md:flex md:items-center md:space-x-4">
              {isAuthenticated ? (
                <>
                  <Link 
                    to="/cart" 
                    className="text-gray-600 hover:text-gray-900 p-2 rounded-md transition-colors"
                    title="Saved Items"
                  >
                    <ShoppingCartIcon className="h-6 w-6" />
                  </Link>
                  <Link 
                    to="/profile" 
                    className="text-gray-600 hover:text-gray-900 p-2 rounded-md transition-colors"
                    title="Profile"
                  >
                    <UserCircleIcon className="h-6 w-6" />
                  </Link>
                  <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-200">
                    <img
                      src={user?.profilePic || '/default-avatar.png'}
                      alt={user?.username}
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="hidden lg:block">
                      <p className="text-sm font-medium text-gray-900">{user?.username}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    to="/login"
                    className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm font-medium transition-colors"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-600 hover:text-gray-900 p-2 rounded-md"
              >
                {mobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
              <Link
                to="/"
                className="text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/shop"
                className="text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop
              </Link>
              {isAuthenticated && (
                <>
                  <Link
                    to="/add-product"
                    className="text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium flex items-center space-x-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <PlusIcon className="h-5 w-5" />
                    <span>Sell Item</span>
                  </Link>
                  <Link
                    to="/cart"
                    className="text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium flex items-center space-x-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <ShoppingCartIcon className="h-5 w-5" />
                    <span>Saved Items</span>
                  </Link>
                  <Link
                    to="/profile"
                    className="text-gray-600 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium flex items-center space-x-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <UserCircleIcon className="h-5 w-5" />
                    <span>Profile</span>
                  </Link>
                </>
              )}
              
              <div className="border-t border-gray-200 pt-4">
                {isAuthenticated ? (
                  <div className="px-3 py-2">
                    <div className="flex items-center space-x-3 mb-3">
                      <img
                        src={user?.profilePic || '/default-avatar.png'}
                        alt={user?.username}
                        className="w-8 h-8 rounded-full"
                      />
                      <p className="text-base font-medium text-gray-900">{user?.username}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="text-gray-600 hover:text-gray-900 text-base font-medium"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="px-3 py-2 space-y-2">
                    <Link
                      to="/login"
                      className="block text-gray-600 hover:text-gray-900 text-base font-medium"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-base font-medium text-center"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
      
      <main className="flex-1">{children}</main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <Link to="/" className="text-2xl font-bold text-blue-600 mb-4 block">
              ThriftLoop
            </Link>
            <p className="text-gray-600 mb-4">
              Your destination for sustainable fashion and unique finds.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-500">
              <Link to="/shop" className="hover:text-gray-700">Shop</Link>
              <Link to="/about" className="hover:text-gray-700">About</Link>
              <Link to="/contact" className="hover:text-gray-700">Contact</Link>
              <Link to="/terms" className="hover:text-gray-700">Terms</Link>
              <Link to="/privacy" className="hover:text-gray-700">Privacy</Link>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              © 2024 ThriftLoop. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
