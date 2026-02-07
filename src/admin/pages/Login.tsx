import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  // Simple hardcoded password for now
  // In production, you'd use: import.meta.env.VITE_ADMIN_PASS
  const ADMIN_PASSWORD = 'admin123'; 

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('isAdmin', 'true');
      setError(false);
      navigate('/admin/dashboard');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-200/50">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
            <Lock size={32} />
          </div>
          <h2 className="text-3xl font-black text-gray-900 italic">ADMIN<span className="text-blue-600 not-italic">.</span></h2>
          <p className="text-gray-500 mt-2">Enter the master password to manage your store.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password" 
              className={`w-full p-4 bg-gray-50 border ${error ? 'border-red-500' : 'border-transparent'} rounded-2xl focus:bg-white focus:ring-2 ring-blue-500 outline-none transition-all text-center text-lg`}
              required
            />
            {error && <p className="text-red-500 text-xs mt-2 text-center font-bold uppercase tracking-widest">Access Denied</p>}
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-black text-white p-4 rounded-2xl font-bold text-lg hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95"
          >
            Authenticate
          </button>
        </form>
        
        <p className="text-center mt-8 text-xs text-gray-400 font-medium">
          Secure Spreadsheet-Database Bridge v1.0
        </p>
      </div>
    </div>
  );
}