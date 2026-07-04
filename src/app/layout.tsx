import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";
import { CartProvider } from "@/context/CartContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.advaithakitchen.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Joshi's Advaitha Kitchen | Pure Vegetarian Family Restaurant | NH-65 Ranjole",
  description:
    "Experience authentic pure vegetarian dining with traditional elegance at Joshi's Advaitha Kitchen. Premium family stop on NH-65, Ranjole, Telangana. Fresh ingredients, quick traveler service, secure parking, and clean washroom facilities.",
  keywords:
    "best veg restaurant near NH65, pure veg restaurant in Telangana, family restaurant near Sangareddy, vegetarian restaurant near highway, tiffins and meals near NH65, premium veg restaurant Ranjole, Joshi's Advaitha Kitchen",
  authors: [{ name: "Sairam", url: "mailto:chsairam1409@gmail.com" }], // Future portfolio URL can replace email: https://sairam.dev
  creator: "Sairam",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: "Joshi's Advaitha Kitchen | Pure Vegetarian Family Restaurant | NH-65 Ranjole",
    description:
      "Experience traditional vegetarian luxury dining on the Hyderabad-Mumbai route. Safe family stop with premium amenities.",
    type: "website",
    locale: "en_IN",
    siteName: "Joshi's Advaitha Kitchen",
    url: siteUrl,
    images: [
      {
        url: "/assets/Interior1.jpg",
        width: 1200,
        height: 630,
        alt: "Joshi's Advaitha Kitchen - Traditional Luxury Dining Room View on NH-65",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Joshi's Advaitha Kitchen | Pure Vegetarian Family Restaurant",
    description:
      "Traditional vegetarian luxury dining on the Hyderabad-Mumbai route (NH-65, Ranjole). Safe family stop.",
    images: ["/assets/Interior1.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${poppins.variable}`}>
      <head>
        <meta name="theme-color" content="#6B0F1A" />
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "Joshi's Advaitha Kitchen",
              "image": `${siteUrl}/assets/LOGO1.png`,
              "@id": `${siteUrl}/#restaurant`,
              "url": siteUrl,
              "telephone": "+917893952920",
              "priceRange": "$$",
              "menu": `${siteUrl}/menu`,
              "servesCuisine": "South Indian, North Indian, Biryani, Chaat, Desserts",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Survey No. 313, @Kotha's NH 65, Bypass, Ranjole, Zaheerabad",
                "addressLocality": "Sangareddy",
                "addressRegion": "Telangana",
                "postalCode": "502267",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 17.6866126,
                "longitude": 77.6539734
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                  "opens": "07:00",
                  "closes": "00:00"
                }
              ],
              "sameAs": [
                "https://www.instagram.com/advaithakitchen",
                "https://wa.me/917893952920"
              ]
            })
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <CartProvider>
          <ClientLayout>{children}</ClientLayout>
        </CartProvider>
      </body>
    </html>
  );
}
