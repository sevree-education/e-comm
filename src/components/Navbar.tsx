import { Link } from 'react-router-dom';
import { ShoppingCart, LayoutDashboard } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cart } = useCart();
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-black tracking-tighter text-black">
          SQUARED<span className="text-blue-600">.</span>
        </Link>
        <div className="flex items-center gap-8">
          <Link to="/products" className="font-medium text-gray-600 hover:text-black transition">Shop</Link>
          <Link to="/cart" className="relative p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition">
            <ShoppingCart size={20} />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {count}
              </span>
            )}
          </Link>
          <Link to="/admin/dashboard" className="text-gray-400 hover:text-black">
            <LayoutDashboard size={20} />
          </Link>
        </div>
      </div>
    </nav>
  );
}