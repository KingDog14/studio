import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="#home" className="font-headline text-2xl font-bold text-primary-foreground">
          H<span className="text-accent">OO</span>M
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="#about" className="text-muted-foreground transition-colors hover:text-accent">
            Concept
          </Link>
          <Link href="#characters" className="text-muted-foreground transition-colors hover:text-accent">
            Characters
          </Link>
          <Link href="#media" className="text-muted-foreground transition-colors hover:text-accent">
            Media
          </Link>
          <Link href="#newsletter" className="text-muted-foreground transition-colors hover:text-accent">
            Notify Me
          </Link>
        </nav>
      </div>
    </header>
  );
}
