import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Phoenix Dealers",
  description: "Your trusted partner in the automotive industry",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
