'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/context/AppContext';
import { PlusCircle, Sparkles, Loader2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { suggestLoadingDataRequests } from '@/ai/flows/suggest-loading-data-requests';
import { useToast } from '@/hooks/use-toast';

export function CreateLoadDialog() {
  const { drivers, addLoad } = useApp();
  const [open, setOpen] = useState(false);
  const [loadName, setLoadName] = useState('');
  const [driverId, setDriverId] = useState<string | null>(null);
  const [taskDescription, setTaskDescription] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();

  const handleCreateLoad = () => {
    if (!loadName) {
      toast({
        title: 'Error',
        description: 'El nombre de la carga es obligatorio.',
        variant: 'destructive',
      });
      return;
    }
    addLoad({ name: loadName, driverId: driverId });
    setOpen(false);
    setLoadName('');
    setDriverId(null);
    setTaskDescription('');
    setSuggestions([]);
    toast({
      title: 'Éxito',
      description: 'La carga ha sido creada correctamente.',
    });
  };

  const handleGetSuggestions = async () => {
    if (!taskDescription) {
        toast({
            title: 'Información requerida',
            description: 'Por favor, ingrese una descripción de la tarea.',
            variant: 'destructive',
        });
        return;
    }
    setIsSuggesting(true);
    setSuggestions([]);
    try {
      const result = await suggestLoadingDataRequests(taskDescription);
      setSuggestions(result.suggestedDataRequests);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error de IA',
        description: 'No se pudieron generar las sugerencias. Intente de nuevo.',
        variant: 'destructive',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Nueva Carga
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Crear Nueva Carga</DialogTitle>
          <DialogDescription>Complete los detalles para crear una nueva asignación de carga.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nombre
            </Label>
            <Input id="name" value={loadName} onChange={(e) => setLoadName(e.target.value)} className="col-span-3" placeholder="Ej: Carga de electrónicos" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="driver" className="text-right">
              Conductor
            </Label>
            <Select onValueChange={(value) => setDriverId(value === 'null' ? null : value)} value={driverId || 'null'}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Asignar un conductor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="null">Sin asignar</SelectItem>
                {drivers.map((driver) => (
                  <SelectItem key={driver.id} value={driver.id}>
                    {driver.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="col-span-4 space-y-2">
            <Label htmlFor="task-description">Descripción de la Tarea (para IA)</Label>
            <Textarea 
              id="task-description"
              value={taskDescription}
              onChange={e => setTaskDescription(e.target.value)}
              placeholder="Describa la tarea para obtener sugerencias de datos a recopilar, ej: 'Cargar cajas de fruta en camión refrigerado'."
            />
             <Button variant="outline" size="sm" onClick={handleGetSuggestions} disabled={isSuggesting}>
              {isSuggesting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Sugerir Datos
            </Button>
          </div>
          {suggestions.length > 0 && (
            <div className="col-span-4 space-y-2 rounded-md border bg-muted/50 p-4">
              <h4 className="font-medium text-sm">Sugerencias de datos a recopilar:</h4>
              <ul className="list-disc list-inside text-sm text-muted-foreground">
                {suggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleCreateLoad}>Crear Carga</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}