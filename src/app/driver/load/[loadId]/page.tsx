'use client';

import { useApp } from '@/context/AppContext';
import { notFound, useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import Image from 'next/image';
import { Clock, Users, FileText, CheckCircle, Truck, Info, Calendar, ArrowLeft } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Load } from '@/lib/types';

function StartLoadForm({ loadId }: { loadId: string }) {
  const { updateLoad, getLoadById } = useApp();
  const router = useRouter();
  const { toast } = useToast();
  const [peopleCount, setPeopleCount] = useState<number | ''>('');
  const [observations, setObservations] = useState('');
  
  const load = getLoadById(loadId);
  const driverId = load?.driverId;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (peopleCount === '' || peopleCount <= 0) {
      toast({ title: 'Error', description: 'Por favor, ingrese un número válido de personas.', variant: 'destructive' });
      return;
    }

    const randomTruckImage = PlaceHolderImages.find(p => p.id.startsWith('truck-'));

    await updateLoad({
      ...(load as Load),
      status: 'Cargando',
      startTime: new Date().toISOString(),
      peopleCount: Number(peopleCount),
      truckPhotoUrl: randomTruckImage?.imageUrl || 'https://picsum.photos/seed/defaulttruck/600/400',
      observations,
    });

    toast({ title: '¡Carga iniciada!', description: 'El estado se ha actualizado a "Cargando".' });
    if(driverId) router.push(`/driver/${driverId}`);
    else router.push('/driver');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Iniciar Carga</CardTitle>
        <CardDescription>Complete la siguiente información para comenzar el proceso de carga.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="startTime">Hora de Inicio (Automático)</Label>
            <Input id="startTime" disabled value={new Date().toLocaleTimeString()} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="peopleCount">Número de Personas</Label>
            <Input id="peopleCount" type="number" value={peopleCount} onChange={(e) => setPeopleCount(e.target.value === '' ? '' : parseInt(e.target.value, 10))} placeholder="Ej: 4" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="truckPhoto">Foto del Camión</Label>
            <Input id="truckPhoto" type="file" />
            <p className="text-sm text-muted-foreground">La carga de archivos es simulada.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="observations">Observaciones (Opcional)</Label>
            <Textarea id="observations" value={observations} onChange={(e) => setObservations(e.target.value)} placeholder="Cualquier detalle relevante..." />
          </div>
          <Button type="submit" className="w-full">Confirmar e Iniciar Carga</Button>
        </form>
      </CardContent>
    </Card>
  );
}

function LoadingStatus({ loadId }: { loadId: string }) {
  const { getLoadById, updateLoad } = useApp();
  const router = useRouter();
  const { toast } = useToast();
  const load = getLoadById(loadId);

  if (!load) return null;

  const handleFinishLoad = async () => {
    await updateLoad({
      ...load,
      status: 'Despachado',
      endTime: new Date().toISOString(),
    });
    toast({ title: '¡Carga Finalizada!', description: 'El estado se ha actualizado a "Despachado".', className: 'bg-accent text-accent-foreground' });
    if(load.driverId) router.push(`/driver/${load.driverId}`);
    else router.push('/driver');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-primary">Carga en Proceso</CardTitle>
        <CardDescription>Esta carga está siendo procesada. Puede finalizarla cuando termine.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {load.truckPhotoUrl && <div className="relative aspect-video w-full overflow-hidden rounded-lg">
          <Image src={load.truckPhotoUrl} alt="Foto del camión" fill className="object-cover" data-ai-hint="truck" />
        </div>}
        <ul className="grid gap-3 text-sm">
            <li className="flex items-center gap-3"><Clock className="h-5 w-5 text-muted-foreground" /> <span>Iniciado a las: {new Date(load.startTime!).toLocaleTimeString()}</span></li>
            <li className="flex items-center gap-3"><Users className="h-5 w-5 text-muted-foreground" /> <span>Personal: {load.peopleCount} personas</span></li>
            {load.observations && <li className="flex items-start gap-3"><FileText className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" /> <span>Observaciones: {load.observations}</span></li>}
        </ul>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button className="w-full bg-accent hover:bg-accent/90">Finalizar Carga</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Está seguro?</AlertDialogTitle>
              <AlertDialogDescription>Esta acción marcará la carga como "Despachado" y no se podrá revertir.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleFinishLoad} className="bg-accent hover:bg-accent/90">Confirmar y Finalizar</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
}

function DispatchedStatus({ loadId }: { loadId: string }) {
    const { getLoadById } = useApp();
    const load = getLoadById(loadId);

    if(!load || !load.startTime || !load.endTime) return null;

    const startTime = new Date(load.startTime);
    const endTime = new Date(load.endTime);
    const durationMs = endTime.getTime() - startTime.getTime();
    const durationMinutes = Math.round(durationMs / 60000);

    return (
        <Card className="bg-gradient-to-br from-accent/10 to-background">
            <CardHeader className="items-center text-center">
                <CheckCircle className="w-16 h-16 text-accent mb-2" />
                <CardTitle className="text-2xl text-accent">Carga Despachada</CardTitle>
                <CardDescription>Esta tarea ha sido completada exitosamente.</CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                    <div className="flex items-center gap-3 rounded-lg bg-card border p-3">
                        <Calendar className="w-6 h-6 text-muted-foreground"/>
                        <div>
                            <p className="text-xs text-muted-foreground">Fecha</p>
                            <p className="font-semibold">{startTime.toLocaleDateString()}</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3 rounded-lg bg-card border p-3">
                        <Clock className="w-6 h-6 text-muted-foreground"/>
                        <div>
                            <p className="text-xs text-muted-foreground">Duración Total</p>
                            <p className="font-semibold">{durationMinutes} minutos</p>
                        </div>
                    </div>
                </div>
                <div className="flex items-start gap-3 rounded-lg bg-card border p-3 text-left">
                    <Info className="w-8 h-8 text-muted-foreground flex-shrink-0 mt-1"/>
                    <div>
                        <p className="text-xs text-muted-foreground">Resumen</p>
                        <p className="text-sm">La carga se completó con {load.peopleCount} personas. {load.observations ? `Observaciones: ${load.observations}` : 'No se dejaron observaciones.'}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}


export default function LoadDetailsPage({ params }: { params: { loadId: string } }) {
  const { getLoadById } = useApp();
  const router = useRouter();
  const load = getLoadById(params.loadId);

  if (!load) {
    // Data might be loading, show a placeholder
    return (
      <div className="flex min-h-screen w-full flex-col">
         <Header title="Detalle de Carga" />
         <main className="flex-1 bg-background p-4 md:p-8">
            <div className="max-w-2xl mx-auto">
               <p>Cargando datos de la carga...</p>
            </div>
         </main>
      </div>
    )
  }

  const renderContent = () => {
    switch (load.status) {
      case 'Pendiente':
        return <StartLoadForm loadId={load.id} />;
      case 'Cargando':
        return <LoadingStatus loadId={load.id} />;
      case 'Despachado':
        return <DispatchedStatus loadId={load.id} />;
      default:
        return null;
    }
  };

  const handleBack = () => {
    if (load.driverId) {
      router.push(`/driver/${load.driverId}`);
    } else {
      router.back();
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Detalle de Carga" />
      <main className="flex-1 bg-background p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Button variant="ghost" onClick={handleBack} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Volver a mis cargas
          </Button>
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-primary/10 text-primary p-3 rounded-lg mt-1">
                <Truck className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold font-headline">{load.name}</h1>
          </div>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}