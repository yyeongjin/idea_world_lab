import '../globals.css';
import {
  buildSiteVerificationMetadata,
  SITE_NAME,
  SITE_ORIGIN,
} from '../../src/site.js';

export const metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: `${SITE_NAME} Dev Journal`,
  description: 'A multilingual development journal generated from README and docs.',
  verification: buildSiteVerificationMetadata(),
};

export default function RedirectLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
