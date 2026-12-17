import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Diphylleia } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header/Header';
import GoToTop from '@/components/GoToTop';
import RecoilProvider from './recoilProvider';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

const diphylleia = Diphylleia({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-diphylleia',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Ryan Mall',
    default: 'Home | Ryan Mall',
  },
  description: 'EC Site made by Ryan',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`relative ${geistSans.variable} ${geistMono.variable} ${diphylleia.variable} font-sans antialiased`}
      >
        <RecoilProvider>
          <Header />
          {children}
          <GoToTop />
        </RecoilProvider>
      </body>
    </html>
  );
}
