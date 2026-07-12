import '../../globals.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';

export const metadata = {
  metadataBase: new URL('https://ideaworldlab.vercel.app'),
  title: 'idea_world_lab Dev Journal',
  description: 'A multilingual development journal generated from README and docs.',
};

export default async function LangLayout({ children, params }) {
  const { lang } = await params;

  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
