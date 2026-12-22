import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "vietnamese"],
  axes: ["wdth"],
  display: "swap",
});

const title = "Anh Khoi | Backend Software Engineer";
const description =
  "Portfolio of Nguyen Hoang Anh Khoi (anhkhoi-cloudswe): backend software engineer and former AWS intern building cloud-native backends, full-stack platforms, AI tools and games.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Nguyen Hoang Anh Khoi", url: "https://github.com/anhkhoi-cloudswe" }],
  openGraph: { title, description, type: "website", locale: "en_US", alternateLocale: "vi_VN" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#1447e6" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
