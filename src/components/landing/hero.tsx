import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-background z-10 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_50%,_rgba(0,0,0,1),_transparent)]"></div>
        <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-primary/10 blur-3xl"></div>
             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full animate-blob animation-delay-2000"></div>
             <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full animate-blob animation-delay-4000"></div>
        </div>
      <div className="container z-20 px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none font-headline animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <span className="text-primary">L'innovation</span> au service de votre performance.
            </h1>
            <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
              Solutions technologiques sur-mesure pour propulser votre entreprise vers l'avenir. Diagnostic, développement, et support expert.
            </p>
          </div>
          <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-400">
            <Button asChild size="lg">
              <Link href="#contact">Demander un diagnostic gratuit</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
