import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArticleModal } from './components/ArticleModal';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroHeader } from './components/HeroHeader';
import { ProcessSection } from './components/ProcessSection';
import { SolutionsSection } from './components/SolutionsSection';
import type { BlogArticle, SpeciesOption } from './data/pereneData';

export default function App() {
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesOption>('Mudas de Açaí');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const scrollToContactWithSpecies = (species: SpeciesOption) => {
    setSelectedSpecies(species);
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConsultAgronomist = (species: SpeciesOption) => {
    setActiveArticle(null);
    scrollToContactWithSpecies(species);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <HeroHeader />
      <main className="flex-1 flex flex-col">
        <AboutSection />
        <SolutionsSection onSelectQuoteOption={scrollToContactWithSpecies} />
        <ProcessSection />
        <BlogSection onOpenArticle={setActiveArticle} />
        <ContactSection
          selectedSpecies={selectedSpecies}
          onChangeSpecies={setSelectedSpecies}
        />
      </main>
      <Footer />
      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onConsultAgronomist={handleConsultAgronomist}
      />
    </div>
  );
}
