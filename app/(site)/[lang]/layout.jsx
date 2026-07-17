import '../../globals.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import {
  buildBaseMetadata,
  buildWebsiteStructuredData,
  absoluteUrl,
  SITE_NAME,
} from '../../../src/site.js';
import { LANGUAGES } from '../../../src/journal.js';

export const metadata = buildBaseMetadata();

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
