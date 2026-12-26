import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PreferencesProvider } from "@/components/preferences";
import { ScrollToTop } from "@/components/scroll-to-top";
import { isIndexableDeployment, siteConfig } from "@/lib/seo";
import { type Language } from "@/lib/locale";
import "@/app/globals.css";

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.fullName,
  title: { template: `%s | ${siteConfig.name}`, default: siteConfig.fullName },
  authors: [{ name: siteConfig.fullName, url: siteConfig.url }],
  creator: siteConfig.fullName,
  publisher: siteConfig.fullName,
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
  robots: isIndexableDeployment
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : {
        index: false,
        follow: false,
      },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  category: "construction and engineering",
};

const preferenceScript = `(() => {
  try {
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('frey-theme');
    const theme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
    root.dataset.theme = theme;
  } catch (_) {}
})();`;

export function SiteLayout({
  children,
  language,
}: Readonly<{ children: React.ReactNode; language: Language }>) {
  return (
    <html
      lang={language}
      dir={language === "ar" ? "rtl" : "ltr"}
      data-theme="dark"
      data-lang={language}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- This is the App Router document head. */}
      <head>
        <link
          rel="preload"
          href={language === "ar" ? "/fonts/cairo-arabic.woff2" : "/fonts/inter-latin.woff2"}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
      </head>
      <body>
        <PreferencesProvider language={language}>
          <a className="skip-link" href="#main-content">
            {language === "ar" ? "تجاوز إلى المحتوى" : "Skip to content"}
          </a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <ScrollToTop />
        </PreferencesProvider>
      </body>
    </html>
  );
}
