import '../globals.css';
import { buildBaseMetadata } from '../../src/site.js';

export const metadata = buildBaseMetadata();

export default function RedirectLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
