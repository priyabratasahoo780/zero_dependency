import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Marketing | Zero Dependency",
  description: "Marketing pages for Zero Dependency",
};

export default function MarketLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="bg-gray-800 text-white py-4">
          <p>header</p>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-auto bg-gray-800 text-white py-4">
          <p>footer</p>
        </footer>
      </body>
    </html>
  );
}
