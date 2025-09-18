
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-8">
            <Link to="/" className="text-xl font-bold text-primary">ShopReact</Link>
            <p className="text-gray-500 max-w-xs">
              Modern e-commerce built with React and Tailwind CSS.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-primary">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">Shop</h3>
            <ul className="space-y-4">
              <li><Link to="/products" className="text-base text-gray-500 hover:text-primary">All Products</Link></li>
              <li><Link to="/categories" className="text-base text-gray-500 hover:text-primary">Categories</Link></li>
              <li><Link to="/featured" className="text-base text-gray-500 hover:text-primary">Featured</Link></li>
              <li><Link to="/sale" className="text-base text-gray-500 hover:text-primary">Sale</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">Account</h3>
            <ul className="space-y-4">
              <li><Link to="/account" className="text-base text-gray-500 hover:text-primary">My Account</Link></li>
              <li><Link to="/orders" className="text-base text-gray-500 hover:text-primary">Orders</Link></li>
              <li><Link to="/wishlist" className="text-base text-gray-500 hover:text-primary">Wishlist</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-base text-gray-500 hover:text-primary">About Us</Link></li>
              <li><Link to="/contact" className="text-base text-gray-500 hover:text-primary">Contact Us</Link></li>
              <li><Link to="/privacy" className="text-base text-gray-500 hover:text-primary">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-base text-gray-500 hover:text-primary">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-gray-200 pt-8">
          <p className="text-base text-gray-400 text-center">
            &copy; {new Date().getFullYear()} ShopReact. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
