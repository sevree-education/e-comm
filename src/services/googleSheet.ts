import type { Product, Order } from '../models/types';

const SHEET_ID = '1KYOPFQtfi-DGBPRin_KjsMB8WG-rZdYwXxIbptZFpzg'; 
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxIdD93B6GYpm07GwrskwdKl0IkbO2k2JvmgPU5mfWmbWujdvd3-FjLGw9bI5i0rAWSbQ/exec';

export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const response = await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Products`);
    const text = await response.text();
    const rows = text.split('\n').slice(1);
    
    return rows.map(row => {
      const cols = row.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
      const clean = (s: string) => s?.replace(/^"|"$/g, '').trim() || '';
      return {
        id: clean(cols[0]),
        name: clean(cols[1]),
        price: parseFloat(clean(cols[2])) || 0,
        description: clean(cols[3]),
        image: clean(cols[4]) || 'https://via.placeholder.com/400',
        category: clean(cols[5])
      };
    });
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const submitOrder = async (order: Order) => {
  return fetch(SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    body: JSON.stringify(order)
  });
};
export const fetchOrders = async (): Promise<Order[]> => {
  try {
    const response = await fetch(
      `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Orders`
    );
    const text = await response.text();
    const rows = text.split('\n').slice(1);
    
    return rows.map(row => {
      const cols = row.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
      const clean = (s: string) => s?.replace(/^"|"$/g, '').trim() || '';
      return {
        id: clean(cols[0]),
        name: clean(cols[1]),
        surname: clean(cols[2]),
        email: clean(cols[3]),
        phone: clean(cols[4]),
        address: clean(cols[5]),
        items: clean(cols[6]),
        total: parseFloat(clean(cols[7])) || 0,
        date: clean(cols[8])
      };
    });
  } catch (e) {
    console.error("Failed to fetch orders:", e);
    return [];
  }
};