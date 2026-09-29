/**
 * Cloudflare Worker entry point for Lake Maps
 * Leverages Cloudflare Workers Static Assets with SPA routing
 */

interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Serve static assets directly from dist
    const response = await env.ASSETS.fetch(request);
    
    // If not found and not a static file request (no extension), serve index.html for SPA routing
    if (response.status === 404 && !url.pathname.includes('.')) {
      const spaUrl = new URL('/index.html', request.url);
      return env.ASSETS.fetch(new Request(spaUrl.toString(), request));
    }

    return response;
  }
};
