import Image from "next/image";
import { preload } from "react-dom";
import { BlogList } from "@/components/blog-list";
import { Icon } from "@/components/icons";
import { HomeHeader, SiteFooter, WhatsAppLink } from "@/components/site-chrome";
import { blogPosts } from "@/lib/posts";

const nurseryPlants = [
  {
    id: "acai",
    title: "Mudas de açaí",
    alt: "Mudas jovens de açaí com folhas alongadas",
    description: "Mudas selecionadas para produtores que desejam implantar ou ampliar seu açaizal.",
    contactLabel: "Consultar mudas de açaí pelo WhatsApp",
    message: "Olá! Gostaria de consultar a disponibilidade de mudas de açaí.",
  },
  {
    id: "cacau",
    title: "Mudas de cacau",
    alt: "Mudas de cacau com folhas jovens verdes e acobreadas",
    description: "Mudas para novos plantios e consórcios agroflorestais, com orientação para o manejo inicial.",
    contactLabel: "Consultar mudas de cacau pelo WhatsApp",
    message: "Olá! Gostaria de consultar a disponibilidade de mudas de cacau.",
  },
  {
    id: "nativas",
    title: "Espécies nativas",
    alt: "Mudas de árvores nativas com folhas de diferentes formas e tamanhos",
    description: "Mudas florestais para projetos de restauração, diversificação da propriedade e plantios consorciados.",
    contactLabel: "Consultar espécies nativas pelo WhatsApp",
    message: "Olá! Gostaria de consultar as espécies nativas disponíveis.",
  },
] as const;

const services = [
  { title: "Qualidade genética", detail: "Mudas selecionadas e cultivadas em berçário." },
  { title: "Orientação técnica", detail: "Apoio com espaçamento e consórcios agroflorestais." },
  { title: "Entrega agendada", detail: "Recebimento combinado com o produtor." },
];

export default function HomePage() {
  preload("/assets/hero.webp", { as: "image", media: "(width > 600px)" });
  preload("/assets/hero-mobile.webp", { as: "image", media: "(width <= 600px)" });

  return (
    <>
      <HomeHeader />
      <main id="conteudo">
        <div className="opening" id="inicio">
          <section className="hero" aria-labelledby="hero-title">
            <div className="wrap hero-inner">
              <div className="hero-copy">
                <h1 id="hero-title">Seu plantio<br /><em>começa aqui.</em></h1>
                <p>Mudas de açaí, cacau e espécies nativas de alta qualidade genética, com orientação técnica para quem planta na Amazônia.</p>
                <div className="hero-actions">
                  <a className="button button-lime" href="#mudas"><Icon name="sprout" /> Conheça nossas mudas</a>
                  <a className="button button-outline" href="#contato">Fale com a Perene</a>
                </div>
              </div>
            </div>
          </section>
        </div>
        <nav className="species-strip" aria-label="Explore os produtos e serviços">
          <div className="wrap strip-inner">
            <a href="#acai"><Icon name="sprout" /> Mudas de açaí</a>
            <a href="#cacau"><Icon name="leaf" /> Mudas de cacau</a>
            <a href="#nativas"><Icon name="trees" /> Espécies nativas</a>
            <a href="#assistencia"><Icon name="chat" /> Assistência técnica</a>
          </div>
        </nav>
        <section className="about section" id="sobre" aria-labelledby="sobre-title">
          <div className="wrap">
            <div className="about-layout">
              <figure className="about-figure">
                <video
                  className="about-video"
                  width={640}
                  height={360}
                  controls
                  playsInline
                  preload="none"
                  poster="/assets/perene-institucional-capa.webp"
                  aria-label="Vídeo institucional da Perene"
                >
                  <source src="/assets/perene-institucional.mp4" type="video/mp4" />
                  <a href="/assets/perene-institucional.mp4">Abrir o vídeo institucional</a>
                </video>
                <figcaption className="coverage">
                  <Icon name="pin" />
                  <span><strong>Mais de 20 municípios</strong><small>Atuação no Pará, em expansão para o Amapá</small></span>
                </figcaption>
              </figure>
              <div className="about-copy">
                <h2 id="sobre-title">Da semente ao seu plantio.</h2>
                <p>A Perene é um viveiro especializado em mudas frutíferas e espécies florestais nativas. Unimos experiência no berçário e atendimento próximo para ajudar produtores rurais e projetos agroflorestais a prosperar.</p>
                <dl className="purpose">
                  <div><dt>Missão</dt><dd>Converter sementes em mudas para promover prosperidade e desenvolvimento sustentável.</dd></div>
                  <div><dt>Visão</dt><dd>Produzir mudas de alta qualidade, oferecendo uma experiência única aos clientes.</dd></div>
                  <div><dt>Valores</dt><dd>Inovação, responsabilidade, crescimento e evolução conjunta.</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </section>
        <section className="catalog section" id="mudas" aria-labelledby="mudas-title">
          <div className="wrap">
            <div className="section-heading">
              <h2 id="mudas-title">Nossas mudas</h2>
              <p>Frutíferas para produção e espécies nativas para projetos agroflorestais e de restauração.</p>
            </div>
            <div className="catalog-grid">
              {nurseryPlants.map((plant) => (
                <article key={plant.id} className="plant-card" id={plant.id}>
                  <Image src={`/assets/${plant.id}.webp`} width={750} height={500} alt={plant.alt} />
                  <div className="plant-info">
                    <h3>{plant.title}</h3>
                    <p>{plant.description}</p>
                    <WhatsAppLink className="text-link" message={plant.message} label={plant.contactLabel}>
                      Consultar disponibilidade
                    </WhatsAppLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="support section" id="assistencia" aria-labelledby="assistencia-title">
          <div className="wrap support-layout">
            <div className="support-copy">
              <h2 id="assistencia-title">Do berçário ao campo, conte com a gente.</h2>
              <p>A equipe da Perene acompanha o produtor na escolha das mudas, no planejamento do plantio e na organização da entrega.</p>
              <ul className="service-list">
                {services.map(({ title, detail }) => (
                  <li key={title}><Icon name="check" /><span><strong>{title}</strong><small>{detail}</small></span></li>
                ))}
              </ul>
              <a className="button button-lime" href="#contato">Converse com nossa equipe</a>
            </div>
            <figure className="team-figure">
              <Image
                src="/assets/equipe.webp"
                width={720}
                height={565}
                alt="Equipe da Perene reunida entre fileiras de mudas no viveiro"
              />
              <figcaption>Equipe Perene no viveiro</figcaption>
            </figure>
          </div>
        </section>
        <section className="blog section" id="blog" aria-labelledby="blog-title">
          <div className="wrap">
            <BlogList posts={blogPosts.map(({ preview }) => preview)} />
          </div>
        </section>
        <section className="contact" id="contato" aria-labelledby="contato-title">
          <div className="wrap contact-layout">
            <div>
              <h2 id="contato-title">Vamos planejar seu plantio?</h2>
              <p>Conte para a gente quais mudas você procura e em qual município pretende plantar.</p>
            </div>
            <WhatsAppLink className="button button-dark" message="Olá! Gostaria de conversar sobre meu plantio.">
              <Icon name="chat" /> Chamar no WhatsApp
            </WhatsAppLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
