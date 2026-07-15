import '../../globals.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import {
  buildSiteVerificationMetadata,
  buildWebsiteStructuredData,
  absoluteUrl,
  SITE_NAME,
  SITE_ORIGIN,
  SOCIAL_IMAGE,
  SOCIAL_IMAGE_URL,
} from '../../../src/site.js';
import { LANGUAGES } from '../../../src/journal.js';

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

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  const structuredData = buildWebsiteStructuredData(lang, LANGUAGES);

  return (
    <html lang={lang}>
      <head>
        <link
          href={absoluteUrl(`/${lang}/feed.xml`)}
          rel="alternate"
          title={`${SITE_NAME} ${lang.toUpperCase()} RSS`}
          type="application/rss+xml"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}

function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
