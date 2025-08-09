import './globals.css';

export const metadata = {
  title: 'テトリス',
  description: 'Next.jsとTypeScriptで作られたテトリスゲーム',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}