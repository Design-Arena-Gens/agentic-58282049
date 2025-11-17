import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Magic Mickey Landing",
  description:
    "Explore o mundo mágico do Mickey com experiências exclusivas, histórias encantadoras e produtos especiais."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
