import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Elusive Brown Water',
  description: 'An old-west wanted board for sought-after whiskey bottles.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
