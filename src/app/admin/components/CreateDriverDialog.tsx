'use client';

import { useState, useEffect } from 'react';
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
import { useApp } from '@/context/AppContext';
import { PlusCircle, UserPlus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Driver } from '@/lib/types';

interface CreateDriverDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  driverToEdit?: Driver | null;
}

export function CreateDriverDialog({ open: controlledOpen, onOpenChange: controlledOnOpenChange, driverToEdit }: CreateDriverDialogProps) {
  const { addDriver, updateDriver } = useApp();
  const { toast } = useToast();

  const [internalOpen, setInternalOpen] = useState(false);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const isEditing = !!driverToEdit;

  // Use controlled state if provided, otherwise use internal state
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = controlledOpen !== undefined ? controlledOnOpenChange! : setInternalOpen;

  useEffect(() => {
    if (isEditing && driverToEdit) {
      setName(driverToEdit.name);
      setPassword(driverToEdit.password || '');
    }
  }, [isEditing, driverToEdit]);

  const resetForm = () => {
    setName('');
    setPassword('');
  };

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      resetForm();
    }
    setOpen(isOpen);
  };

  const handleSubmit = () => {
    if (!name || !password) {
      toast({
        title: 'Error',
        description: 'El nombre y la contraseña son obligatorios.',
        variant: 'destructive',
      });
      return;
    }

    if (isEditing && driverToEdit) {
        updateDriver({ ...driverToEdit, name, password });
        toast({
            title: 'Éxito',
            description: 'Perfil del conductor actualizado.',
        });
    } else {
        addDriver({ name, password });
        toast({
            title: 'Éxito',
            description: 'Nuevo conductor creado correctamente.',
        });
    }

    handleClose(false);
  };
  
  const TriggerButton = (
    <Button>
        <UserPlus className="mr-2 h-4 w-4" />
        Nuevo Conductor
    </Button>
  )

  return (
    <Dialog open={open} onOpenChange={handleClose}>
        {!isEditing && <DialogTrigger asChild>{TriggerButton}</DialogTrigger>}
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Editar Conductor' : 'Crear Nuevo Conductor'}</DialogTitle>
          <DialogDescription>
            {isEditing ? 'Actualice los datos del conductor.' : 'Complete los detalles para crear un nuevo perfil de conductor.'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nombre
            </Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" placeholder="Ej: Juan Pérez" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="password" className="text-right">
              Contraseña
            </Label>
            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="col-span-3" placeholder="Contraseña segura" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => handleClose(false)}>Cancelar</Button>
          <Button type="submit" onClick={handleSubmit}>{isEditing ? 'Guardar Cambios' : 'Crear Conductor'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}