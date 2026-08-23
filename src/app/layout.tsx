import type { Metadata } from "next";
// One grotesque with a width axis (62–125%) carries display and interface;
// the serif carries long-form method prose and citations.
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/source-serif-4";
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
