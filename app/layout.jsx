import './globals.css';

export const metadata = {
  title: 'idea_world_lab Dev Journal',
  description: 'A multilingual development journal generated from README and docs.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
