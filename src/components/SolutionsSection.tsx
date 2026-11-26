import { SOLUTIONS, type SpeciesOption } from '../data/pereneData';
import { ResilientImage } from './ResilientImage';

interface SolutionsSectionProps {
  onSelectQuoteOption: (option: SpeciesOption) => void;
}

export function SolutionsSection({ onSelectQuoteOption }: SolutionsSectionProps) {
  return (
    <section
      id="mudas"
      className="relative bg-gradient-to-b from-surface via-surface-container-low to-secondary-container pt-gutter-lg pb-section"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col items-center gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-xs">
          <span className="font-label text-label-sm uppercase tracking-widest text-secondary">
            Catálogo &amp; Assistência
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-verde-floresta text-balance">
            Mudas e Soluções que Oferecemos
          </h2>
        </div>

        {/* 3x2 Grid matching the design's card rhythm */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SOLUTIONS.map((item) => {
            if (item.variant === 'interactive') {
              return (
                <article
                  key={item.id}
                  className="group relative rounded-md overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-state-change flex items-center justify-center min-h-64 bg-verde-floresta"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-surface-enter"
                    fallbackIcon={item.icon ?? 'forest'}
                  />
                  <div className="relative z-10 bg-branco-puro rounded-md px-gutter-xl py-gutter-lg mx-gutter-lg text-center shadow-lg flex flex-col items-center gap-gutter-xs">
                    <span
                      className={`material-symbols-outlined text-headline-md ${item.iconColorClass ?? 'text-verde-lima'}`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <h3 className="font-title text-title-md text-verde-floresta">{item.title}</h3>
                    <p className="font-body text-body-sm text-cinza-grafite">{item.description}</p>
                    <button
                      type="button"
                      onClick={() => onSelectQuoteOption(item.quoteOption)}
                      aria-label={item.actionLabel ?? `Solicitar orçamento de ${item.title}`}
                      className="mt-gutter-xs inline-flex items-center justify-center w-10 h-10 rounded-full bg-verde-lima text-on-verde-lima hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-floresta transition-opacity cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.id}
                className="group bg-branco-puro rounded-md overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-state-change flex flex-col h-full"
              >
                <button
                  type="button"
                  onClick={() => onSelectQuoteOption(item.quoteOption)}
                  className="flex flex-col h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-floresta cursor-pointer"
                >
                  <div className="relative h-52 w-full overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                      fallbackLabel={item.title}
                    />
                  </div>
                  <div className="p-gutter-md bg-branco-puro text-center flex flex-col gap-gutter-xs flex-1 justify-center w-full">
                    <h3 className="font-title text-title-md text-verde-floresta group-hover:text-secondary transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-cinza-grafite">{item.description}</p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Primary CTA Button below grid */}
        <div className="pt-gutter-md">
          <button
            type="button"
            onClick={() => onSelectQuoteOption('Catálogo Completo')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-[8px] bg-verde-lima text-on-verde-lima font-label text-label-lg uppercase tracking-wider shadow-md hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-floresta transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Solicitar catálogo completo</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
