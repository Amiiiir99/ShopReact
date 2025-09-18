
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { items } = useCart();
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold text-primary">ShopReact</span>
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link to="/" className="border-transparent text-gray-500 hover:border-primary hover:text-primary px-1 pt-1 border-b-2 text-sm font-medium">
                Home
              </Link>
              <Link to="/products" className="border-transparent text-gray-500 hover:border-primary hover:text-primary px-1 pt-1 border-b-2 text-sm font-medium">
                Products
              </Link>
              <Link to="/categories" className="border-transparent text-gray-500 hover:border-primary hover:text-primary px-1 pt-1 border-b-2 text-sm font-medium">
                Categories
              </Link>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-4">
            <Link to="/account" className="text-gray-500 hover:text-primary p-1 rounded-full">
              <User className="h-6 w-6" />
            </Link>
            <Link to="/cart" className="text-gray-500 hover:text-primary p-1 rounded-full relative">
              <ShoppingCart className="h-6 w-6" />
              {items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </Link>
          </div>
          <div className="flex items-center sm:hidden">
            <Button variant="ghost" onClick={toggleMenu} size="icon">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="sm:hidden">
          <div className="pt-2 pb-3 space-y-1">
            <Link to="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary" onClick={toggleMenu}>
              Home
            </Link>
            <Link to="/products" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary" onClick={toggleMenu}>
              Products
            </Link>
            <Link to="/categories" className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary" onClick={toggleMenu}>
              Categories
            </Link>
          </div>
          <div className="border-t border-gray-200 pt-4 pb-3">
            <div className="flex items-center px-4 space-x-4">
              <Link to="/account" className="flex items-center space-x-2" onClick={toggleMenu}>
                <User className="h-6 w-6 text-gray-500" />
                <span className="text-base font-medium text-gray-700">Account</span>
              </Link>
            </div>
            <div className="mt-3 px-2 space-y-1">
              <Link to="/cart" className="flex items-center space-x-2 px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary" onClick={toggleMenu}>
                <ShoppingCart className="h-6 w-6 text-gray-500" />
                <span>Cart ({items.length})</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
