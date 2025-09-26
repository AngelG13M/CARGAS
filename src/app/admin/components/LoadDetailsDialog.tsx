'use client';

import type { Load, Driver } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Clock, Users, FileText, Image as ImageIcon, Calendar, Info, Truck, Hourglass, CheckCircle, Loader2 } from 'lucide-react';
import Image from 'next/image';

interface LoadDetailsDialogProps {
  load: Load;
  driver: Driver | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const StatusIcon = ({ status }: { status: Load['status'] }) => {
    switch (status) {
        case 'Pendiente':
            return <Hourglass className="h-6 w-6 text-muted-foreground" />;
        case 'Cargando':
            return <Loader2 className="h-6 w-6 text-primary animate-spin" />;
        case 'Despachado':
            return <CheckCircle className="h-6 w-6 text-accent" />;
        default:
            return null;
    }
}

export function LoadDetailsDialog({ load, driver, open, onOpenChange }: LoadDetailsDialogProps) {
  if (!load) return null;
  
  const durationMs = load.startTime && load.endTime ? new Date(load.endTime).getTime() - new Date(load.startTime).getTime() : 0;
  const durationMinutes = Math.round(durationMs / 60000);


  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
             <Truck className="w-6 h-6 text-primary"/>
             {load.name}
          </DialogTitle>
          <DialogDescription>
            {driver ? `Asignado a ${driver.name}` : 'Sin asignar'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4 text-sm">
            <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                <StatusIcon status={load.status} />
                <div>
                    <p className="text-xs text-muted-foreground">Estado</p>
                    <p className="font-semibold">{load.status}</p>
                </div>
            </div>

            {load.startTime && (
                 <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                    <Calendar className="w-6 h-6 text-muted-foreground"/>
                    <div>
                        <p className="text-xs text-muted-foreground">Fecha de inicio</p>
                        <p className="font-semibold">{new Date(load.startTime).toLocaleDateString()}</p>
                    </div>
                </div>
            )}
            
            {load.status !== 'Pendiente' && (
                <>
                    {load.startTime && <div className="flex items-center gap-3"><Clock className="h-5 w-5 text-muted-foreground" /> <span>Iniciado a las: {new Date(load.startTime).toLocaleTimeString()}</span></div>}
                    {load.peopleCount && <div className="flex items-center gap-3"><Users className="h-5 w-5 text-muted-foreground" /> <span>Personal: {load.peopleCount} personas</span></div>}
                    {load.observations && <div className="flex items-start gap-3"><FileText className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" /> <span>Observaciones: {load.observations}</span></div>}
                </>
            )}

            {load.status === 'Despachado' && load.endTime && (
                 <>
                    <div className="flex items-center gap-3"><Clock className="h-5 w-5 text-muted-foreground" /> <span>Finalizado a las: {new Date(load.endTime).toLocaleTimeString()}</span></div>
                     <div className="flex items-center gap-3"><Info className="h-5 w-5 text-muted-foreground" /> <span>Duración: {durationMinutes} minutos</span></div>
                </>
            )}
            
            {load.truckPhotoUrl ? (
                <div className="space-y-2">
                    <h4 className="flex items-center gap-2 text-muted-foreground"><ImageIcon className="h-4 w-4"/> Foto del Camión</h4>
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                        <Image src={load.truckPhotoUrl} alt="Foto del camión" fill className="object-cover" />
                    </div>
                </div>
            ) : (
                load.status !== 'Pendiente' && (
                    <div className="flex items-center gap-2 text-muted-foreground text-xs italic">
                        <ImageIcon className="h-4 w-4"/>
                        <span>No se subió foto del camión.</span>
                    </div>
                )
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}