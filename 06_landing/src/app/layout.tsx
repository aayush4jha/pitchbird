import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pitchbird — The AI SDR built for Indian B2B",
  description:
    "Finds your buyers across Apollo, LinkedIn, IndiaMART. Writes a different cold email to each one in your voice. Books meetings — over email, LinkedIn, and WhatsApp. One-eighth the cost of a human SDR.",
  openGraph: {
    title: "Pitchbird — AI SDR for Indian B2B",
    description: "Your 10-rep outbound team, for the price of one SDR.",
  },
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
