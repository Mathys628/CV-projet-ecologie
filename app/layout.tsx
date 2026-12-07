import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mathys Gaspard — CV",
  description:
    "Portfolio et CV de Mathys Gaspard, étudiant en troisième année de BUT Informatique à l’IUT de Lens.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
