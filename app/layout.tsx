import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ghar Ka Ghee — Pure Bilona Desi Ghee",
  description:
    "Pure Bilona Desi Ghee, made the traditional way in trusted village homes across Pakistan. No preservatives. Nationwide delivery.",
  keywords: [
    "desi ghee",
    "bilona ghee",
    "pure ghee pakistan",
    "organic ghee",
    "ghar ka ghee",
  ],
  openGraph: {
    title: "Ghar Ka Ghee — Pure Bilona Desi Ghee",
    description:
      "From trusted village homes to your table. 100% natural, hand-churned Bilona ghee.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#355E3B",
              color: "#FFF8ED",
              border: "1px solid #D4AF37",
              borderRadius: "1rem",
            },
          }}
        />
      </body>
    </html>
  );
}
