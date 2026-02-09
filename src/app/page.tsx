import { Header } from '@/components/hoom/header';
import { HeroSection } from '@/components/hoom/hero-section';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { BloodDripBackground } from '@/components/hoom/blood-drip-background';
import { Heart } from 'lucide-react';

const Section = ({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) => (
  <section className={cn("py-16 md:py-24", className)}>
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight mb-8">
        <span className="text-accent mr-2">▌</span>{title}
      </h2>
      <div className="text-lg text-muted-foreground space-y-4">
        {children}
      </div>
    </div>
  </section>
);

export default function Home() {
  const features = [
    { emoji: '🔥', text: 'Безумные сражения с ордами демонов' },
    { emoji: '⚔️', text: 'Огромный арсенал оружия: от дробовика до ракетницы' },
    { emoji: '👾', text: 'Брутальные убийства и море крови' },
    { emoji: '✨', text: 'Возможность играть вместе с друзьями' },
  ];

  const screenshots = PlaceHolderImages;

  const stores = ['Steam', 'Epic Games Store', 'PlayStation Network', 'Xbox Live Marketplace'];

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden">
      <BloodDripBackground />
      {/* Blood/3D Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-20">
        <div 
          className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-destructive/10 rounded-full animate-pulse"
          style={{ filter: 'blur(100px)'}}
        />
        <div 
          className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/10 rounded-full animate-pulse"
          style={{ animationDelay: '2s', filter: 'blur(100px)'}}
        />
      </div>
      <Header />
      <main className="flex-grow">
        <HeroSection />

        <div className="border-t border-primary/10">
          <Section title="Что такое HOOM?">
            <p className="max-w-4xl">
              Это динамичный шутер от первого лица, наполненный кровью, мясом и ужасающими монстрами. Здесь тебя ждут адреналиновые битвы с самыми страшными существами ада (и Хорчёй конечно же), мощнейшее оружие и захватывающие уровни, созданные специально для фанатов старой школы FPS.
            </p>
          </Section>
        </div>

        <div className="border-t border-primary/10 bg-card/50">
          <Section title="Особенности игры">
            <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-xl mt-1">{feature.emoji}</span>
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <div className="border-t border-primary/10">
          <Section title="Скриншоты из мира HOOM">
            <p className="max-w-4xl mb-8">
              Вот некоторые кадры из игры, демонстрирующие её атмосферу и динамику:
            </p>
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
              {screenshots.map((shot) => (
                <Card key={shot.id} className="bg-card/70 backdrop-blur-sm border-primary/20 overflow-hidden group transition-all duration-300 hover:border-accent hover:shadow-2xl hover:shadow-accent/20 hover:-translate-y-2">
                  <div className="aspect-video relative">
                    <Image
                      src={shot.imageUrl}
                      alt={shot.description}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      data-ai-hint={shot.imageHint}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </div>
                </Card>
              ))}
            </div>
          </Section>
        </div>

        <div className="border-t border-primary/10 bg-card/50">
          <Section title="Где купить HOOM">
            <p className="max-w-4xl mb-8">
              Купить игру можно на официальных цифровых площадках:
            </p>
            <div className="flex flex-wrap gap-4">
              {stores.map((store) => (
                <Button key={store} variant="outline" className="bg-card hover:bg-primary/20 hover:text-accent-foreground border-primary/30">
                  {store}
                </Button>
              ))}
            </div>
            <p className="mt-8 max-w-4xl font-bold text-foreground">
              Станьте частью команды героев, готовых противостоять силам зла - 18 кабинет в том числе) 😉🤙 и уничтожить всех демонов в мире HOOM! (Нам лень делать целый мир, ограничимся парочкой карт 🃏😉)
            </p>
          </Section>
        </div>
      </main>

      <footer className="py-8 bg-background border-t border-border mt-16">
        <div className="container mx-auto px-4 md:px-6 text-center text-muted-foreground">
          <div className="flex items-center justify-center gap-2 text-lg mb-4 text-foreground">
            <span>Приветик Харче,</span>
            <Heart className="text-red-500 animate-pulse" fill="currentColor" />
          </div>
          <p className="text-sm text-muted-foreground/50 mt-4">
             &copy; {new Date().getFullYear()} STADO games studio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
