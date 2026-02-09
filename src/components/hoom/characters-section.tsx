import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function CharactersSection() {
  const characters = [
    {
      name: "The Harcha Slayer",
      description: "The protagonist. A silent warrior fueled by vengeance and spicy flatbread.",
      image: PlaceHolderImages.find(img => img.id === 'character-1')
    },
    {
      name: "Djinn of the Dunes",
      description: "A powerful, ancient sorcerer who commands the sands and flames.",
      image: PlaceHolderImages.find(img => img.id === 'character-2')
    },
    {
      name: "Kasbah Golem",
      description: "A hulking brute made of stone and rage, guarding the forgotten citadels.",
      image: PlaceHolderImages.find(img => img.id === 'character-3')
    }
  ];

  return (
    <section id="characters" className="py-24 bg-background/80 scroll-mt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">The Inhabitants</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Meet the heroes and horrors that await you.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {characters.map((char) => (
            char.image && (
              <Card key={char.name} className="overflow-hidden border-primary/20 hover:border-accent transition-all duration-300 group">
                <CardHeader className="p-0">
                  <div className="aspect-[3/4] relative">
                    <Image
                      src={char.image.imageUrl}
                      alt={char.image.description}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105 filter saturate-150 hue-rotate-[-30deg] contrast-125 brightness-75"
                      data-ai-hint={char.image.imageHint}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="font-headline text-2xl mb-2">{char.name}</CardTitle>
                  <p className="text-muted-foreground">{char.description}</p>
                </CardContent>
              </Card>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
