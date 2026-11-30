import { isAdmin } from './_db.js';

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!isAdmin(req)) return res.status(401).json({ ok: false });
  return res.status(200).json({ ok: true });
}
