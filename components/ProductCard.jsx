import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="border p-4 rounded">
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-sm">{product.category}</p>
      <p>₹{product.price}</p>
      <Link href={`/products/${product.slug}`}><a className="text-blue-600">View</a></Link>
    </div>
  );
}
