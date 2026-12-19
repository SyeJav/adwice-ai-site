import type { Metadata } from "next";
import Script from "next/script";
import { ConsentBanner } from "./components/consent-banner";
import { LeadProofScripts } from "./components/leadproof-scripts";
import "./globals.css";
import { jsonLd, origin, siteSchema } from "./seo";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteSchema) }} />
        <LeadProofScripts
          siteKey={process.env.NEXT_PUBLIC_LEADPROOF_SITE_KEY}
          scriptUrl={process.env.NEXT_PUBLIC_LEADPROOF_SCRIPT_URL}
        />
        <Script id="meta-pixel" strategy="beforeInteractive">
          {`
            window.loadAdwiceMetaPixel = function () {
              if (window.fbq) return;
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '2015224922626516');
              fbq('track', 'PageView');
            };
            window.addEventListener('adwice:consent', function (event) {
              if (event.detail && event.detail.advertising_storage) {
                window.loadAdwiceMetaPixel();
              }
            });
          `}
        </Script>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18454790985"
          strategy="beforeInteractive"
        />
        <Script id="google-ads-tag" strategy="beforeInteractive">
          {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied',
                'ad_user_data': 'denied',
                'ad_personalization': 'denied'
              });
              gtag('js', new Date());
              gtag('config', 'AW-18454790985');
              gtag('config', 'AW-18454790985/FTeFCO_n1_kcEMmG999E', {
                'phone_conversion_number': '07011410689'
              });
            `}
        </Script>
      </head>
      <body>
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
