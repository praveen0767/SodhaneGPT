import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SodhaneGPT | Command Center",
  description: "A premium crime intelligence operating system for law-enforcement analysts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} h-screen w-screen overflow-hidden flex bg-[#0b0f19] text-slate-300 selection:bg-slate-700 selection:text-white`}>
        <Sidebar />
        <main className="flex-grow flex flex-col h-full overflow-hidden relative bg-[#06080d]">
          {children}
        </main>
      </body>
    </html>
  );
}
