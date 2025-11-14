import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Strategie 2024 – Executive Briefing",
  description: "Interaktive Präsentation mit Export nach PowerPoint"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
