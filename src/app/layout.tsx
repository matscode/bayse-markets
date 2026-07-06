import type { Metadata, Viewport } from "next";
import { Onest, Archivo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BuySellPanel from "@/components/BuySellPanel";
import Footer from "@/components/Footer";
import QueryProvider from "@/components/QueryProvider";
import LoadingOverlay from "@/components/LoadingOverlay";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bayse Market",
  description: "Market Details Page",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${onest.className} ${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-16">
        <QueryProvider>
          <LoadingOverlay />
          <section className="px-4">
            <header className="desktop-container border-b border-gray-100">
              <Navbar />
            </header>
            <section className="flex space-x-4 desktop-container">
              <main className="grow border-r border-gray-100 pr-9">{children}</main>
              
              <aside className="w-[364px] pl-9">
                <BuySellPanel />
              </aside>
            </section>
          </section>
        </QueryProvider>
      </body>
    </html>
  );
}
