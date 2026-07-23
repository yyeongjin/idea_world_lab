import { SITE_NAME } from '../src/site.js';

export default function manifest() {
  return {
    background_color: '#f0eee9',
    description:
      'A multilingual engineering journal about Godot documentation, data collection, retrieval, validation, and debugging.',
    display: 'standalone',
    icons: [
      {
        sizes: 'any',
        src: '/icon.svg',
        type: 'image/svg+xml',
      },
      {
        sizes: '192x192',
        src: '/icon-192.png',
        type: 'image/png',
      },
      {
        sizes: '512x512',
        src: '/icon-512.png',
        type: 'image/png',
      },
    ],
    lang: 'ko',
    name: `${SITE_NAME} Dev Journal`,
    scope: '/',
    short_name: SITE_NAME,
    start_url: '/',
    theme_color: '#2f6364',
  };
}
