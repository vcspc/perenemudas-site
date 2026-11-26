import { useEffect } from 'react';
import type { BlogArticle, SpeciesOption } from '../data/pereneData';
import { ResilientImage } from './ResilientImage';

interface ArticleModalProps {
  article: BlogArticle | null;
  onClose: () => void;
  onConsultAgronomist: (species: SpeciesOption) => void;
}

export function ArticleModal({ article, onClose, onConsultAgronomist }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [article, onClose]);

  if (!article) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-verde-floresta/80 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-branco-puro rounded-lg max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-xl p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-md border-b border-outline-variant/50 pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
              {article.categoryLabel}
            </span>
            <h3 id="modal-title" className="font-headline text-headline-md text-verde-floresta">
              {article.title}
            </h3>
            <span className="font-mono text-mono-sm text-cinza-grafite tabular-nums">
              {article.date} · {article.author} · {article.readTime}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar artigo"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-verde-floresta hover:bg-verde-lima hover:text-on-verde-lima transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-floresta"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="relative h-52 w-full rounded-md overflow-hidden shrink-0">
          <ResilientImage
            src={article.image}
            alt={article.imageAlt}
            className="w-full h-full object-cover"
            fallbackLabel={article.title}
          />
        </div>

        <div className="font-body text-body-md text-cinza-grafite flex flex-col gap-gutter-md text-pretty leading-relaxed">
          {article.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="bg-surface-container-low rounded-md p-gutter-md flex flex-col gap-gutter-xs">
          <h4 className="font-title text-title-md text-verde-floresta">
            Pontos-chave para o produtor
          </h4>
          <ul className="list-disc pl-5 flex flex-col gap-1 font-body text-body-sm text-cinza-grafite">
            {article.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="pt-gutter-md border-t border-outline-variant/50 flex flex-wrap items-center justify-end gap-gutter-sm">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center px-gutter-md py-gutter-sm rounded-[8px] border border-outline-variant text-verde-floresta font-label text-label-lg hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={() => onConsultAgronomist(article.relatedSpecies)}
            className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-[8px] bg-verde-lima text-on-verde-lima font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Falar com um agrônomo</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
