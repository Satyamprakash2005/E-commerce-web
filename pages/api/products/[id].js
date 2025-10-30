import { updateProductById } from '../../../../lib/products';

export default async function handler(req, res) {
  const { id } = req.query;
  if (req.method === 'PUT') {
    const key = req.headers['x-admin-key'] || '';
    if (key !== process.env.ADMIN_KEY) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const updated = await updateProductById(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Not found' });
    return res.status(200).json(updated);
  }
  res.setHeader('Allow', ['PUT']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
