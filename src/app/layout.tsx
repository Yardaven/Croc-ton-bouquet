import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Croc-ton-bouquet — Bouquets comestibles artisanaux",
  description:
    "Composez votre bouquet comestible sur-mesure avec des fruits et légumes frais de saison. Livraison à Paris et en Île-de-France.",
  keywords: [
    "bouquet comestible",
    "cadeau original",
    "fruits",
    "légumes",
    "panier",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${geistSans.variable} antialiased font-sans`}>
        <Navbar />
        <main className="pt-16 min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
