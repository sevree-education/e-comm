import { useEffect, useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import StatCard from '../components/StatCard';
import { DollarSign, ShoppingCart, Package } from 'lucide-react';
import { fetchOrders, fetchProducts } from '../../services/googleSheet';

export default function Dashboard() {
  const [stats, setStats] = useState({ revenue: 0, orders: 0, products: 0 });

  useEffect(() => {
    Promise.all([fetchOrders(), fetchProducts()]).then(([orders, products]) => {
      const totalRev = orders.reduce((sum, o) => sum + o.total, 0);
      setStats({
        revenue: totalRev,
        orders: orders.length,
        products: products.length
      });
    });
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50 -m-8">
      <AdminSidebar />
      <main className="flex-1 p-10">
        <h1 className="text-3xl font-black mb-8">Command Center</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatCard label="Total Revenue" value={`$${stats.revenue.toFixed(2)}`} icon={<DollarSign/>} />
          <StatCard label="Total Orders" value={stats.orders} icon={<ShoppingCart/>} />
          <StatCard label="Active Inventory" value={stats.products} icon={<Package/>} />
        </div>
        {/* Add more UI as needed */}
      </main>
    </div>
  );
}