import { useEffect, useState } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { fetchProducts } from '../../services/googleSheet';
import type { Product } from '../../models/types';
import { Package, RefreshCw, ExternalLink } from 'lucide-react';

export default function Inventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchProducts();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50 -m-8">
      <AdminSidebar />
      <main className="flex-1 p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900">Inventory Management</h1>
            <p className="text-gray-500">Manage your product catalog and stock levels.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={loadData}
              className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition"
              title="Refresh Data"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            </button>
            <a 
              href="https://docs.google.com/spreadsheets/d/1KYOPFQtfi-DGBPRin_KjsMB8WG-rZdYwXxIbptZFpzg/edit" 
              target="_blank" 
              rel="noreferrer"
              className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-600 transition shadow-lg"
            >
              <ExternalLink size={18} />
              Edit in Google Sheets
            </a>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4">
          {loading ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
              <p className="text-gray-400 font-medium">Syncing with Google Sheets...</p>
            </div>
          ) : (
            products.map((product) => (
              <div key={product.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-6 hover:shadow-md transition">
                <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{product.name}</h3>
                  <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">{product.category}</p>
                </div>
                <div className="text-right px-6">
                  <p className="text-sm text-gray-400 font-medium">Price</p>
                  <p className="font-black text-lg">${product.price}</p>
                </div>
                <div className="px-6 border-l border-gray-50 text-gray-400">
                  <p className="text-[10px] uppercase font-bold tracking-widest">ID: {product.id}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}