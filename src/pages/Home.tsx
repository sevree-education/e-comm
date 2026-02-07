import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h1 className="text-7xl font-black mb-6 tracking-tight">E-commerce <br/><span className="text-blue-600 underline">on a Spreadsheet.</span></h1>
      <p className="text-gray-500 text-xl max-w-lg mb-10">A fully functional store powered by Google Sheets. No backend, no costs, pure performance.</p>
      <Link to="/products" className="bg-black text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-600 transition-all shadow-xl">
        Browse Collection
      </Link>
    </div>
  );
}