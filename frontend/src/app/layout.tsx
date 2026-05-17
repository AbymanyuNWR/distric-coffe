import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "Distric Coffe | Premium Coffee Shop & Online Order",
  description: "Distric Coffe menghadirkan racikan kopi premium dari biji kopi pilihan nusantara. Pesan online cepat via WhatsApp.",
  icons: {
    icon: "/favicon.ico",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-[#0C0908]">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
