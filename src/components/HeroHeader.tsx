import { useState } from 'react';
import { IMAGES } from '../data/pereneData';
import { ResilientImage } from './ResilientImage';

export function HeroHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinksLeft = [
    { href: '#inicio', label: 'Início', active: true },
    { href: '#sobre', label: 'Sobre Nós', active: false },
    { href: '#mudas', label: 'Mudas & Serviços', active: false },
  ];

  const navLinksRight = [
    { href: '#processo', label: 'Como Funciona' },
    { href: '#blog', label: 'Blog Técnico' },
    { href: '#contato', label: 'Contato' },
  ];

  return (
    <section
      id="inicio"
      className="relative bg-verde-floresta text-on-verde-floresta overflow-hidden"
    >
      {/* Background Hero Image with Forest Green Overlay */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src={IMAGES.heroNurseryHands}
          alt="Mãos plantando muda jovem em berçário da Perene Produção de Mudas"
          className="w-full h-full object-cover object-center opacity-45"
          fallbackIcon="potted_plant"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-verde-floresta/90 via-verde-floresta/65 to-verde-floresta/90" />
      </div>

      {/* Top Utility Bar */}
      <div className="relative z-10 border-b border-branco-puro/15">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-lg">
            <a
              href="tel:+5591992403810"
              className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-branco-puro/90 hover:text-verde-lima transition-colors duration-state-change whitespace-nowrap shrink-0 tabular-nums"
            >
              <span className="material-symbols-outlined text-body-sm text-verde-lima" aria-hidden="true">
                call
              </span>
              <span>(91) 99240-3810</span>
            </a>
            <a
              href="mailto:contato@perenemudas.com.br"
              className="hidden sm:inline-flex items-center gap-gutter-xs font-body text-body-sm text-branco-puro/90 hover:text-verde-lima transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-sm text-verde-lima" aria-hidden="true">
                mail
              </span>
              <span>contato@perenemudas.com.br</span>
            </a>
          </div>
          <div className="flex items-center gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-branco-puro/90 whitespace-nowrap shrink-0">
              <span className="material-symbols-outlined text-body-sm text-laranja-ambar" aria-hidden="true">
                location_on
              </span>
              <span>Pará (+20 municípios) &amp; Amapá</span>
            </span>
            <a
              href="#contato"
              aria-label="Instagram @perenepdmudas"
              className="font-mono text-mono-sm text-verde-lima hover:underline whitespace-nowrap shrink-0"
            >
              @perenepdmudas
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Centered Emblem) */}
      <header className="relative z-20">
        <nav
          aria-label="Navegação principal"
          className="max-w-6xl mx-auto px-page-margin py-gutter-md grid grid-cols-2 md:grid-cols-3 items-center gap-gutter-md"
        >
          {/* Left Links (Desktop) */}
          <div className="hidden md:flex items-center justify-start gap-gutter-lg">
            {navLinksLeft.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-label text-label-sm uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                  link.active
                    ? 'text-verde-lima'
                    : 'text-branco-puro hover:text-verde-lima'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Center Brand Emblem */}
          <a
            href="#inicio"
            className="flex items-center justify-start md:justify-center gap-gutter-sm group shrink-0"
          >
            <div className="relative w-12 h-12 rounded-md overflow-hidden shadow-md ring-2 ring-branco-puro/20 group-hover:ring-verde-lima transition-all duration-state-change shrink-0">
              <ResilientImage
                src={IMAGES.brandLogo}
                alt="Logotipo Perene Produção de Mudas"
                className="w-full h-full object-cover"
                fallbackIcon="spa"
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-title text-title-md text-branco-puro leading-none tracking-wide whitespace-nowrap">
                PERENE
              </span>
              <span className="font-label text-label-sm text-verde-lima uppercase tracking-wider whitespace-nowrap">
                Produção de Mudas
              </span>
            </div>
          </a>

          {/* Right Links (Desktop) */}
          <div className="hidden md:flex items-center justify-end gap-gutter-lg">
            {navLinksRight.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-label-sm uppercase tracking-wider text-branco-puro hover:text-verde-lima transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden justify-end">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-[8px] border border-branco-puro/25 bg-verde-floresta/60 text-branco-puro hover:border-verde-lima hover:text-verde-lima transition-colors"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mx-page-margin mb-gutter-md rounded-md bg-verde-floresta/95 border border-branco-puro/20 p-gutter-md shadow-xl flex flex-col gap-gutter-xs">
            {[...navLinksLeft, ...navLinksRight].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-gutter-md py-3 rounded-[8px] font-label text-label-sm uppercase tracking-wider text-branco-puro hover:bg-branco-puro/10 hover:text-verde-lima transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-page-margin pt-gutter-xl pb-section text-center flex flex-col items-center gap-gutter-lg">
        <p className="font-label text-label-sm uppercase tracking-widest text-verde-lima">
          Viveiro Especializado · Pará &amp; Amapá
        </p>

        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-branco-puro text-balance uppercase tracking-tight">
          <span className="text-verde-lima block">Seu plantio</span>
          <span className="block">começa aqui</span>
        </h1>

        <p className="font-body text-body-lg text-branco-puro/90 max-w-prose text-pretty">
          Produzimos mudas frutíferas de açaí e cacau e espécies florestais nativas com padrão
          genético elevado, unindo cultivo técnico em berçário e assistência próxima ao produtor
          rural.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm pb-gutter-lg">
          <a
            href="#contato"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-[8px] border border-branco-puro bg-verde-floresta/60 text-branco-puro font-label text-label-lg uppercase tracking-wider hover:bg-verde-lima hover:text-on-verde-lima hover:border-verde-lima focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-lima transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <span>Solicitar orçamento</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
          <a
            href="#blog"
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-md rounded-[8px] font-label text-label-lg uppercase tracking-wider text-branco-puro hover:text-verde-lima focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-lima transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span>Ler blog técnico</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              menu_book
            </span>
          </a>
        </div>
      </div>

      {/* Organic Torn-Paper / Botanical Transition Bottom */}
      <div className="relative z-10 w-full leading-none -mb-px">
        <svg
          viewBox="0 0 1440 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 md:h-16 text-surface fill-current"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 32L48 24L96 36L144 20L192 34L240 26L288 40L336 22L384 32L432 18L480 35L528 28L576 42L624 24L672 36L720 19L768 33L816 25L864 38L912 21L960 34L1008 26L1056 41L1104 23L1152 35L1200 18L1248 31L1296 24L1344 37L1392 22L1440 30V64H0V32Z" />
        </svg>
      </div>
    </section>
  );
}
