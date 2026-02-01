import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DTC Supplement Brand — Go-To-Market Strategy",
  description: "Zero-budget GTM playbook for a direct-to-consumer supplement brand",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
