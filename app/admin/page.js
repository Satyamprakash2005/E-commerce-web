'use client';
import { useState, useEffect } from 'react';
import ProductForm from '@/components/ProductForm';

export default function Admin() {
  const [products, setProducts] = useState([]);
  async function fetchProducts(){
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  }
  useEffect(()=>{ fetchProducts() }, []);
  return (
    <div className="p-8">
      <h1>Admin Panel</h1>
      <ProductForm onSaved={fetchProducts} />
      <ul>
        {products.map(p => <li key={p.id}>{p.name} - {p.inventory}</li>)}
      </ul>
    </div>
  );
}
