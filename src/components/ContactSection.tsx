import { useEffect, useState, type FormEvent } from 'react';
import type { SpeciesOption } from '../data/pereneData';

interface ContactSectionProps {
  selectedSpecies: SpeciesOption;
  onChangeSpecies: (species: SpeciesOption) => void;
}

interface SubmittedQuote {
  nome: string;
  municipio: string;
  especie: SpeciesOption;
  quantidade: string;
}

const SPECIES_OPTIONS: SpeciesOption[] = [
  'Mudas de Açaí',
  'Mudas de Cacau',
  'Espécies Florestais Nativas',
  'Consórcio Agroflorestal',
  'Catálogo Completo',
];

export function ContactSection({ selectedSpecies, onChangeSpecies }: ContactSectionProps) {
  const [nome, setNome] = useState('');
  const [municipio, setMunicipio] = useState('');
  const [especie, setEspecie] = useState<SpeciesOption>(selectedSpecies);
  const [quantidade, setQuantidade] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuote | null>(null);

  useEffect(() => {
    setEspecie(selectedSpecies);
  }, [selectedSpecies]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    const trimmedNome = nome.trim();
    const trimmedMunicipio = municipio.trim();

    if (trimmedNome.length < 2) {
      setErrorMsg('Informe seu nome completo para registrar o orçamento.');
      return;
    }

    if (trimmedMunicipio.length < 3) {
      setErrorMsg('Informe o município e estado (ex: Tomé-Açu / PA).');
      return;
    }

    if (quantidade && Number(quantidade) < 50) {
      setErrorMsg('A quantidade mínima estimada para pedidos é de 50 mudas.');
      return;
    }

    setSubmittedQuote({
      nome: trimmedNome,
      municipio: trimmedMunicipio,
      especie,
      quantidade: quantidade ? `${Number(quantidade).toLocaleString('pt-BR')} mudas` : 'A definir com equipe técnica',
    });

    setNome('');
    setMunicipio('');
    setQuantidade('');
  };

  return (
    <section id="contato" className="bg-surface-container-low py-section">
      <div className="max-w-5xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-center">
        <div className="flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase tracking-widest text-secondary">
            Atendimento ao Produtor
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-verde-floresta text-balance">
            Planeje seu próximo plantio com a Perene
          </h2>
          <p className="font-body text-body-md text-cinza-grafite text-pretty">
            Solicite um orçamento personalizado de mudas de açaí, cacau ou espécies florestais
            nativas com entrega agendada para o seu município no Pará ou Amapá.
          </p>
          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <div className="flex items-center gap-gutter-sm text-verde-floresta">
              <span className="material-symbols-outlined text-title-lg text-laranja-ambar" aria-hidden="true">
                verified
              </span>
              <span className="font-body text-body-md">
                Orientação técnica de espaçamento e consórcio inclusa
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm text-verde-floresta">
              <span className="material-symbols-outlined text-title-lg text-laranja-ambar" aria-hidden="true">
                local_shipping
              </span>
              <span className="font-body text-body-md">
                Entrega agendada em +20 municípios no PA e expansão AP
              </span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-branco-puro rounded-md p-gutter-xl shadow-md border border-outline-variant/50 flex flex-col gap-gutter-md"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="nome" className="font-label text-label-sm text-verde-floresta uppercase">
                Nome completo
              </label>
              <input
                id="nome"
                type="text"
                required
                value={nome}
                onChange={(e) => {
                  setNome(e.target.value);
                  if (submittedQuote) setSubmittedQuote(null);
                }}
                placeholder="Ex: João Silva"
                className="w-full px-3 py-2.5 rounded-[8px] border border-cinza-claro bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-verde-floresta focus:ring-2 focus:ring-verde-floresta/30"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="municipio"
                className="font-label text-label-sm text-verde-floresta uppercase"
              >
                Município / UF
              </label>
              <input
                id="municipio"
                type="text"
                required
                value={municipio}
                onChange={(e) => {
                  setMunicipio(e.target.value);
                  if (submittedQuote) setSubmittedQuote(null);
                }}
                placeholder="Ex: Tomé-Açu / PA"
                className="w-full px-3 py-2.5 rounded-[8px] border border-cinza-claro bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-verde-floresta focus:ring-2 focus:ring-verde-floresta/30"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="especie"
                className="font-label text-label-sm text-verde-floresta uppercase"
              >
                Espécie de interesse
              </label>
              <select
                id="especie"
                value={especie}
                onChange={(e) => {
                  const next = e.target.value as SpeciesOption;
                  setEspecie(next);
                  onChangeSpecies(next);
                  if (submittedQuote) setSubmittedQuote(null);
                }}
                className="w-full px-3 py-2.5 rounded-[8px] border border-cinza-claro bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-verde-floresta focus:ring-2 focus:ring-verde-floresta/30"
              >
                {SPECIES_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="quantidade"
                className="font-label text-label-sm text-verde-floresta uppercase"
              >
                Quantidade estimada
              </label>
              <input
                id="quantidade"
                type="number"
                min={50}
                step={50}
                value={quantidade}
                onChange={(e) => {
                  setQuantidade(e.target.value);
                  if (submittedQuote) setSubmittedQuote(null);
                }}
                placeholder="Ex: 1000"
                className="w-full px-3 py-2.5 rounded-[8px] border border-cinza-claro bg-surface text-on-surface font-mono text-mono-sm tabular-nums focus:outline-none focus:border-verde-floresta focus:ring-2 focus:ring-verde-floresta/30"
              />
            </div>
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="rounded-[8px] bg-error/10 border border-error/30 px-3 py-2 font-body text-body-sm text-error"
            >
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-[8px] bg-verde-lima text-on-verde-lima font-label text-label-lg uppercase tracking-wider shadow-md hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-floresta transition-opacity duration-state-change ease-state-change cursor-pointer"
          >
            <span>Solicitar orçamento</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              send
            </span>
          </button>

          {submittedQuote && (
            <div
              role="status"
              className="rounded-[8px] bg-secondary-container border border-secondary/30 p-gutter-md flex flex-col gap-1 text-on-secondary-container"
            >
              <div className="flex items-center gap-gutter-xs font-title text-title-md text-verde-floresta">
                <span className="material-symbols-outlined text-title-lg text-secondary" aria-hidden="true">
                  check_circle
                </span>
                <span>Solicitação registrada!</span>
              </div>
              <p className="font-body text-body-sm text-cinza-grafite">
                Nossa equipe técnica entrará em contato em breve para {submittedQuote.nome} (
                {submittedQuote.municipio}) —{' '}
                <span className="font-bold text-verde-floresta">{submittedQuote.especie}</span> ·{' '}
                <span className="font-mono tabular-nums">{submittedQuote.quantidade}</span>.
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
