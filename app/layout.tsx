import {
  Anybody,
  IBM_Plex_Sans,
  IBM_Plex_Mono,
} from "next/font/google";

import "./globals.css";
import "../styles/typography.css";
import Navigation from "@/components/Navigation/Navigation";

const anybody = Anybody({
  subsets: ["latin"],
  variable: "--font-display",
});

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata = {
  title: "DITOH Creative Labs",
  description: "Research. Design. Technology. Prototyping.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
  lang="en"
  className={`${anybody.variable} ${plex.variable} ${plexMono.variable}`}
  >

      <body className="min-h-full flex flex-col">
  <Navigation />
  <main>{children}</main>
</body>
    </html>
  );
}
