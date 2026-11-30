import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { SiteNavigation } from "@/components/site-navigation";

function Wordmark({ home = false }: { home?: boolean }) {
  const label = "Perene Produção de Mudas, início";
  const mark = (
    <>
      <span className="brand-mark" aria-hidden="true" />
      <span className="brand-type">perene<small>PRODUÇÃO DE MUDAS</small></span>
    </>
  );

  return home ? (
    <a className="wordmark" href="#inicio" aria-label={label}>{mark}</a>
  ) : (
    <Link className="wordmark" href="/" aria-label={label}>{mark}</Link>
  );
}

type WhatsAppLinkProps = {
  className: string;
  message: string;
  label?: string;
  children: ReactNode;
};

export function WhatsAppLink({ className, message, label, children }: WhatsAppLinkProps) {
  const href = `https://wa.me/5591991764495?text=${encodeURIComponent(message)}`;
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {children}
    </a>
  );
}

export function HomeHeader() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <header className="site-header nav-ready">
        <div className="wrap header-row">
          <Wordmark home />
          <SiteNavigation />
          <WhatsAppLink
            className="button button-lime header-cta"
            label="WhatsApp da Perene"
            message="Olá! Gostaria de saber mais sobre as mudas da Perene."
          >
            <Icon name="chat" /> WhatsApp
          </WhatsAppLink>
        </div>
      </header>
    </>
  );
}

export function ArticleHeader() {
  return (
    <>
      <a className="skip-link" href="#artigo">Ir para o artigo</a>
      <header className="article-top">
        <div className="wrap header-row">
          <Wordmark />
          <Link className="back-link" href="/#blog">Voltar ao blog</Link>
        </div>
      </header>
    </>
  );
}

export function SiteFooter({ article = false }: { article?: boolean }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <Wordmark home={!article} />
        <a className="footer-social" href="https://www.instagram.com/perenepdmudas/" target="_blank" rel="noopener noreferrer">
          {!article && <Icon name="instagram" />} @perenepdmudas
        </a>
      </div>
      <div className="wrap footer-note">
        <p>{article
          ? "Artigo de demonstração do Blog da Perene."
          : "Demonstração institucional · Imagens ilustrativas geradas por IA e foto da equipe do acervo da Perene."}</p>
      </div>
    </footer>
  );
}
