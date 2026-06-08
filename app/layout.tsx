import type { Metadata } from 'next';
import { Anton, Roboto_Flex } from 'next/font/google';
import Script from 'next/script';
import { GoogleAnalytics } from '@next/third-parties/google';

import './globals.css';
import 'lenis/dist/lenis.css';

import ClientLayout from '@/components/ClientLayout';

const antonFont = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
});

const robotoFlex = Roboto_Flex({
  weight: ['100', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-roboto-flex',
});

export const metadata: Metadata = {
  title: 'Portfolio - Fernando Interiano',
  description: 'Personal portfolio of Fernando Interiano',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${antonFont.variable} ${robotoFlex.variable} antialiased bg-body bg-blur-text`}
      >
        <GoogleAnalytics gaId="G-MHLY1LNGY5" />

        <Script id="hotjar" strategy="afterInteractive">
          {`(function(h,o,t,j,a,r){
            h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
            h._hjSettings={hjid:6380611,hjsv:6};
            a=o.getElementsByTagName('head')[0];
            r=o.createElement('script');r.async=1;
            r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
            a.appendChild(r);
          })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');`}
        </Script>

        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
