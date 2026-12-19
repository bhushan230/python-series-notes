// Vercel Edge Middleware — password protection for the whole site.
// Runs on Vercel only (ignored by local `vite dev`/`preview`, where the
// in-app password gate acts as the demo lock).
//
// Required Vercel environment variables (Settings → Environment Variables):
//   ADMIN_PASSWORD = the teacher password (server-side only, never in code)
//   AUTH_SECRET    = a long random secret used to sign the login cookie
// If either is missing, the middleware passes through (so a first deploy
// without env vars still loads and shows the in-app gate).

export const config = { matcher: '/((?!api/login|login\\.html|favicon\\.svg).*)' };

async function hmacHex(secret, msg) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export default async function middleware(req) {
  const secret = process.env.AUTH_SECRET;
  const password = process.env.ADMIN_PASSWORD;
  if (!secret || !password) return; // not configured yet — pass through

  const cookie = req.headers.get('cookie') || '';
  const m = cookie.match(/(?:^|;\s*)psn_auth=([^;]+)/);
  const token = m ? decodeURIComponent(m[1]) : '';
  if (token.startsWith('v1.')) {
    const expected = await hmacHex(secret, 'teacher');
    if (timingSafeEqual(token.slice(3), expected)) return;
  }

  const url = new URL(req.url);
  if (url.pathname.startsWith('/api/')) {
    return new Response('Unauthorized', { status: 401 });
  }
  return Response.redirect(new URL('/login.html', req.url), 302);
}
