import { getAllProducts } from '@/lib/products';

export const dynamic = 'force-dynamic'; // SSR

export default async function Dashboard() {
  const products = await getAllProducts();
  const total = products.length;
  const lowStock = products.filter(p => p.inventory < 5).length;
  return (
    <div className="p-8">
      <h1>Inventory Dashboard</h1>
      <p>Total products: {total}</p>
      <p>Low stock count: {lowStock}</p>
    </div>
  );
}
