import type { Metadata } from "next";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";

export const metadata: Metadata = {
  title: "Plain 11092 — ELEMENTA MED | Hospital Textile Base Fabric",
  description: "Plain 11092 — Hospital textile base fabric researched and developed by ELEMENTA. A premium hospital textile for medical uniforms, patient apparel, bedding, and operational support.",
  keywords: ["ELEMENTA", "Plain 11092", "hospital textile", "medical fabric", "plain weave"],
  openGraph: {
    title: "Plain 11092 — ELEMENTA MED",
    description: "Hospital textile base fabric for comfort, durability, and operational consistency.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
