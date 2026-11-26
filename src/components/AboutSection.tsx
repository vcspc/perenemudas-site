import { INSTITUTIONAL_PILLARS } from '../data/pereneData';

export function AboutSection() {
  return (
    <section id="sobre" className="relative bg-surface py-section">
      <div className="max-w-5xl mx-auto px-page-margin flex flex-col items-center text-center gap-gutter-lg">
        <div className="flex flex-col items-center gap-gutter-xs">
          <span className="font-label text-label-sm uppercase tracking-widest text-secondary">
            Excelência em Viveiro Florestal
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-verde-floresta text-balance">
            Sobre a Perene
          </h2>
        </div>

        <p className="font-body text-body-lg text-cinza-grafite max-w-prose text-pretty">
          A Perene Produção de Mudas é um viveiro especializado na produção e comercialização de
          mudas frutíferas e espécies florestais nativas de alta qualidade genética. Com forte
          atuação no estado do Pará — atendendo mais de 20 municípios e em expansão para o Amapá —
          unimos experiência técnica no cultivo em berçário a uma assistência próxima e inovadora para
          projetos agroflorestais.
        </p>

        {/* Missão, Visão, Valores */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-gutter-lg pt-gutter-md text-left">
          {INSTITUTIONAL_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="bg-branco-puro rounded-md p-gutter-lg shadow-sm border border-outline-variant/50 flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center gap-gutter-sm">
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0 ${pillar.badgeClass}`}
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {pillar.icon}
                  </span>
                </span>
                <h3 className="font-title text-title-md text-verde-floresta">{pillar.title}</h3>
              </div>
              <p className="font-body text-body-md text-cinza-grafite text-pretty">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
