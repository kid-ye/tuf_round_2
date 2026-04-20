import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "June — Product Analytics",
  description: "Understand your customers. Grow your product.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
