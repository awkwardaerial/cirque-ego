import type { Metadata, Viewport } from "next";
import { SessionProvider } from "next-auth/react";
import "./globals.css";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";

export const metadata: Metadata = {
  title: "Cirque-Ego | Education Platform",
  description:
    "Master your body. Defy gravity. Multi-school circus curriculum platform.",
  icons: {
    icon: "/cirque-ego-wordmark.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Cirque-Ego",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <SessionProvider>
          <Header />
          <main className="mx-auto max-w-5xl px-4 py-5 pb-[calc(var(--mobile-nav-height)+env(safe-area-inset-bottom))] sm:px-6 sm:py-8 md:pb-8">
            {children}
          </main>
          <MobileNav />
        </SessionProvider>
      </body>
    </html>
  );
}
