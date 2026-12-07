// GET /api/auth  ->  sends the editor to GitHub to sign in.
// Used by the content manager at /admin. Needs GITHUB_CLIENT_ID (set in Vercel → Settings → Environment Variables; see CMS.md).

export async function GET(request) {
  const env = process.env;
  if (!env.GITHUB_CLIENT_ID) return new Response('GITHUB_CLIENT_ID is not set.', { status: 500 });

  const url = new URL(request.url);
  // Random value that must come back unchanged, so a login can't be forged.
  const state = crypto.randomUUID();

  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
  authorize.searchParams.set('redirect_uri', `${url.origin}/api/callback`);
  // "repo" is needed for a private repository; set GITHUB_SCOPE=public_repo for a public one.
  authorize.searchParams.set('scope', env.GITHUB_SCOPE || 'repo');
  authorize.searchParams.set('state', state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: authorize.toString(),
      'Set-Cookie': `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=600`,
      'Cache-Control': 'no-store',
    },
  });
}
