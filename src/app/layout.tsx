import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Widgets } from "@/components/layout/Widgets";
import { NextAuthProvider } from "@/components/providers/NextAuthProvider";
import { Suspense } from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Twitter Clone",
  description: "A premium Twitter clone built with Next.js 16 and Tailwind CSS 4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased min-h-screen`}>
        <NextAuthProvider>
          <div className="max-w-[1300px] mx-auto flex min-h-screen">
            {/* Sidebar Column */}
            <div className="w-20 xl:w-64 shrink-0">
              <Suspense fallback={null}>
                <Sidebar />
              </Suspense>
            </div>

            {/* Main Content Column */}
            <main className="flex-1 border-r border-twitter-border dark:border-twitter-border-dark min-h-screen overflow-y-auto">
              {children}
            </main>

            {/* Widgets Column */}
            <div className="hidden lg:block w-[350px] shrink-0">
              <Widgets />
            </div>
          </div>
        </NextAuthProvider>
      </body>
    </html>
  );
}
