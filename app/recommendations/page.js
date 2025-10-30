import { getAllProducts } from '@/lib/products';

export default async function Recommendations() {
  const products = await getAllProducts();
  const recs = products.slice(0,3);
  return (
    <div className="p-8">
      <h1>Recommended</h1>
      {recs.map(r => (
        <div key={r.id} style={{border:'1px solid #ddd', padding:8, marginBottom:8}}>
          <p>{r.name}</p>
          <button>Add to wishlist</button>
        </div>
      ))}
    </div>
  );
}
