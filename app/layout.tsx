import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lawrence Family Hardware | Vilonia, AR",
  description:
    "Family-owned hardware store in Vilonia, Arkansas. Hardware, lumber, electrical, plumbing, garden, pet feed & more. Better prices than the big box stores since 2006.",
  keywords: [
    "hardware store",
    "Vilonia",
    "Arkansas",
    "lumber",
    "garden center",
    "pet feed",
    "building materials",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
