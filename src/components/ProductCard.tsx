
import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();
  
  return (
    <div className="group bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <Link to={`/product/${product.id}`}>
        <div className="overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="product-image"
          />
        </div>
      </Link>
      
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-2">
          <Link to={`/product/${product.id}`} className='flex-1 min-w-0'>
            <h3 className="text-lg font-medium text-gray-900 hover:text-primary transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          
          <span className="text-lg font-semibold whitespace-nowrap">${product.price.toFixed(2)}</span>
        </div>
        
        <p className="mt-2 text-sm text-gray-500 line-clamp-2">{product.description}</p>
        
        <div className="mt-auto pt-4">
          <Button 
            onClick={() => addItem(product)} 
            size="sm"
            className="w-full"
          >
            <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
