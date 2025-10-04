import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HyperGecko",
  description: "Easily Manage your Coins and NFTs in one place",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen w-full bg-primary bg-mobile bg-cover bg-center font-poppins text-gray-200 scrollbar-thin scrollbar-track-primary scrollbar-thumb-primary-blue md:bg-desktop`}>
        {children}
      </body>
    </html>
  );
}