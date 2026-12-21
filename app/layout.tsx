import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Suvaraj | Software Developer",
  description:
    "Portfolio of Suvaraj — software developer focused on .NET engineering, automation, and modern web applications.",
  openGraph: {
    title: "Suvaraj | Software Developer",
    description:
      "Building modern software, intelligent automation, and scalable applications.",
    type: "website",
  },
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
