import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { InventoryProvider } from "@/context/InventoryContext";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { GlobalAlert } from "@/components/GlobalAlert";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GarageForce Inventory Management",
  description: "Enterprise Inventory Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-slate-800 flex bg-slate-50`}
      >
        <InventoryProvider>
          <GlobalAlert />
          {/* We do a flex layout here. Sidebar on the left, main section on the right. */}
          <Sidebar />
          <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
            <Header />
            <main className="flex-1 overflow-auto p-4 pt-0 relative z-0">
              <div className="h-full">
                {children}
              </div>
            </main>
          </div>
        </InventoryProvider>
      </body>
    </html>
  );
}
