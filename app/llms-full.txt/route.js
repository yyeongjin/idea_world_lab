import { buildLlmsFullIndex } from '../../src/discovery.js';

export const dynamic = 'force-static';

export function GET() {
  return new Response(buildLlmsFullIndex(), {
    headers: {
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, follow',
    },
  });
}
