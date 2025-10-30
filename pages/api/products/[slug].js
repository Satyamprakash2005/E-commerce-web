import { getProductBySlug } from '../../../../lib/products';

export default async function handler(req, res) {
  const { slug } = req.query;
  if (req.method === 'GET') {
    const product = await getProductBySlug(slug);
    if (!product) return res.status(404).json({ error: 'Not found' });
    return res.status(200).json(product);
  }
  res.setHeader('Allow', ['GET']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
