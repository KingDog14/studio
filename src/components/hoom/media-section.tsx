import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { PlayCircle } from 'lucide-react';

export function MediaSection() {
  const trailerImage = PlaceHolderImages.find(img => img.id === 'trailer-thumbnail');
  const screenshots = [
    PlaceHolderImages.find(img => img.id === 'screenshot-1'),
    PlaceHolderImages.find(img => img.id === 'screenshot-2'),
    PlaceHolderImages.find(img => img.id === 'screenshot-3'),
  ].filter((img): img is ImagePlaceholder => !!img);

  return (
    <section id="media" className="py-24 bg-background scroll-mt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Visuals of Violence</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            A glimpse into the carnage.
          </p>
        </div>
        
        <Tabs defaultValue="trailer" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-card border border-border">
            <TabsTrigger value="trailer">Trailer</TabsTrigger>
            <TabsTrigger value="screenshots">Screenshots</TabsTrigger>
          </TabsList>
          <TabsContent value="trailer" className="mt-8">
            <a href="https://www.youtube.com/watch?v=Usmq_d31e1E" target="_blank" rel="noopener noreferrer">
              <Card className="border-primary/20 overflow-hidden">
                <CardContent className="p-0 aspect-video relative flex items-center justify-center bg-black group cursor-pointer">
                  {trailerImage && (
                    <Image
                      src={trailerImage.imageUrl}
                      alt={trailerImage.description}
                      fill
                      className="object-cover opacity-60 group-hover:opacity-80 transition-opacity filter saturate-150 hue-rotate-[-30deg] contrast-125 brightness-75"
                      data-ai-hint={trailerImage.imageHint}
                      sizes="100vw"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <PlayCircle className="w-20 h-20 text-accent/80 group-hover:text-accent group-hover:scale-110 transition-all duration-300 z-10" />
                  <span className="sr-only">Play Trailer</span>
                </CardContent>
              </Card>
            </a>
          </TabsContent>
          <TabsContent value="screenshots" className="mt-8">
            <div className="grid md:grid-cols-3 gap-4">
              {screenshots.map((img, index) => (
                <Card key={index} className="overflow-hidden border-primary/20 group">
                  <div className="aspect-video relative">
                    <Image
                      src={img.imageUrl}
                      alt={img.description}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105 filter saturate-150 hue-rotate-[-30deg] contrast-125 brightness-75"
                      data-ai-hint={img.imageHint}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
