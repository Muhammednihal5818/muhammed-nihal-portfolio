import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammed Nihal PP | AI & Data Science Portfolio",
  description:
    "Portfolio of Muhammed Nihal PP — AI & Data Science enthusiast and developer.",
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