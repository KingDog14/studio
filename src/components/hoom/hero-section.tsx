import { Countdown } from './countdown';

export function HeroSection() {
  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col items-center justify-center bg-background text-foreground py-20 scroll-mt-[-4rem]">
      <div className="absolute inset-0 bg-grid-pattern opacity-60"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background"></div>
      <div className="container mx-auto px-4 md:px-6 text-center space-y-8 z-10">
        <h1 className="font-headline text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase">
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600">
            HOOM
          </span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground font-body">
          Inspired by DOOM, fueled by Harcha. A visceral first-person shooter where hellish demons meet spicy Moroccan rage. Prepare for release.
        </p>
        <div className="pt-8">
          <Countdown />
        </div>
      </div>
    </section>
  );
}
