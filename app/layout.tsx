import type { Metadata } from 'next';
import './globals.css';
import Providers from './providers';

export const metadata: Metadata = {
  title: 'IndiumTech - Engineering Excellence',
  description: 'Leading technology services company specializing in AI, cloud, data engineering, and digital transformation.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-gray-950 antialiased font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
