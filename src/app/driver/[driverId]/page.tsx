'use client';

import { useApp } from '@/context/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, Box, Check, Hourglass, Truck, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Load, LoadStatus } from '@/lib/types';
import { useEffect } from 'react';

const statusInfo: Record<Extract<LoadStatus, 'Pendiente' | 'Cargando'>, { icon: React.ReactNode; color: string; bgColor: string }> = {
  Pendiente: { icon: <Hourglass className="h-5 w-5" />, color: 'text-muted-foreground', bgColor: 'bg-muted' },
  Cargando: { icon: <Truck className="h-5 w-5" />, color: 'text-primary-foreground', bgColor: 'bg-primary' },
};

export default function DriverDashboard({ params }: { params: { driverId: string } }) {
  const { loads, getDriverById, authenticatedDriver } = useApp();
  const router = useRouter();
  const driver = getDriverById(params.driverId);

  useEffect(() => {
    // Check if there is no authenticated driver OR if the authenticated driver's ID doesn't match the one in the URL
    if (!authenticatedDriver || authenticatedDriver.id !== params.driverId) {
      // Redirect to the login page
      router.push('/driver/login');
    }
  }, [authenticatedDriver, params.driverId, router]);


  if (!driver || !authenticatedDriver || authenticatedDriver.id !== params.driverId) {
    // This state is temporary while the redirection is happening or data is loading.
    return <div className="flex min-h-screen w-full items-center justify-center"><p>Verificando acceso...</p></div>;
  }

  const driverLoads = loads.filter((load) => load.driverId === driver.id && (load.status === 'Pendiente' || load.status === 'Cargando'));
  const completedLoads = loads.filter((load) => load.driverId === driver.id && load.status === 'Despachado');

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Mis Cargas" showLogout />
      <main className="flex-1 bg-background p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Avatar className="h-16 w-16">
              <AvatarImage src={driver.avatarUrl} alt={driver.name} />
              <AvatarFallback>
                <User className="h-8 w-8" />
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm text-muted-foreground">Bienvenido de vuelta,</p>
              <h1 className="text-2xl font-bold font-headline">{driver.name}</h1>
            </div>
          </div>
          
          <div className="grid gap-8">
            <div>
              <h2 className="text-xl font-semibold mb-4">Cargas Activas</h2>
              {driverLoads.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {driverLoads.map((load) => (
                    <Link href={`/driver/load/${load.id}`} key={load.id} className="block">
                       <Card className="group hover:shadow-primary/10 hover:shadow-lg transition-shadow h-full flex flex-col">
                          <CardHeader>
                            <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", statusInfo[load.status as keyof typeof statusInfo].bgColor, statusInfo[load.status as keyof typeof statusInfo].color)}>
                              {statusInfo[load.status as keyof typeof statusInfo].icon}
                            </div>
                          </CardHeader>
                          <CardContent className="flex flex-col flex-grow">
                            <CardTitle className="text-lg mb-1">{load.name}</CardTitle>
                            <CardDescription>Estado: {load.status}</CardDescription>
                            <div className="flex items-center text-sm font-semibold text-primary mt-auto pt-4 group-hover:underline">
                              Gestionar Carga <ArrowRight className="ml-2 h-4 w-4" />
                            </div>
                          </CardContent>
                        </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground border-2 border-dashed rounded-lg p-12">
                  <Box className="w-16 h-16 mb-4" />
                  <h3 className="text-lg font-semibold">No tienes cargas activas.</h3>
                  <p>Espera a que un administrador te asigne una nueva tarea.</p>
                </div>
              )}
            </div>

            {completedLoads.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Cargas Completadas</h2>
                <div className="bg-card rounded-lg border">
                  <ul className="divide-y">
                    {completedLoads.map(load => (
                      <li key={load.id} className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="bg-accent/20 text-accent p-2 rounded-full">
                            <Check className="h-5 w-5"/>
                          </div>
                          <span>{load.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">Finalizada</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}