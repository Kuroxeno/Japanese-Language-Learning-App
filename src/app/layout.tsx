import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nihongo Journey — Learn Japanese, one step at a time",
  description:
    "A calm, structured Japanese learning journey from your first hiragana to JLPT confidence.",
  applicationName: "Nihongo Journey",
  keywords: ["Japanese", "hiragana", "JLPT", "language learning"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
