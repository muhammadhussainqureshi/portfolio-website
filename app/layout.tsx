import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://hussainqureshi.com'),
  title: 'Hussain Qureshi — AI/ML Engineer & Data Scientist',
  description:
    'Building intelligent systems at the intersection of machine learning, data engineering, and product.',
  openGraph: {
    title: 'Hussain Qureshi',
    description: 'AI/ML Engineer & Data Scientist',
    url: 'https://hussainqureshi.com',
    siteName: 'Hussain Qureshi',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@hussainqureshi',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
