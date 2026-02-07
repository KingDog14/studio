import { Header } from '@/components/hoom/header';
import { HeroSection } from '@/components/hoom/hero-section';
import { AboutSection } from '@/components/hoom/about-section';
import { CharactersSection } from '@/components/hoom/characters-section';
import { MediaSection } from '@/components/hoom/media-section';
import { NewsletterSection } from '@/components/hoom/newsletter-section';
import { Footer } from '@/components/hoom/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <CharactersSection />
        <MediaSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
