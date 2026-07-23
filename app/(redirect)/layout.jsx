import '../globals.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import { getRequestLanguage } from '../../src/request-language.js';
import { buildBaseMetadata } from '../../src/site.js';

export const metadata = buildBaseMetadata();

export default async function HomeLayout({ children }) {
  const language = await getRequestLanguage();

  return (
    <html lang={language}>
      <body>{children}</body>
    </html>
  );
}
