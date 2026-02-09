import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="#home" className="font-headline text-2xl font-bold text-primary-foreground flex items-center gap-2">
            <span className="text-accent">▌</span> HOOM
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {/* Navigation removed as per new design */}
        </nav>
      </div>
    </header>
  );
}
