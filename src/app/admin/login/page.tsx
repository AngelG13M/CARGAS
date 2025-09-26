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
import { Truck, LogIn, ArrowLeft } from 'lucide-react';

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const { loginAdmin } = useApp();
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAdmin(password)) {
      toast({ title: 'Éxito', description: 'Inicio de sesión correcto.' });
      router.push('/admin');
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
            <Truck className="w-10 h-10" />
         </div>
         <h1 className="text-4xl font-bold font-headline">Carga Electrolux</h1>
         <p className="text-muted-foreground">Panel de Administración</p>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Iniciar Sesión</CardTitle>
          <CardDescription>Ingrese la contraseña para acceder al panel de administración.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="grid gap-4">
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
                Acceder
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}