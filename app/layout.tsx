import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";
const inter = Inter({ subsets: ["latin"] });

const description =
  "Escanea un QR con la cámara o una imagen y comprueba en VirusTotal si su enlace es phishing o malware. Gratis, sin registro y con las imágenes en tu navegador.";

export const metadata: Metadata = {
  metadataBase: new URL("https://secure-qr-scanner.vercel.app"),
  title: {
    default: "Safe QR Scanner: escáner de códigos QR contra phishing",
    template: "%s | Safe QR Scanner",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Safe QR Scanner: escáner de códigos QR contra phishing",
    description,
    url: "/",
    siteName: "Safe QR Scanner",
    type: "website",
    locale: "es_ES",
  },
  twitter: { card: "summary_large_image" },
  authors: [{ name: "Marabunta Labs", url: "https://marabunta-labs.vercel.app" }],
  verification: { google: "9E9qC957fjoZRJkZ-oF2MVGW07hf21zbklJXKRMtToY" },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {children}
        <CookieConsent privacyHref="/privacidad" lang="es" />
        <Analytics />
      </body>
    </html>
  );
}
