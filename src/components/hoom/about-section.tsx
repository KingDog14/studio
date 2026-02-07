import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Shield, Globe } from "lucide-react";

export function AboutSection() {
  const features = [
    {
      icon: <Zap className="w-8 h-8 text-accent" />,
      title: "Vicious Combat",
      description: "Experience fast-paced, aggressive gunplay. Annihilate demonic hordes with an arsenal of devastating weapons.",
    },
    {
      icon: <Shield className="w-8 h-8 text-accent" />,
      title: "Harcha Power-ups",
      description: "Consume spicy Harcha to unleash unique abilities, enter a rage mode, and turn the tide of battle.",
    },
    {
      icon: <Globe className="w-8 h-8 text-accent" />,
      title: "Hellish Morocco",
      description: "Explore a unique universe blending sci-fi industrial horror with the scorched landscapes and architecture of a demonic Morocco.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-background scroll-mt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">The Concept</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            A relentless fusion of demonic destruction and spicy tradition.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card/70 backdrop-blur-sm border-primary/20 text-center hover:border-accent transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader className="items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
