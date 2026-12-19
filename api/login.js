// Vercel Serverless Function — POST /api/login { password }
// Password is checked SERVER-SIDE against the ADMIN_PASSWORD env var
// (never shipped to the browser). On success, sets an HttpOnly signed
// cookie that middleware.js verifies on every request.

import crypto from 'node:crypto';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  let password = '';
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    password = body.password || '';
  } catch {
    password = '';
  }

  const expected = process.env.ADMIN_PASSWORD;
  const secret = process.env.AUTH_SECRET;
  if (!expected || !secret) {
    res.status(500).json({ error: 'Server password is not configured. Set ADMIN_PASSWORD and AUTH_SECRET in Vercel → Settings → Environment Variables.' });
    return;
  }
  if (password !== expected) {
    res.status(401).json({ error: 'Wrong password' });
    return;
  }

  const sig = crypto.createHmac('sha256', secret).update('teacher').digest('hex');
  res.setHeader(
    'Set-Cookie',
    `psn_auth=v1.${sig}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${60 * 60 * 24 * 30}`
  );
  res.status(200).json({ ok: true });
}
