import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { ArticleHeader, SiteFooter } from "@/components/site-chrome";
import { blogPosts, topicLabels } from "@/lib/posts";

type ArticleProps = { params: Promise<{ slug: string }> };

function getPost(slug: string) {
  const post = blogPosts.find(({ preview }) => preview.slug === slug);
  if (!post) notFound();
  return post;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ preview }) => ({ slug: preview.slug }));
}

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const { preview } = getPost(slug);
  return {
    title: `${preview.title} | Blog da Perene`,
    description: preview.description,
  };
}

export default async function ArticlePage({ params }: ArticleProps) {
  const { slug } = await params;
  const { preview, articleImageAlt, introduction, sections, furtherReading, nextLink } = getPost(slug);

  return (
    <>
      <ArticleHeader />
      <main id="artigo">
        <article>
          <header className="article-header">
            <div className="article-narrow">
              <h1>{preview.title}</h1>
              <p className="post-meta"><span>{topicLabels[preview.topic]}</span><span>{preview.readingTime} min de leitura</span></p>
              <p className="article-summary">{preview.description}</p>
            </div>
          </header>
          <figure className="article-narrow article-cover">
            <Image src={preview.image} width={760} height={333} alt={articleImageAlt} loading="eager" />
            <figcaption>Imagem ilustrativa gerada por IA</figcaption>
          </figure>
          <div className="article-narrow article-text">
            <p>{introduction}</p>
            {sections.map(({ title, paragraph }) => (
              <Fragment key={title}>
                <h2>{title}</h2>
                <p>{paragraph}</p>
              </Fragment>
            ))}
            <div className="article-next">
              <p>Leitura complementar</p>
              <a className="text-link" href={furtherReading.href}>{furtherReading.label}</a>
            </div>
            <p><Link className="text-link" href={nextLink.href}>{nextLink.label}</Link></p>
          </div>
        </article>
      </main>
      <SiteFooter article />
    </>
  );
}
