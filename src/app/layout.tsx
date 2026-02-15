import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Log in to Instagram",
  description: "Instagram login",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#0b1013] text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
