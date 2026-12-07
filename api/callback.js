// GET /api/callback  ->  GitHub sends the editor back here after sign-in.
// Swaps the one-time code for an access token and hands it to the CMS window.
// Needs GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET (set in Vercel → Settings → Environment Variables; see CMS.md).

const page = (status, payload, cookie) => {
  // Same handshake Decap CMS expects: tell the opener we're here, wait for it
  // to answer, then send the result back to that same origin only.
  const message = `authorization:github:${status}:${JSON.stringify(payload)}`;
  const body = `<!doctype html><meta charset="utf-8"><title>Signing in…</title>
<p>${status === 'success' ? 'Signed in. You can close this window.' : 'Sign-in failed. You can close this window.'}</p>
<script>
(function () {
  var message = ${JSON.stringify(message).replace(/</g, '\\u003c')};
  function receive(e) {
    if (e.origin !== window.location.origin) return;
    window.opener.postMessage(message, e.origin);
    window.removeEventListener('message', receive, false);
    window.close();
  }
  window.addEventListener('message', receive, false);
  window.opener.postMessage('authorizing:github', window.location.origin);
})();
</script>`;
  return new Response(body, {
    status: status === 'success' ? 200 : 400,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Set-Cookie': cookie,
    },
  });
};

const clearState = 'oauth_state=; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=0';

export async function GET(request) {
  const env = process.env;
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
    return page('error', { message: 'GitHub credentials are not configured.' }, clearState);
  }

  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const saved = (request.headers.get('Cookie') || '').match(/(?:^|;\s*)oauth_state=([^;]+)/)?.[1];

  if (url.searchParams.get('error')) return page('error', { message: url.searchParams.get('error_description') || 'Access was denied.' }, clearState);
  if (!code || !state || !saved || state !== saved) return page('error', { message: 'Sign-in could not be verified. Please try again.' }, clearState);

  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'User-Agent': 'tdw-cms-auth' },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code }),
  });
  const data = await res.json().catch(() => ({}));

  if (!data.access_token) return page('error', { message: data.error_description || 'GitHub did not return a token.' }, clearState);
  return page('success', { token: data.access_token, provider: 'github' }, clearState);
}
