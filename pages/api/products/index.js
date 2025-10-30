import { getAllProducts, addProduct } from '../../../lib/products';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const products = await getAllProducts();
    return res.status(200).json(products);
  } else if (req.method === 'POST') {
    // simple key-based admin protection
    const key = req.headers['x-admin-key'] || req.body.adminKey || '';
    if (key !== process.env.ADMIN_KEY) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const newProd = req.body;
    const created = await addProduct(newProd);
    return res.status(201).json(created);
  } else {
    res.setHeader('Allow', ['GET','POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
