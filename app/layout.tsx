import type { Metadata, Viewport } from "next";
import Effects, { Providers } from "./components/Effects";
import { SITE_URL } from "./data";
import "./globals.css";

const description =
  "Portfolio of Md. Shefatullah Bin Sadik: Computer Science & Engineering undergraduate at North South University building machine-learning, LLM and full-stack web projects.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Md. Shefatullah Bin Sadik | CSE Undergraduate & Developer",
  description,
  keywords: [
    "Md. Shefatullah Bin Sadik",
    "Shefatullah Bin Sadik",
    "Shefatullah",
    "CSE student",
    "Computer Science",
    "Machine Learning",
    "LLM",
    "Web Developer",
    "Portfolio",
    "North South University",
    "NSU",
  ],
  authors: [{ name: "Md. Shefatullah Bin Sadik", url: SITE_URL }],
  creator: "Md. Shefatullah Bin Sadik",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Md. Shefatullah Bin Sadik | Portfolio",
    description,
    url: SITE_URL,
    siteName: "Md. Shefatullah Bin Sadik",
    type: "website",
    images: [
      {
        url: "/profile.jpg",
        width: 878,
        height: 1280,
        alt: "Md. Shefatullah Bin Sadik",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Md. Shefatullah Bin Sadik | Portfolio",
    description,
    images: ["/profile.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Effects />
          {children}
        </Providers>
      </body>
    </html>
  );
}
