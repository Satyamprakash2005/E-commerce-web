import { getProductBySlug } from '@/lib/products';

export const revalidate = 60; // ISR

export default async function ProductPage({ params }) {
  const product = await getProductBySlug(params.slug);
  if (!product) return <div className="p-8">Product not found</div>;
  return (
    <div className="p-8">
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>Price: ₹{product.price}</p>
      <p>Inventory: {product.inventory}</p>
    </div>
  );
}
