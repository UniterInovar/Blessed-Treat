import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blessed Treat — Bakery in Abeokuta",
  description: "Freshly baked goodness from Blessed Treat in Abeokuta. Premium baked goods, custom cakes, and sweet treats.",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground">{children}</body>
    </html>
  );
}
