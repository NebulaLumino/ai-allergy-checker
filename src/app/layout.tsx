import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Allergy Checker",
  description: "Analyze recipes for allergen risks with AI-powered safety checks",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
