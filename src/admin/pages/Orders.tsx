import { useEffect, useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { fetchOrders } from '../../services/googleSheet';
import type { Order } from '../../models/types';

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders().then(data => {
      setOrders(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50 -m-8">
      <AdminSidebar />
      <main className="flex-1 p-10">
        <h1 className="text-3xl font-black mb-8">Customer Orders</h1>
        
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-400 font-bold">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan={4} className="p-10 text-center text-gray-400">Loading orders...</td></tr>
              ) : orders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm">{order.date}</td>
                  <td className="px-6 py-4 font-medium">{order.name} {order.surname}</td>
                  <td className="px-6 py-4 font-bold text-blue-600">${order.total}</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Paid</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}