import type { Metadata } from "next";
import { notoSerifJP, shipporiMincho } from "./fonts";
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
  return (
    <html lang="ja" className={`${notoSerifJP.variable} ${shipporiMincho.variable}`}>
      <body>{children}</body>
    </html>
  );
}
