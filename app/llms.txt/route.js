import { buildLlmsIndex } from '../../src/discovery.js';

export const dynamic = 'force-static';

export function GET() {
  return textResponse(buildLlmsIndex());
}

function textResponse(body) {
  return new Response(body, {
    headers: {
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, follow',
    },
  });
}
