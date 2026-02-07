import { useEffect, useState } from 'react';
import { fetchProducts } from '../services/googleSheet';
import type { Product } from '../models/types';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts().then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  if (loading) return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-10">
      {[1, 2, 3].map(i => <div key={i} className="h-80 bg-gray-200 animate-pulse rounded-2xl" />)}
    </div>
  );

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8">Our Collection</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map(product => (
          <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="aspect-square overflow-hidden bg-gray-100">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{product.category}</span>
              <h3 className="text-lg font-bold mt-1">{product.name}</h3>
              <p className="text-gray-500 text-sm mt-2 line-clamp-2">{product.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold">${product.price}</span>
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-black text-white p-3 rounded-full hover:bg-blue-600 transition-colors shadow-lg"
                >
                  <ShoppingBag size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}