import { Header } from '@/components/hoom/header';
import { HeroSection } from '@/components/hoom/hero-section';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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

  const requirements = [
    { label: 'ОС', value: 'Windows 10+' },
    { label: 'Процессор', value: 'Intel Core i5 или AMD Ryzen 5' },
    { label: 'Оперативная память', value: '8 ГБ RAM' },
    { label: 'Графический процессор', value: 'NVIDIA GeForce GTX 960 / AMD Radeon RX 460' },
    { label: 'Место на диске', value: '15 ГБ свободного пространства' },
  ];

  const stores = ['Steam', 'Epic Games Store', 'PlayStation Network', 'Xbox Live Marketplace'];

  const reviews = [
    {
      name: "GamerPro",
      source: "IGN",
      quote: "Это именно тот адреналиновый взрыв, которого мы все ждали. HOOM возвращает лучшие традиции жанра!",
      avatarUrl: "https://picsum.photos/seed/avatar1/100/100"
    },
    {
      name: "HellSlayer_666",
      source: "PC Gamer",
      quote: "Кровь, кишки и демоны — идеальное сочетание. Разработчики знают, что нужно фанатам!",
      avatarUrl: "https://picsum.photos/seed/avatar2/100/100"
    },
    {
      name: "DoomFanatic",
      source: "Steam Review",
      quote: "Наконец-то достойный наследник DOOM. Быстро, брутально и невероятно весело.",
      avatarUrl: "https://picsum.photos/seed/avatar3/100/100"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />

        <div className="border-t border-primary/10">
          <Section title="Что такое HOOM?">
            <p className="max-w-4xl">
              Это динамичный шутер от первого лица, наполненный кровью, мясом и ужасающими монстрами. Здесь тебя ждут адреналиновые битвы с самыми страшными существами ада, мощнейшее оружие и захватывающие уровни, созданные специально для фанатов старой школы FPS.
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
                <Card key={shot.id} className="bg-card/70 backdrop-blur-sm border-primary/20 overflow-hidden group">
                  <div className="aspect-video relative">
                    <Image
                      src={shot.imageUrl}
                      alt={shot.description}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      data-ai-hint={shot.imageHint}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-headline text-xl font-bold">{shot.title}</h3>
                    <p className="text-sm text-muted-foreground">{shot.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Section>
        </div>
        
        <div className="border-t border-primary/10 bg-card/50">
          <Section title="Отзывы">
             <div className="relative grid md:grid-cols-3 gap-8">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 blur-3xl opacity-40 -z-10 animate-pulse"></div>
                {reviews.map(review => (
                   <Card key={review.name} className="bg-card/70 backdrop-blur-sm border-primary/20">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <Avatar>
                            <AvatarImage src={review.avatarUrl} alt={review.name} />
                            <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-bold text-foreground">{review.name}</p>
                            <p className="text-sm text-muted-foreground">{review.source}</p>
                          </div>
                        </div>
                        <blockquote className="italic border-l-2 border-accent pl-4 text-foreground/80">
                          "{review.quote}"
                        </blockquote>
                      </CardContent>
                   </Card>
                ))}
              </div>
          </Section>
        </div>

        <div className="border-t border-primary/10">
          <Section title="Системные требования">
            <p className="max-w-4xl mb-8">
              Чтобы насладиться всеми прелестями HOOM, убедитесь, что ваш компьютер соответствует следующим требованиям:
            </p>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 max-w-4xl">
              {requirements.map((req) => (
                <div key={req.label} className="flex justify-between border-b border-dashed border-primary/20 pb-2">
                  <span className="font-semibold text-foreground">{req.label}</span>
                  <span>{req.value}</span>
                </div>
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
              Станьте частью команды героев, готовых противостоять силам зла и уничтожить всех демонов в мире HOOM!
            </p>
          </Section>
        </div>
      </main>

      <footer className="py-8 bg-background border-t border-border mt-16">
        <div className="container mx-auto px-4 md:px-6 text-center text-muted-foreground">
          <p>
            <span className="font-bold">P.S.</span> Мы регулярно обновляем игру новыми уровнями, оружием и возможностями. Следите за нашими обновлениями и присоединяйтесь к нам в социальных сетях!
          </p>
          <p className="text-sm text-muted-foreground/50 mt-4">
             &copy; {new Date().getFullYear()} Spicy Demon Studios. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
