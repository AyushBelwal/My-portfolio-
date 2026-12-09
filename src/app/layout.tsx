import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayush Belwal — Full Stack Developer",
  description:
    "Portfolio of Ayush Belwal, a full stack developer and software consultant building thoughtful, reliable web products.",
  metadataBase: new URL("https://ayushbelwal.dev"),
  openGraph: {
    title: "Ayush Belwal — Full Stack Developer",
    description: "Building thoughtful, reliable web products.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
