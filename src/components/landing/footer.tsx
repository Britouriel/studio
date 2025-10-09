"use client";

import { Button } from '@/components/ui/button';
import { Github, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import { NovaTechLogo } from '../icons';
import { useEffect, useState } from 'react';

function CurrentYear() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}

export function Footer() {
  return (
    <footer className="w-full py-12 bg-card">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col space-y-4">
          <Link href="#" className="flex items-center space-x-2">
            <NovaTechLogo className="h-8 w-auto text-foreground" />
          </Link>
          <p className="text-muted-foreground">
            Solutions technologiques sur-mesure pour propulser votre entreprise vers l'avenir.
          </p>
          <div className="flex space-x-2">
            <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="icon">
                <Twitter className="h-5 w-5" />
              </Button>
            </a>
            <a href="https://github.com" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="icon">
                <Github className="h-5 w-5" />
              </Button>
            </a>
            <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="icon">
                <Linkedin className="h-5 w-5" />
              </Button>
            </a>
          </div>
        </div>
        <div>
          <h3 className="font-semibold mb-4">Navigation</h3>
          <ul className="space-y-2">
            <li><Link href="#services" className="text-muted-foreground hover:text-primary">Services</Link></li>
            <li><Link href="#temoignages" className="text-muted-foreground hover:text-primary">Témoignages</Link></li>
            <li><Link href="#blog" className="text-muted-foreground hover:text-primary">Blog</Link></li>
            <li><Link href="#contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-muted-foreground">
                <li>123 Rue de l'Innovation</li>
                <li>75000 Paris, France</li>
                <li className='pt-2'>contact@novatech.fr</li>
                <li>+33 1 23 45 67 89</li>
            </ul>
        </div>
      </div>
      <div className="container mt-8 pt-8 border-t">
        <p className="text-center text-sm text-muted-foreground">
          © <CurrentYear /> NOVATech. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
