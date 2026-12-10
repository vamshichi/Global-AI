
import type { Metadata } from "next";
import Script from "next/script";

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

import "@fontsource/newsreader/400.css";
import "@fontsource/newsreader/400-italic.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/newsreader/600-italic.css";

import "./globals.css";

import WhatsAppButton from "@/components/WhatsAppButton";

const siteUrl = "https://www.aigrcssummit.in";
const GTM_ID = "GTM-KDC9BR3V";
const CLARITY_ID = "zqufkinudm";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: "Global AI GRCS Summit India 2027 | AI Governance, Risk & Compliance",

  description:
    "Global AI GRCS Summit India 2027 brings together senior leaders, regulators, risk officers, CISOs, CIOs and boards shaping trusted AI governance in India.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Global AI GRCS Summit India 2027",
    description:
      "From AI Adoption to AI Accountability. One day, one room, every regulator, risk officer and board that matters. 26 November 2027, Mumbai.",
    url: siteUrl,
    siteName: "Global AI GRCS Summit India 2027",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Global AI GRCS Summit India 2027",
    description:
      "From AI Adoption to AI Accountability. 26 November 2027, Mumbai.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />

        {/* Google Analytics / gtag initialization */}
        <Script
          id="google-gtag-init"
          strategy="afterInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${CLARITY_ID}");
            `,
          }}
        />
      </head>

      <body className="bg-void font-sans text-ink antialiased selection:bg-signal selection:text-void">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{
              display: "none",
              visibility: "hidden",
            }}
          />
        </noscript>

        {children}

        <WhatsAppButton />
      </body>
    </html>
  );
}
