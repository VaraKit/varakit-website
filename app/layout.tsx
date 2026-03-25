import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { Toaster } from "react-hot-toast";
import { CookieConsent } from "@/components/common/cookie-consent";
import { Header } from "@/components/common/header-component";
import { Footer } from "@/components/common/footer-component";

const GA_MEASUREMENT_ID = "G-YZ3FRKJQBV";
const CLARITY_PROJECT_ID = "v0004rhmwh";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "VaraKit | AI-Powered Marketing Platform",
    template: "%s | VaraKit",
  },
  description: "VaraKit is an all-in-one AI marketing platform to build websites fast and grow with SEO, social media, CRM, ads, and reputation tools—all in one place.",
  keywords: ["AI website builder", "marketing platform", "SEO automation", "social media management", "CRM", "brand management"],
  authors: [{ name: "VaraKit LLC" }],
  creator: "VaraKit LLC",
  icons: {
    icon: "/images/varakit-favicon.png",
    shortcut: "/images/varakit-favicon.png",
    apple: "/images/varakit-favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "VaraKit",
    images: [
      {
        url: "/images/OpenGraph-VaraKit-2026.jpg",
        width: 1200,
        height: 630,
        alt: "VaraKit - AI-Powered Marketing Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/OpenGraph-VaraKit-2026.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>

      {/* Microsoft Clarity */}
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
        `}
      </Script>
      <body className="min-h-screen bg-linear-to-br from-slate-950 via-purple-950 to-slate-950">
        <Header />
        <Toaster position="top-right" />
        {children}
        <CookieConsent />
        <Footer />
      </body>
    </html>
  );
}
