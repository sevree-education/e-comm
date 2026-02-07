import { Link, useLocation } from 'react-router-dom';
import { Package, ShoppingCart, LayoutDashboard, LogOut } from 'lucide-react';

export default function AdminSidebar() {
  const location = useLocation();
  
  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20}/> },
    { name: 'Orders', path: '/admin/orders', icon: <ShoppingCart size={20}/> },
    { name: 'Products', path: '/admin/inventory', icon: <Package size={20}/> },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-100 min-h-screen p-6">
      <div className="mb-10 px-2">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Admin Panel</p>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
              location.pathname === item.path 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-black'
            }`}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="mt-20 pt-10 border-t border-gray-50">
        <Link to="/" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-600 transition">
          <LogOut size={20}/>
          Logout
        </Link>
      </div>
    </aside>
  );
}