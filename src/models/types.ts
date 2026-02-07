export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id?: string;
  name: string;
  surname: string;
  email: string;
  phone: string;
  address: string;
  items: string; 
  total: number;
  date: string;
}