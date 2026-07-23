import '../globals.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import { headers } from 'next/headers';
import { LANGUAGES } from '../../src/journal.js';
import { selectPreferredLanguage } from '../../src/locale.js';
import { buildBaseMetadata } from '../../src/site.js';

export const metadata = buildBaseMetadata();

export default async function HomeLayout({ children }) {
  const acceptLanguage = (await headers()).get('accept-language');
  const language = selectPreferredLanguage(acceptLanguage, LANGUAGES);

  return (
    <html lang={language}>
      <body>{children}</body>
    </html>
  );
}
