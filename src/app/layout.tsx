import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'Bese Luxury Watch Store | Timeless Elegance',
  description: 'Discover Bese Luxury Watch Store\'s premium collection of elegant, stylish, and high-quality watches that define your success and confidence. Wear Success.',
  openGraph: {
    "title": "Bese Luxury Watch Store | Timeless Elegance",
    "description": "Discover Bese Luxury Watch Store's premium collection of elegant, stylish, and high-quality watches that define your success and confidence. Wear Success.",
    "url": "https://www.beseluxurywatches.com",
    "siteName": "Bese Luxury Watch Store",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/close-up-seller-s-hand-gloves-shows-exclusive-men-s-watch-from-new-collection-luxury-jewelry-store_613910-20420.jpg",
        "alt": "Elegant luxury watch"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Bese Luxury Watch Store | Timeless Elegance",
    "description": "Discover Bese Luxury Watch Store's premium collection of elegant, stylish, and high-quality watches that define your success and confidence. Wear Success.",
    "images": [
      "http://img.b2bpic.net/free-photo/close-up-seller-s-hand-gloves-shows-exclusive-men-s-watch-from-new-collection-luxury-jewelry-store_613910-20420.jpg"
    ]
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
