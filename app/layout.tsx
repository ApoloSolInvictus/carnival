import type { Metadata, Viewport } from "next";
import { LocaleProvider } from "@/components/locale-provider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.carnivalamore.com"),
  title: "Carnival — Where Minds Meet",
  description:
    "Meet through ideas, values, and shared curiosity. Discover Venetian-inspired masks and reveal your face only when you choose.",
  applicationName: "Carnival",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Carnival",
    title: "Carnival — Where Minds Meet",
    description:
      "Meet through ideas, values, and shared curiosity. Discover Venetian-inspired masks and reveal your face only when you choose.",
    locale: "en_US",
    images: [
      {
        url: "/images/carnival-social-preview.png",
        width: 1200,
        height: 630,
        alt: "Carnival — Where Minds Meet, with Venetian masks and carnivalamore.com",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carnival — Where Minds Meet",
    description:
      "Meet through ideas, values, and shared curiosity. Discover Venetian-inspired masks and reveal your face only when you choose.",
    images: ["/images/carnival-social-preview.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f8f6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body><LocaleProvider>{children}</LocaleProvider></body>
    </html>
  );
}
