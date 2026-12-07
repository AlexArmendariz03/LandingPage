import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/app/components/navBar";
import WhatsAppFab from "@/app/components/whatsAppFab";
import Script from "next/script";
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL("https://hernandezimper.com"),
  title: "Hernández Impermeabilizaciones y Poliuretano",
  description:
    "Servicio especializado en impermeabilización y aislamiento con espuma de poliuretano para techos, naves y cámaras frías.",
  keywords: [
    "impermeabilización",
    "poliuretano",
    "aislamiento térmico",
    "impermeabilización de techos",
    "impermeabilización en Chihuahua",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/brand/techoBlanco.png",
  },
  openGraph: {
    title: "Hernández Impermeabilizaciones y Poliuretano",
    description:
      "Impermeabilización, sellado y aislamiento térmico profesional para hogares, comercios y naves industriales.",
    url: "https://hernandezimper.com",
    siteName: "Hernández Impermeabilizaciones y Poliuretano",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/brand/Hernandez.png",
        width: 1200,
        height: 630,
        alt: "Hernández Impermeabilizaciones y Poliuretano",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hernández Impermeabilizaciones y Poliuretano",
    description:
      "Soluciones de impermeabilización y poliuretano para techos, bodegas y superficies industriales.",
    images: ["/brand/Hernandez.png"],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Hernández Impermeabilizaciones y Poliuretano",
  url: "https://hernandezimper.com",
  telephone: "+52 614 131 4603",
  areaServed: "Chihuahua, México",
  openingHours: "Mo-Sa 08:00-18:00",
  image: "https://hernandezimper.com/brand/Hernandez.png",
  description:
    "Empresa especializada en impermeabilización, recubrimientos y aislamiento térmico con poliuretano para techos y bodegas.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans text-white antialiased selection:bg-brand-blue/30">
        <Script
          id="local-business-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Navbar />
        {children}
        <WhatsAppFab />
      </body>
    </html>
  );
}
