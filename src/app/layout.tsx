'use client';
import Script from 'next/script';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as SonnerToaster } from '@/components/ui/sonner';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID;
  const fbPixelId = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;
  const tiktokPixelIds = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_IDS || '';

  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} font-body antialiased`}>
      <head>
        {/* TikTok Pixel Code */}
        {tiktokPixelIds && (
          <Script id="tiktok-pixel" strategy="afterInteractive">
            {`
              !function (w, d, t) {
                w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e].TikTokAnalyticsObject=t;var o=d.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
              
                const pixelIds = ('${tiktokPixelIds}' || '').split(',').map(id => id.trim()).filter(Boolean);
                if (pixelIds.length > 0) {
                  pixelIds.forEach(id => ttq.load(id));
                  ttq.page();
                } else {
                  console.log('Nenhum ID de pixel do TikTok encontrado ou configurado nas variáveis de ambiente.');
                }
              }(window, document, 'ttq');
            `}
          </Script>
        )}
      </head>
      <body suppressHydrationWarning={true}>
        {/* Google Tag Manager */}
        {gtmId && gtmId !== 'GTM-XXXXXXX' && (
          <>
            <Script id="google-tag-manager" strategy="afterInteractive">
              {`
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${gtmId}');
              `}
            </Script>
            <noscript>
              <iframe src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
                      height="0" width="0" style={{display:'none', visibility:'hidden'}}></iframe>
            </noscript>
          </>
        )}
        
        {/* Meta Pixel Code (Facebook) */}
        {fbPixelId && fbPixelId !== 'YOUR_FACEBOOK_PIXEL_ID' && (
          <>
            <Script id="meta-pixel" strategy="afterInteractive">
              {`
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${fbPixelId}');
                fbq('track', 'PageView');
              `}
            </Script>
            <noscript>
              <img height="1" width="1" style={{display: 'none'}}
                  src={`https://www.facebook.com/tr?id=${fbPixelId}&ev=PageView&noscript=1`} />
            </noscript>
          </>
        )}

          <div className="flex min-h-screen flex-col">
            <main className="flex-grow">{children}</main>
          </div>
          <Toaster />
          <SonnerToaster />
        
      </body>
    </html>
  );
}
