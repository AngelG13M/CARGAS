'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Truck, LogIn, User, ArrowLeft } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function DriverLoginPage() {
  const [driverId, setDriverId] = useState('');
  const [password, setPassword] = useState('');
  const { drivers, loginDriver } = useApp();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!driverId) {
         toast({
            title: 'Error',
            description: 'Por favor, seleccione su perfil.',
            variant: 'destructive',
        });
        return;
    }

    if (loginDriver(driverId, password)) {
      toast({ title: 'Éxito', description: 'Inicio de sesión correcto.' });
      router.push(`/driver/${driverId}`);
    } else {
      toast({
        title: 'Error de autenticación',
        description: 'La contraseña es incorrecta.',
        variant: 'destructive',
      });
      setPassword('');
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-muted/40 p-4">
      <div className="absolute top-4 left-4">
        <Button asChild variant="ghost">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver
          </Link>
        </Button>
      </div>
      <div className="text-center mb-8">
         <div className="inline-block bg-primary text-primary-foreground p-4 rounded-full mb-4">
            <User className="w-10 h-10" />
         </div>
         <h1 className="text-4xl font-bold font-headline">Portal de Transportista</h1>
         <p className="text-muted-foreground">Bienvenido a Carga Electrolux</p>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Iniciar Sesión</CardTitle>
          <CardDescription>Seleccione su perfil e ingrese su contraseña.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="grid gap-4">
             <div className="grid gap-2">
                <Label htmlFor="driver">Perfil de Conductor</Label>
                <Select onValueChange={setDriverId} value={driverId}>
                    <SelectTrigger id="driver">
                        <SelectValue placeholder="Seleccione su nombre" />
                    </SelectTrigger>
                    <SelectContent>
                        {drivers.map((driver) => (
                        <SelectItem key={driver.id} value={driver.id}>
                            {driver.name}
                        </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full">
                <LogIn className="mr-2 h-4 w-4" />
                Ingresar
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}