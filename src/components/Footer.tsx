import { IMAGES } from '../data/pereneData';
import { ResilientImage } from './ResilientImage';

export function Footer() {
  return (
    <footer className="bg-verde-floresta text-on-verde-floresta py-gutter-xl mt-auto">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-sm">
          <ResilientImage
            src={IMAGES.brandLogo}
            alt="Logo Perene"
            className="w-10 h-10 rounded-[8px] object-cover shrink-0"
            fallbackIcon="spa"
          />
          <div>
            <p className="font-title text-title-md text-branco-puro">Perene Produção de Mudas</p>
            <p className="font-body text-body-sm text-branco-puro/80">
              Seu plantio começa aqui · @perenepdmudas
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-gutter-lg">
          <a
            href="#sobre"
            className="font-body text-body-sm text-branco-puro/80 hover:text-verde-lima transition-colors whitespace-nowrap"
          >
            Sobre Nós
          </a>
          <a
            href="#mudas"
            className="font-body text-body-sm text-branco-puro/80 hover:text-verde-lima transition-colors whitespace-nowrap"
          >
            Mudas
          </a>
          <a
            href="#processo"
            className="font-body text-body-sm text-branco-puro/80 hover:text-verde-lima transition-colors whitespace-nowrap"
          >
            Processo
          </a>
          <a
            href="#blog"
            className="font-body text-body-sm text-branco-puro/80 hover:text-verde-lima transition-colors whitespace-nowrap"
          >
            Blog Técnico
          </a>
        </div>
        <p className="font-mono text-mono-sm text-branco-puro/75 whitespace-nowrap">
          Pará &amp; Amapá · Brasil
        </p>
      </div>
    </footer>
  );
}
