import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
  const body = [
    '# allow crawling everything by default',
    'User-agent: *',
    'Disallow:',
    '',
    `Sitemap: ${new URL('/sitemap.xml', url.origin).toString()}`,
  ].join('\n');

  return new Response(body, {
    headers: {
      'Cache-Control': 'max-age=0, s-maxage=3600',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
