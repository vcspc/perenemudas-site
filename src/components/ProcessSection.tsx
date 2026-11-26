import { PROCESS_STEPS } from '../data/pereneData';

export function ProcessSection() {
  const alternatingSteps = PROCESS_STEPS.filter((step) => step.align !== 'center');
  const finalStep = PROCESS_STEPS.find((step) => step.align === 'center');

  return (
    <section
      id="processo"
      className="relative bg-terra-profunda text-on-terra-profunda pt-gutter-lg pb-section"
    >
      {/* Organic Grass/Soil Transition Edge */}
      <div className="w-full leading-none -mt-16 mb-gutter-xl">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 text-terra-profunda fill-current"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 24C120 8 240 40 360 22C480 4 600 38 720 20C840 2 960 36 1080 18C1200 6 1320 34 1440 20V56H0V24Z" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-page-margin flex flex-col items-center gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-xs">
          <span className="font-label text-label-sm uppercase tracking-widest text-verde-lima">
            Da Semente ao Campo
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-branco-puro text-balance">
            Como a Perene Trabalha
          </h2>
        </div>

        {/* Central Root Stem Timeline (5 Steps) */}
        <div className="relative w-full max-w-4xl py-gutter-md">
          {/* Vertical Root Line (desktop center) */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-tertiary/60 rounded-full"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-gutter-xl">
            {alternatingSteps.map((step) => {
              const isLeft = step.align === 'left';

              if (isLeft) {
                return (
                  <div
                    key={step.number}
                    className="grid grid-cols-1 md:grid-cols-2 items-center gap-gutter-lg relative"
                  >
                    <div className="md:text-right md:pr-gutter-xl flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-md text-verde-lima">{step.title}</h3>
                      <p className="font-body text-body-md text-on-terra-profunda/90">
                        {step.description}
                      </p>
                    </div>
                    <div className="flex items-center md:justify-start md:pl-gutter-xl gap-gutter-md">
                      <div className="w-16 h-16 rounded-full bg-branco-puro text-verde-floresta flex items-center justify-center shadow-lg ring-4 ring-verde-lima/40 shrink-0">
                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                          {step.icon}
                        </span>
                      </div>
                      <span className="hidden md:inline-flex items-center justify-center w-7 h-7 rounded-full bg-verde-lima text-on-verde-lima font-mono text-mono-sm tabular-nums">
                        {step.number}
                      </span>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={step.number}
                  className="grid grid-cols-1 md:grid-cols-2 items-center gap-gutter-lg relative"
                >
                  <div className="order-2 md:order-1 flex items-center justify-start md:justify-end md:pr-gutter-xl gap-gutter-md">
                    <span className="hidden md:inline-flex items-center justify-center w-7 h-7 rounded-full bg-verde-lima text-on-verde-lima font-mono text-mono-sm tabular-nums">
                      {step.number}
                    </span>
                    <div className="w-16 h-16 rounded-full bg-branco-puro text-verde-floresta flex items-center justify-center shadow-lg ring-4 ring-verde-lima/40 shrink-0">
                      <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                        {step.icon}
                      </span>
                    </div>
                  </div>
                  <div className="order-1 md:order-2 md:pl-gutter-xl flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md text-verde-lima">{step.title}</h3>
                    <p className="font-body text-body-md text-on-terra-profunda/90">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Step 5 (Centered Finale) */}
            {finalStep && (
              <div className="flex flex-col items-center text-center gap-gutter-sm pt-gutter-sm">
                <div className="w-16 h-16 rounded-full bg-branco-puro text-verde-floresta flex items-center justify-center shadow-lg ring-4 ring-laranja-ambar">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {finalStep.icon}
                  </span>
                </div>
                {finalStep.badge && (
                  <span className="mt-gutter-xs font-mono text-mono-sm text-laranja-ambar tabular-nums">
                    {finalStep.badge}
                  </span>
                )}
                <h3 className="font-title text-title-md text-branco-puro">{finalStep.title}</h3>
                <p className="font-body text-body-md text-on-terra-profunda/90 max-w-md">
                  {finalStep.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
