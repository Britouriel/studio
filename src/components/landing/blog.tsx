import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: 'blog-1',
    title: "5 stratégies Cloud pour accélérer votre croissance en 2024",
    excerpt: "Découvrez comment les solutions cloud peuvent transformer votre entreprise, améliorer votre agilité et réduire vos coûts opérationnels.",
    date: "15 Juil, 2024",
  },
  {
    id: 'blog-2',
    title: "L'IA générative : Révolution ou simple évolution ?",
    excerpt: "Plongez au cœur de l'intelligence artificielle générative et comprenez son impact réel sur les modèles d'affaires actuels.",
    date: "28 Juin, 2024",
  },
  {
    id: 'blog-3',
    title: "Cybersécurité : Les bonnes pratiques pour protéger vos données",
    excerpt: "Un guide essentiel pour sécuriser vos actifs numériques contre les menaces de plus en plus sophistiquées.",
    date: "10 Juin, 2024",
  },
];

export function Blog() {
  return (
    <section id="blog" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Insights</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Dernières actualités et analyses</h2>
          <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Restez à la pointe de la technologie avec nos articles de fond.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => {
            const image = PlaceHolderImages.find(img => img.id === post.id);
            return (
              <Card key={post.id} className="overflow-hidden flex flex-col group">
                {image && (
                   <div className="overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={post.title}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={image.imageHint}
                    />
                   </div>
                )}
                <CardHeader>
                  <p className="text-sm text-muted-foreground">{post.date}</p>
                  <CardTitle className="font-headline">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{post.excerpt}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="link" className="p-0">
                    Lire la suite <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
