import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, total } = useCart();

  if (cart.length === 0) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold">Your cart is empty</h2>
      <Link to="/products" className="text-blue-600 underline mt-4 inline-block">Go Shopping</Link>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-10">Shopping Cart</h1>
      <div className="space-y-4">
        {cart.map(item => (
          <div key={item.id} className="flex items-center gap-6 bg-white p-6 rounded-2xl border border-gray-100">
            <img src={item.image} className="w-24 h-24 object-cover rounded-xl" />
            <div className="flex-1">
              <h3 className="font-bold text-lg">{item.name}</h3>
              <p className="text-gray-500">${item.price}</p>
            </div>
            <div className="flex items-center gap-3 border rounded-lg p-1">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-gray-100 rounded"><Minus size={16}/></button>
              <span className="w-8 text-center font-medium">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-gray-100 rounded"><Plus size={16}/></button>
            </div>
            <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"><Trash2 size={20}/></button>
          </div>
        ))}
      </div>
      <div className="mt-10 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
        <div>
          <p className="text-gray-500">Total Amount</p>
          <p className="text-3xl font-bold">${total.toFixed(2)}</p>
        </div>
        <Link to="/checkout" className="bg-black text-white px-10 py-4 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-xl">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}