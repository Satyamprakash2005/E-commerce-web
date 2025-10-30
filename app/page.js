import ProductCard from '@/components/ProductCard';
import { getAllProducts } from '@/lib/products';

export const revalidate = false; 

export default async function Home() {
  const products = await getAllProducts();
  return (
    <main className="p-8">
      <h1>Product Catalog</h1>
      <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12}}>
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </main>
  );
}
