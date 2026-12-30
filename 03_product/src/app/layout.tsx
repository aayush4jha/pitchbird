import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pitchbird — AI SDR for Indian B2B",
  description:
    "Finds your buyers, writes a different cold email to each one in your voice, and books meetings — across email, LinkedIn, and WhatsApp.",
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
