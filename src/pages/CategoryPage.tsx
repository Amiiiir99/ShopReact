
import { useParams, Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { getProductsByCategory, categories } from '@/data/products';

const CategoryPage = () => {
  const { id } = useParams<{ id: string }>();
  const products = getProductsByCategory(id || '');
  const category = categories.find(cat => cat.id === id);
  
  if (!category) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Category not found</h1>
            <p className="text-gray-500 mb-4">The category you are looking for does not exist.</p>
            <Link to="/categories" className="text-primary hover:underline">
              View all categories
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      <main className="flex-grow pt-6 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Header */}
          <div 
            className="h-48 rounded-2xl overflow-hidden mb-8 flex items-center justify-center bg-center bg-cover"
            style={{ backgroundImage: `url(${category.image})` }}
          >
            <div className="bg-black/50 w-full h-full flex items-center justify-center">
              <h1 className="text-4xl font-bold text-white">{category.name}</h1>
            </div>
          </div>
          
          {/* Breadcrumbs */}
          <nav className="mb-8">
            <ol className="flex text-sm">
              <li className="mr-2">
                <Link to="/" className="text-gray-500 hover:text-primary">Home</Link>
              </li>
              <li className="mx-2 text-gray-500">/</li>
              <li className="mr-2">
                <Link to="/categories" className="text-gray-500 hover:text-primary">Categories</Link>
              </li>
              <li className="mx-2 text-gray-500">/</li>
              <li className="text-primary">{category.name}</li>
            </ol>
          </nav>
          
          {/* Product Grid */}
          <div className="mb-4">
            <p className="text-gray-500">
              Showing {products.length} {products.length === 1 ? 'product' : 'products'}
            </p>
          </div>
          
          {products.length === 0 ? (
            <div className="py-12 text-center">
              <h3 className="text-xl font-medium mb-2">No products found</h3>
              <p className="text-gray-500 mb-4">There are no products in this category yet.</p>
              <Link to="/products" className="text-primary hover:underline">
                View all products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CategoryPage;
