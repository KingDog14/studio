import { Countdown } from './countdown';

export function HeroSection() {
  return (
    <section id="home" className="relative w-full min-h-[90vh] flex flex-col items-center justify-center bg-background text-foreground py-20 scroll-mt-[-4rem]">
      <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background"></div>
      <div className="container mx-auto px-4 md:px-6 text-center space-y-8 z-10">
        <h1 className="font-headline text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase"
            style={{ textShadow: '0 0 10px hsl(var(--accent)), 0 0 20px hsl(var(--accent)), 0 0 30px hsl(var(--primary))' }}>
          <span className="text-accent mr-4">▌</span>
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-500">
            HOOM: Погрузись в Ад
          </span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground font-body">
          Хочешь почувствовать себя героем легендарного DOOM'а? Тогда добро пожаловать в мир HOOM!
        </p>
        <div className="pt-8">
          <Countdown />
        </div>
      </div>
    </section>
  );
}
