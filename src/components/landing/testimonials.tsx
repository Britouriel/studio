import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 'testimonial-1',
    name: 'Jean Dupont',
    company: 'Innovate Corp',
    quote: "L'équipe de NOVATech a transformé notre infrastructure. Leur expertise en cloud et IA est inégalée. Un partenaire de confiance !",
  },
  {
    id: 'testimonial-2',
    name: 'Marie Curie',
    company: 'Solutions Futura',
    quote: "Leur service de maintenance proactif a réduit nos temps d'arrêt de 90%. Je ne peux que recommander leur professionnalisme.",
  },
  {
    id: 'testimonial-3',
    name: 'Pierre Martin',
    company: 'Digital Growth',
    quote: "Le chatbot IA qu'ils ont développé pour nous a amélioré notre support client de manière spectaculaire. Un travail exceptionnel.",
  },
];

export function Testimonials() {
  return (
    <section id="temoignages" className="w-full py-12 md:py-24 lg:py-32 bg-muted/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Témoignages</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Ce que nos clients disent de nous</h2>
          <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            La satisfaction de nos clients est notre plus grande fierté.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const image = PlaceHolderImages.find(img => img.id === testimonial.id);
              return (
                <CarouselItem key={testimonial.id}>
                  <div className="p-1">
                    <Card className="bg-background/70">
                      <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                        <div className="flex mb-2">
                            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-primary fill-primary" />)}
                        </div>
                        <p className="text-lg font-medium italic mb-4">"{testimonial.quote}"</p>
                        <div className="flex items-center space-x-4">
                          {image && (
                            <Avatar>
                              <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />
                              <AvatarFallback>{testimonial.name.substring(0, 2)}</AvatarFallback>
                            </Avatar>
                          )}
                          <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
