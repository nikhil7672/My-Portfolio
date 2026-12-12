import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://my-portfolio-kenzo.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nikhil Gurung — Software Engineer",
  description:
    "Nikhil Gurung is a software engineer with hands-on experience building full-stack applications, AI-powered features, and security-focused solutions.",
  openGraph: {
    title: "Nikhil Gurung — Software Engineer",
    description:
      "Full-stack development, AI integration, and security-aware engineering.",
    url: siteUrl,
    siteName: "Nikhil Gurung",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Gurung — Software Engineer",
    description:
      "Full-stack development, AI integration, and security-aware engineering.",
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0a0b10",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
