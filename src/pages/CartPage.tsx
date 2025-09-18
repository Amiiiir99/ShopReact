
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Trash2, ShoppingBag, ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';

const CartPage = () => {
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  
  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      clearCart();
      setIsCheckingOut(false);
    }, 2000);
  };
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      <main className="flex-grow pt-6 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
          
          {items.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <h2 className="text-2xl font-medium mb-2">Your cart is empty</h2>
              <p className="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
              <Button asChild>
                <Link to="/products">Continue Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {/* Cart Header - Desktop */}
                <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-2 bg-gray-50 rounded-lg">
                  <div className="col-span-6">
                    <span className="font-medium text-gray-600">Product</span>
                  </div>
                  <div className="col-span-2 text-center">
                    <span className="font-medium text-gray-600">Price</span>
                  </div>
                  <div className="col-span-2 text-center">
                    <span className="font-medium text-gray-600">Quantity</span>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="font-medium text-gray-600">Total</span>
                  </div>
                </div>
                
                {/* Cart Items */}
                {items.map(item => (
                  <div key={item.product.id} className="border rounded-lg p-4 grid grid-cols-12 gap-4 items-center">
                    {/* Product Image & Name */}
                    <div className="col-span-12 md:col-span-6 flex items-center space-x-4">
                      <Link to={`/product/${item.product.id}`} className="shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-20 h-20 object-cover rounded" />
                      </Link>
                      <div>
                        <Link to={`/product/${item.product.id}`} className="font-medium hover:text-primary">
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-gray-500 mt-1">
                          Category: {item.product.category.charAt(0).toUpperCase() + item.product.category.slice(1)}
                        </p>
                      </div>
                    </div>
                    
                    {/* Price */}
                    <div className="col-span-4 md:col-span-2 text-center md:text-center">
                      <span className="md:hidden text-sm text-gray-500 mr-2">Price:</span>
                      <span>${item.product.price.toFixed(2)}</span>
                    </div>
                    
                    {/* Quantity */}
                    <div className="col-span-4 md:col-span-2 flex justify-center items-center">
                      <Button 
                        variant="outline" 
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <span className="mx-2 w-8 text-center">{item.quantity}</span>
                      <Button 
                        variant="outline" 
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    {/* Total & Remove */}
                    <div className="col-span-4 md:col-span-2 flex items-center justify-between md:justify-end space-x-2">
                      <span className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => removeItem(item.product.id)}
                        className="text-gray-500 hover:text-white hover:bg-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                
                {/* Actions */}
                <div className="flex justify-between mt-6">
                  <Button asChild variant="outline">
                    <Link to="/products">
                      <ShoppingBag className="h-4 w-4 mr-2" /> Continue Shopping
                    </Link>
                  </Button>
                  <Button variant="destructive" onClick={clearCart}>
                    <Trash2 className="h-4 w-4 mr-2" /> Clear Cart
                  </Button>
                </div>
              </div>
              
              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h2 className="text-lg font-bold mb-4">Order Summary</h2>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span>{subtotal > 50 ? 'Free' : '$4.99'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span>${(subtotal * 0.07).toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <div className="border-t pt-3 mb-6">
                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span>${(subtotal + (subtotal > 50 ? 0 : 4.99) + (subtotal * 0.07)).toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full"
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                  >
                    {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
                  </Button>
                  
                  <div className="mt-4 text-xs text-gray-500 text-center">
                    Secure checkout powered by Stripe
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CartPage;
