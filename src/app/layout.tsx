import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Adventra Dashboard",
  description: "Admin dashboard for Adventra",
};

import SessionProvider from "@/components/providers/SessionProvider";

// ... imports

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <SessionProvider>
          <DashboardLayout>
            {children}
          </DashboardLayout>
          <Toaster position="top-center" />
        </SessionProvider>
      </body>
    </html>
  );
}
