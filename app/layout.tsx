import type { Metadata, Viewport } from "next";
import { LocaleProvider } from "@/components/locale-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carnival — Where Minds Meet",
  description:
    "Conexiones que comienzan por lo que pensamos, sentimos y valoramos.",
  applicationName: "Carnival",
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
