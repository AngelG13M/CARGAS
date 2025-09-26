'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CreateLoadDialog } from './components/CreateLoadDialog';
import { LoadList } from './components/LoadList';
import { Header } from '@/components/Header';
import { DownloadReportButton } from './components/DownloadReportButton';
import { useApp } from '@/context/AppContext';
import { DriverList } from './components/DriverList';
import { CreateDriverDialog } from './components/CreateDriverDialog';

export default function AdminDashboard() {
  const { isAdminAuthenticated, drivers } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!isAdminAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAdminAuthenticated, router]);

  if (!isAdminAuthenticated) {
    return (
      <div className="flex min-h-screen w-full flex-col bg-muted/40 items-center justify-center">
        <p>Redirigiendo al login...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header title="Panel de Administración" />
      <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
        <div>
          <div className="flex items-center mb-4">
            <h2 className="text-2xl font-semibold font-headline">Gestión de Cargas</h2>
            <div className="ml-auto flex items-center gap-2">
              <DownloadReportButton />
              <CreateLoadDialog />
            </div>
          </div>
          <LoadList />
        </div>
        <div>
           <div className="flex items-center mb-4">
            <h2 className="text-2xl font-semibold font-headline">Gestión de Conductores</h2>
            <div className="ml-auto">
              <CreateDriverDialog />
            </div>
          </div>
          <DriverList />
        </div>
      </main>
    </div>
  );
}