export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/review' || url.pathname.startsWith('/review/') || /^\/90-north-logo-directions(?:\/|$)/.test(url.pathname)) {
      if (/^\/review\/[a-f0-9]{32}$/.test(url.pathname) || url.pathname === '/90-north-logo-directions') {
        return new Response(null, {status: 308, headers: {
          Location: url.pathname + '/' + url.search,
          'X-Robots-Tag': 'noindex, nofollow, noarchive',
          'Cache-Control': 'private, no-store',
          'Referrer-Policy': 'no-referrer'
        }});
      }
      const assetUrl = new URL(request.url);
      if (/^\/review\/[a-f0-9]{32}\/?$/.test(assetUrl.pathname) || assetUrl.pathname === '/90-north-logo-directions/') {
        assetUrl.pathname = assetUrl.pathname.replace(/\/$/, '') + '/index.html';
      }
      let response = await env.ASSETS.fetch(new Request(assetUrl, request));
      const missing = response.status === 404;
      if (missing) response = await env.ASSETS.fetch(new Request(new URL('/review-unavailable.html', request.url), request));
      const headers = new Headers(response.headers);
      headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
      headers.set('Referrer-Policy', 'no-referrer');
      headers.set('Cache-Control', 'private, no-store');
      return new Response(response.body, {status: missing ? 404 : response.status, headers});
    }
    const response = await env.ASSETS.fetch(request);
    const acceptsHtml = request.headers.get('accept')?.includes('text/html');

    if (response.status === 404 && request.method === 'GET' && acceptsHtml) {
      const indexUrl = new URL('/index.html', request.url);
      return env.ASSETS.fetch(new Request(indexUrl, request));
    }

    return response;
  }
};
