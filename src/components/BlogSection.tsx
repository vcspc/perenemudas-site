import { useState } from 'react';
import {
  BLOG_ARTICLES,
  BLOG_FILTERS,
  type BlogArticle,
  type BlogCategory,
} from '../data/pereneData';
import { ResilientImage } from './ResilientImage';

interface BlogSectionProps {
  onOpenArticle: (article: BlogArticle) => void;
}

export function BlogSection({ onOpenArticle }: BlogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<BlogCategory>('todos');

  const visibleArticles =
    activeFilter === 'todos'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === activeFilter);

  return (
    <section id="blog" className="bg-surface py-section border-b border-outline-variant/40">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        {/* Blog Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-widest text-secondary">
              Blog Embutido · Conhecimento no Campo
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-verde-floresta text-balance">
              Diário Técnico do Viveiro
            </h2>
            <p className="font-body text-body-md text-cinza-grafite max-w-prose">
              Guias práticos de espaçamento, consórcios agroflorestais e manejo de mudas escritos
              pela nossa equipe técnica.
            </p>
          </div>

          {/* Category Filter Buttons */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filtrar artigos por tema"
          >
            {BLOG_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex items-center px-gutter-md py-2 rounded-[8px] font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-floresta ${
                    isActive
                      ? 'bg-verde-floresta text-on-verde-floresta'
                      : 'bg-surface-container-low text-verde-floresta border border-outline-variant hover:bg-surface-container'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Blog Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleArticles.map((article) => (
            <article
              key={article.id}
              className="bg-branco-puro rounded-md overflow-hidden shadow-sm border border-outline-variant/50 flex flex-col justify-between h-full"
            >
              <div className="flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <ResilientImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={article.categoryLabel}
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-2 font-mono text-mono-sm text-cinza-grafite tabular-nums">
                    <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                      {article.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-title text-title-lg text-verde-floresta text-balance">
                    {article.title}
                  </h3>
                  <p className="font-body text-body-md text-cinza-grafite text-pretty">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <footer className="px-gutter-lg py-gutter-md border-t border-outline-variant/40 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-verde-floresta hover:text-secondary transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-floresta rounded-[4px] py-1"
                >
                  <span>Ler artigo completo</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
