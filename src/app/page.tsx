import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, UserCog, Truck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'home-hero');

  return (
    <div className="relative min-h-screen w-full bg-background flex flex-col items-center justify-center p-4 text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
      <div className="relative z-10 flex flex-col items-center text-primary-foreground">
        <Truck className="w-24 h-24 mb-4 text-white" />
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl font-headline">
          Carga Electrolux
        </h1>
        <p className="mt-6 text-lg leading-8 max-w-2xl text-slate-200">
          Optimice la gestión de sus despachos. Asigne cargas, siga el progreso en tiempo real y mantenga a su equipo sincronizado.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-2xl w-full">
          <Link href="/admin">
            <Card className="transform hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer bg-card/80 backdrop-blur-sm border-white/20 hover:bg-card/90">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium text-card-foreground">Panel de Administración</CardTitle>
                <UserCog className="w-6 h-6 text-primary" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Gestionar cargas y conductores.</p>
                <div className="flex items-center pt-4 text-primary font-semibold">
                  <span>Acceder</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/driver">
            <Card className="transform hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer bg-card/80 backdrop-blur-sm border-white/20 hover:bg-card/90">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium text-card-foreground">Portal de Transportista</CardTitle>
                <Truck className="w-6 h-6 text-primary" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Ver y actualizar sus cargas asignadas.</p>
                <div className="flex items-center pt-4 text-primary font-semibold">
                  <span>Ingresar</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}