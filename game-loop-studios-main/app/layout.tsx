import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://gameloopstudios.com"),
  title: "Gameloop Studios",
  description:
    "Gameloop Studios – Where regional mastery meets creative gameplay. Play to honor a legacy. Compete to prove your region's dominance.",
  applicationName: "Gameloop Studios",
  keywords: [
    "Gameloop",
    "Gameloop Studios",
    "Regional games",
    "Legacy gameplay",
    "Creative games",
    "Competitive gaming",
    "Strategy games",
  ],
  authors: [{ name: "Gameloop Studios", url: "https://gameloopstudios.com" }],
  creator: "Gameloop Studios",
  publisher: "Gameloop Studios",
  category: "Gaming",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Gameloop Studios",
    description:
      "You're not just a player. You're a Virtuoso. Compete to prove your region's mastery is second to none.",
    url: "https://gameloopstudios.com",
    siteName: "Gameloop Studios",
    images: [
      {
        url: "/GLS-preview.png",
        width: 1200,
        height: 630,
        alt: "Gameloop Studios",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gameloop Studios",
    description:
      "Where regional gameplay meets strategy and legacy. Compete for pride and mastery.",
    images: ["/GLS-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        {children}</body>
    </html>
  );
}
