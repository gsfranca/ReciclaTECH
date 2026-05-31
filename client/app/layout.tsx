import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReciclaTECH",
  description: "Transformando a educação com tecnologia e sustentabilidade.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
