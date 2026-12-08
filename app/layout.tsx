
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REVORA AI | AI Powered Google Review QR",
  description:
    "Manage Google Reviews, create QR codes and grow your business with REVORA AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
      }
