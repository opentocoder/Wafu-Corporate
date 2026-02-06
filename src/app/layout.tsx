import type { Metadata } from "next";
import { notoSerifJP, shipporiMincho } from "./fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "株式会社サンプル | 日本の伝統を未来へ",
    template: "%s | 株式会社サンプル",
  },
  description: "株式会社サンプルは、日本の伝統文化を現代に伝える企業です。伝統と革新の調和を大切にしています。",
  metadataBase: new URL("https://www.example.co.jp"),
  openGraph: {
    title: "株式会社サンプル",
    description: "日本の伝統を未来へつなぐ",
    url: "https://www.example.co.jp",
    siteName: "株式会社サンプル",
    locale: "ja_JP",
    type: "website",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Corporation",
    name: "株式会社サンプル",
    url: "https://www.example.co.jp",
    address: {
      "@type": "PostalAddress",
      addressLocality: "東京都千代田区",
      postalCode: "100-0001",
      addressCountry: "JP",
    },
    telephone: "03-1234-5678",
  };

  return (
    <html lang="ja" className={`${notoSerifJP.variable} ${shipporiMincho.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
