import { Header } from '@/components/hoom/header';
import { HeroSection } from '@/components/hoom/hero-section';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const Section = ({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) => (
  <section className={cn("py-12 md:py-16", className)}>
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

  const screenshots = [
    {
      id: 'new-screenshot-1',
      title: 'Демон пробегает мимо игрока',
      description: 'Страшный демон несётся прямо на вас.',
      image: PlaceHolderImages.find(img => img.id === 'new-screenshot-1'),
    },
    {
      id: 'new-screenshot-2',
      title: 'Игрок стреляет из гранатомёта',
      description: 'Выстрел из гранатомёта разрывает группу врагов.',
      image: PlaceHolderImages.find(img => img.id === 'new-screenshot-2'),
    },
    {
      id: 'new-screenshot-3',
      title: 'Группа игроков сражается против огромного босса',
      description: 'Совместная атака группы друзей на гигантского адского зверя.',
      image: PlaceHolderImages.find(img => img.id === 'new-screenshot-3'),
    },
  ];

  const requirements = [
    { label: 'ОС', value: 'Windows 10+' },
    { label: 'Процессор', value: 'Intel Core i5 или AMD Ryzen 5' },
    { label: 'Оперативная память', value: '8 ГБ RAM' },
    { label: 'Графический процессор', value: 'NVIDIA GeForce GTX 960 / AMD Radeon RX 460' },
    { label: 'Место на диске', value: '15 ГБ свободного пространства' },
  ];

  const stores = ['Steam', 'Epic Games Store', 'PlayStation Network', 'Xbox Live Marketplace'];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />

        <div className="border-t border-primary/10">
          <Section title="🎮 Что такое HOOM?">
            <p className="max-w-4xl">
              Это динамичный шутер от первого лица, наполненный кровью, мясом и ужасающими монстрами. Здесь тебя ждут адреналиновые битвы с самыми страшными существами ада, мощнейшее оружие и захватывающие уровни, созданные специально для фанатов старой школы FPS.
            </p>
          </Section>
        </div>

        <div className="border-t border-primary/10">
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
                shot.image && (
                  <Card key={shot.id} className="bg-card/70 backdrop-blur-sm border-primary/20 overflow-hidden group">
                    <div className="aspect-video relative">
                      <Image
                        src={shot.image.imageUrl}
                        alt={shot.description}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105 filter saturate-150 hue-rotate-[-30deg] contrast-125 brightness-75"
                        data-ai-hint={shot.image.imageHint}
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-headline text-xl font-bold">{shot.title}</h3>
                      <p className="text-sm text-muted-foreground">{shot.description}</p>
                    </CardContent>
                  </Card>
                )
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


        <div className="border-t border-primary/10">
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
