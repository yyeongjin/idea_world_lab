import '../../globals.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import {
  buildSiteVerificationMetadata,
  SITE_NAME,
  SITE_ORIGIN,
} from '../../../src/site.js';

export const metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: `${SITE_NAME} Dev Journal`,
  description: 'A multilingual development journal generated from README and docs.',
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
  },
  verification: buildSiteVerificationMetadata(),
};

export default async function LangLayout({ children, params }) {
  const { lang } = await params;

  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
