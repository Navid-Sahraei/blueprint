import type { Metadata } from "next";
// Fraunces (full variable — opsz/SOFT/WONK/wght) carries the voice: headlines
// and the argument prose. Hanken Grotesk runs the interface.
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Blueprint — a year built to hold",
    template: "%s · Blueprint",
  },
  description:
    "An annual planning system built from eleven evidence-based methods across five layers — direction, big moves, execution, mastery, and the learning loop. Every method cites its sources.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
