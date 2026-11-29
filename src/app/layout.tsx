import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Deepak Sharma | Full Stack MERN Developer",
  description: "Full Stack Developer with 4+ years of experience building reliable web applications with React, Next.js, Node.js, TypeScript, MongoDB and PostgreSQL. Based in Bengaluru, India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
