'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Load, LoadStatus } from '@/lib/types';
import { CheckCircle, Loader2, Hourglass, Truck, Eye, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LoadDetailsDialog } from './LoadDetailsDialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';


const StatusDisplay: React.FC<{ status: LoadStatus }> = ({ status }) => {
  switch (status) {
    case 'Pendiente':
      return (
        <Badge variant="secondary" className="w-32 justify-center">
          <Hourglass className="mr-2 h-4 w-4" />
          {status}
        </Badge>
      );
    case 'Cargando':
      return (
        <Badge variant="default" className="w-32 justify-center">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {status}
        </Badge>
      );
    case 'Despachado':
      return (
        <Badge variant="outline" className="border-accent text-accent w-32 justify-center">
          <CheckCircle className="mr-2 h-4 w-4" />
          {status}
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

export function LoadList() {
  const { loads, drivers, deleteLoad } = useApp();
  const { toast } = useToast();
  const [selectedLoad, setSelectedLoad] = useState<Load | null>(null);

  const handleDelete = (loadId: string) => {
    deleteLoad(loadId);
    toast({
      title: 'Carga eliminada',
      description: 'La carga ha sido eliminada correctamente.',
    });
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Estado de Todas las Cargas</CardTitle>
          <CardDescription>Un vistazo en tiempo real a todas las operaciones de despacho.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Carga</TableHead>
                  <TableHead>Conductor Asignado</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loads.length > 0 ? (
                  loads.map((load) => {
                    const driver = drivers.find((d) => d.id === load.driverId);
                    return (
                      <TableRow key={load.id}>
                        <TableCell className="font-medium">{load.name}</TableCell>
                        <TableCell>{driver?.name || 'Sin asignar'}</TableCell>
                        <TableCell className="text-center">
                          <div className="flex justify-center">
                            <StatusDisplay status={load.status} />
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => setSelectedLoad(load)}>
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">Ver detalles</span>
                          </Button>
                           <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Eliminar carga</span>
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>¿Está seguro de eliminar esta carga?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Esta acción no se puede deshacer. Esto eliminará permanentemente la carga
                                  y sus datos asociados.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(load.id)}
                                  className="bg-destructive hover:bg-destructive/90"
                                >
                                  Eliminar
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-48 text-center">
                      <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
                        <Truck className="w-12 h-12" />
                        <p className="text-lg">No hay cargas actualmente.</p>
                        <p className="text-sm">Cree una nueva carga para comenzar.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      {selectedLoad && (
        <LoadDetailsDialog 
          load={selectedLoad}
          driver={drivers.find(d => d.id === selectedLoad.driverId) || null}
          open={!!selectedLoad}
          onOpenChange={(isOpen) => {
            if (!isOpen) {
              setSelectedLoad(null);
            }
          }}
        />
      )}
    </>
  );
}