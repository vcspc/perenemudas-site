"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { topicLabels, type BlogTopic, type PostPreview } from "@/lib/posts";

const filters = ["todos", "plantio", "agrofloresta", "manejo"] as const;
type Filter = "todos" | BlogTopic;

export function BlogList({ posts }: { posts: readonly PostPreview[] }) {
  const [filter, setFilter] = useState<Filter>("todos");
  const visibleCount = filter === "todos" ? posts.length : posts.filter((post) => post.topic === filter).length;

  return (
    <>
      <div className="section-heading blog-heading">
        <div>
          <h2 id="blog-title">Blog da Perene</h2>
          <p>Orientações para planejar e cuidar do seu plantio.</p>
        </div>
        <div className="blog-filters" role="group" aria-label="Filtrar artigos por tema">
          {filters.map((option) => (
            <button key={option} type="button" data-filter={option} aria-pressed={filter === option} onClick={() => setFilter(option)}>
              {option === "todos" ? "Todos" : topicLabels[option]}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" id="filter-status" aria-live="polite">
        {visibleCount === 1 ? "1 artigo encontrado." : `${visibleCount} artigos encontrados.`}
      </p>
      <div className="blog-grid">
        {posts.map((post) => {
          const titleId = `post-${post.slug}`;
          return (
            <article key={post.slug} className="post-card" data-category={post.topic} hidden={filter !== "todos" && filter !== post.topic}>
              <Link href={`/blog/${post.slug}`} aria-labelledby={titleId}>
                <Image src={post.image} width={750} height={500} alt={post.imageAlt} />
                <div className="post-info">
                  <h3 id={titleId}>{post.title}</h3>
                  <p className="post-meta"><span>{topicLabels[post.topic]}</span><span>{post.readingTime} min de leitura</span></p>
                  <p className="post-excerpt">{post.description}</p>
                  <span className="text-link">Ler artigo</span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </>
  );
}
