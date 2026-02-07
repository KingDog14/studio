export function Footer() {
  return (
    <footer className="py-8 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between text-center md:text-left">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Spicy Demon Studios. All rights reserved.
        </p>
        <p className="text-sm text-muted-foreground mt-2 md:mt-0">
          HOOM and the HOOM logo are trademarks of Spicy Demon Studios.
        </p>
      </div>
    </footer>
  );
}
