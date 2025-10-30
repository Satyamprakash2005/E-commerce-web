'use client';
import { useState } from 'react';

export default function ProductForm({ onSaved }) {
  const [form, setForm] = useState({
    name: '', slug:'', description:'', price:0, category:'', inventory:0
  });
  const handle = (e) => setForm({...form, [e.target.name]: e.target.value});
  async function submit(e){
    e.preventDefault();
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: {'Content-Type':'application/json', 'x-admin-key': process.env.NEXT_PUBLIC_ADMIN_KEY || ''},
      body: JSON.stringify(form)
    });
    const data = await res.json();
    setForm({name:'',slug:'',description:'',price:0,category:'',inventory:0});
    if(onSaved) onSaved(data);
  }
  return (
    <form onSubmit={submit} className="space-y-2">
      <input name="name" value={form.name} onChange={handle} placeholder="Name" />
      <input name="slug" value={form.slug} onChange={handle} placeholder="slug" />
      <input name="description" value={form.description} onChange={handle} placeholder="description" />
      <input name="price" type="number" value={form.price} onChange={handle} placeholder="price" />
      <input name="category" value={form.category} onChange={handle} placeholder="category" />
      <input name="inventory" type="number" value={form.inventory} onChange={handle} placeholder="inventory" />
      <button type="submit">Add Product</button>
    </form>
  );
}
