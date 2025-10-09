import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { BrainCircuit, Cloud, CodeXml, LifeBuoy, ShieldCheck, Wrench } from 'lucide-react';

const services = [
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Diagnostic',
    description: 'Analyse complète de vos systèmes pour identifier les vulnérabilités et optimiser les performances.',
    price: '25000',
    priceSuffix: 'XAF',
    period: '/ projet',
  },
  {
    icon: <Wrench className="h-10 w-10 text-primary" />,
    title: 'Maintenance',
    description: 'Support proactif et maintenance préventive pour garantir la stabilité de votre infrastructure.',
    price: '50,000',
    priceSuffix: 'XAF',
    period: '/ mois',
  },
  {
    icon: <CodeXml className="h-10 w-10 text-primary" />,
    title: 'Développement',
    description: 'Création d\'applications web et mobiles sur-mesure, adaptées à vos besoins spécifiques.',
    price: 'Sur devis',
  },
  {
    icon: <Cloud className="h-10 w-10 text-primary" />,
    title: 'Cloud',
    description: 'Migration, gestion et optimisation de vos services sur les plateformes cloud leaders.',
    price: 'Sur devis',
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'IA',
    description: 'Intégration de solutions d\'intelligence artificielle pour automatiser et innover.',
    price: 'Sur devis',
  },
  {
    icon: <LifeBuoy className="h-10 w-10 text-primary" />,
    title: 'Support',
    description: 'Assistance technique réactive et disponible pour répondre à toutes vos questions.',
    price: '30,000',
    priceSuffix: 'XAF',
    period: '/ mois',
  },
];

export function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Nos Services</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Une expertise complète pour votre succès</h2>
          <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            De la maintenance à l'intelligence artificielle, nous couvrons tous vos besoins technologiques avec excellence.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col items-center text-center p-6 border-transparent hover:border-primary/50 transition-colors duration-300 transform hover:-translate-y-2 bg-card/50 hover:bg-card">
              <CardHeader className="p-0 mb-4 items-center">
                <div className="p-4 bg-muted rounded-full w-fit mx-auto shadow-inner">
                    <div className="p-3 rounded-full bg-background shadow-lg">
                        {service.icon}
                    </div>
                </div>
                <CardTitle className="mb-2 font-headline pt-4">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow justify-center">
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold">{service.price}</span>
                  {service.priceSuffix && (
                    <span className="text-xl font-semibold ml-1">{service.priceSuffix}</span>
                  )}
                </div>
                {service.period && (
                    <span className="text-sm text-muted-foreground">{service.period}</span>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
