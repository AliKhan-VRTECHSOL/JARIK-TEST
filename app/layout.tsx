import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Localized API Dashboard",
  description: "A Next.js dashboard with i18n support",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}

