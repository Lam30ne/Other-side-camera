import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Other Side Camera",
  description: "Technical analysis of magazine photography — lighting, angles, and equipment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
