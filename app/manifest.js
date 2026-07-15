import { SITE_NAME } from '../src/site.js';

export default function manifest() {
  return {
    background_color: '#f0eee9',
    description: 'A multilingual development journal generated from README and docs.',
    display: 'standalone',
    icons: [
      {
        sizes: '64x64',
        src: '/icon',
        type: 'image/png',
      },
    ],
    lang: 'ko',
    name: `${SITE_NAME} Dev Journal`,
    scope: '/',
    short_name: SITE_NAME,
    start_url: '/ko/about',
    theme_color: '#2f6364',
  };
}
