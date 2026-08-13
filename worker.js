export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/contribution-finder/api/gh/')) {
      const ghPath = url.pathname.replace('/contribution-finder/api/gh', '');
      const ghUrl = `https://api.github.com${ghPath}${url.search}`;
      const res = await fetch(ghUrl, {
        headers: {
          Authorization: `token ${env.GITHUB_TOKEN}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'contribution-finder',
        },
      });
      return new Response(res.body, {
        status: res.status,
        headers: { 'content-type': res.headers.get('content-type') || 'application/json' },
      });
    }

    const assetPath = url.pathname.replace(/^\/contribution-finder\/?/, '/');
    const assetUrl = new URL(assetPath + url.search, url.origin);
    return env.ASSETS.fetch(new Request(assetUrl, request));
  },
};
