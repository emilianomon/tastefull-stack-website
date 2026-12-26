import type { Reroute } from '@sveltejs/kit/hooks';

export const reroute: Reroute = ({ url }) => {
  try {
    const pathname = decodeURI(url.pathname);

    if(pathname.startsWith('/_app') && pathname !== '/_app/env.js') {
      return '/missing-asset';
    }
  } catch {
    return undefined;
  }
};
