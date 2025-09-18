
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { getProductById, products } from '@/data/products';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star, Heart, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import ProductCard from '@/components/ProductCard';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const { addItem } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  
  // Get related products from same category
  const relatedProducts = products
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);
  
  if (!product) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product not found</h1>
            <p className="text-gray-500 mb-4">The product you are looking for does not exist.</p>
            <Button asChild>
              <Link to="/products">Back to Products</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  const handleAddToCart = () => {
    addItem(product, quantity);
  };
  
  const handleWishlist = () => {
    toast({
      title: 'Added to Wishlist',
      description: `${product.name} has been added to your wishlist`,
    });
  };
  
  const handleShare = () => {
    toast({
      title: 'Share Link Copied',
      description: 'Product link copied to clipboard',
    });
    navigator.clipboard.writeText(window.location.href);
  };
  
  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      <main className="flex-grow pt-6 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="mb-6">
            <ol className="flex text-sm">
              <li className="mr-2">
                <Link to="/" className="text-gray-500 hover:text-primary">Home</Link>
              </li>
              <li className="mx-2 text-gray-500">/</li>
              <li className="mr-2">
                <Link to="/products" className="text-gray-500 hover:text-primary">Products</Link>
              </li>
              <li className="mx-2 text-gray-500">/</li>
              <li className="text-primary">{product.name}</li>
            </ol>
          </nav>
          
          {/* Product Detail */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Product Image */}
            <div className="bg-white rounded-lg overflow-hidden border">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-auto object-cover"
              />
            </div>
            
            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star 
                      key={star}
                      className={`h-5 w-5 ${star <= 4 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-500">(12 reviews)</span>
              </div>
              
              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
                {product.price > 50 && (
                  <span className="ml-2 text-sm text-green-600">Free shipping</span>
                )}
              </div>
              
              {/* Description */}
              <p className="text-gray-600 mb-6">{product.description}</p>
              
              {/* Availability */}
              <div className="mb-6">
                <span className="text-sm font-medium mr-2">Availability:</span>
                <span className={`text-sm ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
              
              {/* Quantity */}
              <div className="mb-6">
                <label className="text-sm font-medium block mb-2">Quantity</label>
                <div className="flex items-center">
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={decrementQuantity}
                    disabled={quantity <= 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="mx-4 text-center w-8">{quantity}</span>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={incrementQuantity}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 mb-8">
                <Button 
                  onClick={handleAddToCart} 
                  className="flex-1 md:flex-none"
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" /> Add to Cart
                </Button>
                <Button 
                  variant="outline"
                  onClick={handleWishlist}
                  className="flex-1 md:flex-none"
                >
                  <Heart className="h-5 w-5 mr-2" /> Wishlist
                </Button>
                <Button 
                  variant="outline"
                  onClick={handleShare}
                  className="flex-1 md:flex-none"
                >
                  <Share2 className="h-5 w-5 mr-2" /> Share
                </Button>
              </div>
              
              {/* Category */}
              <div>
                <span className="text-sm font-medium">Category: </span>
                <Link 
                  to={`/category/${product.category}`}
                  className="text-sm text-primary hover:underline"
                >
                  {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                </Link>
              </div>
            </div>
          </div>
          
          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Related Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {relatedProducts.map(relatedProduct => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProductDetailPage;
