import '../globals.css';
import {
  buildSiteVerificationMetadata,
  SITE_NAME,
  SITE_ORIGIN,
  SOCIAL_IMAGE,
  SOCIAL_IMAGE_URL,
} from '../../src/site.js';

export const metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: `${SITE_NAME} Dev Journal`,
  description: 'A multilingual development journal generated from README and docs.',
  openGraph: {
    images: [SOCIAL_IMAGE],
    siteName: SITE_NAME,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE_URL],
  },
  verification: buildSiteVerificationMetadata(),
};

export default function RedirectLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
