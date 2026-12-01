import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { IconLibrary } from "@/components/icons";
import "./globals.css";

export const metadata: Metadata = {
  title: "Perene Produção de Mudas | Seu plantio começa aqui",
  description: "Conheça a Perene, viveiro de mudas de açaí, cacau e espécies nativas com assistência técnica e entrega agendada no Pará.",
  robots: { index: false, follow: false },
  icons: { icon: "/assets/icone-perene.png" },
};

export const viewport: Viewport = { themeColor: "#053830" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <IconLibrary />
        {children}
      </body>
    </html>
  );
}
