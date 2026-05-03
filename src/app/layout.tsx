import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Recruitment Task",
  description: "Recruitment Task in Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
