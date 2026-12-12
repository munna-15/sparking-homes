import type { Metadata, Viewport } from "next";
import "@fontsource-variable/nunito";
import "./globals.css";
import { site } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.seo.title}`, template: `%s | ${site.shortName}` },
  description: site.seo.description,
  openGraph: { type: "website", siteName: site.name, title: `${site.name} | ${site.seo.title}`, description: site.seo.description, url: "/" },
  twitter: { card: "summary_large_image", title: site.name, description: site.seo.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0b7f8b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <noscript>
          <style>{`.wash,.wipe{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
