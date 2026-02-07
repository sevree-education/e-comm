import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { submitOrder } from '../services/googleSheet';

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handlePay = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const formData = new FormData(e.currentTarget);
    const order = {
      name: formData.get('name') as string,
      surname: formData.get('surname') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      items: JSON.stringify(cart),
      total,
      date: new Date().toLocaleString()
    };

    await submitOrder(order as any);
    setStatus('success');
    clearCart();
  };

  if (status === 'success') return (
    <div className="text-center py-20 bg-white rounded-3xl shadow-sm border p-10">
      <h2 className="text-4xl font-bold mb-4">Order Confirmed! 🎉</h2>
      <p className="text-gray-600 mb-8">We received your order and are processing it in the spreadsheet.</p>
      <a href="/" className="bg-black text-white px-8 py-3 rounded-full font-bold">Return Home</a>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">Finalize Order</h2>
      <form onSubmit={handlePay} className="grid grid-cols-2 gap-4 bg-white p-8 rounded-3xl border shadow-sm">
        <input name="name" placeholder="First Name" required className="border p-4 rounded-xl focus:ring-2 ring-blue-500 outline-none" />
        <input name="surname" placeholder="Last Name" required className="border p-4 rounded-xl focus:ring-2 ring-blue-500 outline-none" />
        <input name="email" type="email" placeholder="Email Address" required className="col-span-2 border p-4 rounded-xl focus:ring-2 ring-blue-500 outline-none" />
        <textarea name="address" placeholder="Shipping Address" required className="col-span-2 border p-4 rounded-xl h-32 focus:ring-2 ring-blue-500 outline-none" />
        <button disabled={status === 'loading'} className="col-span-2 bg-blue-600 text-white p-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition">
          {status === 'loading' ? 'Processing...' : `Pay $${total.toFixed(2)}`}
        </button>
      </form>
    </div>
  );
}