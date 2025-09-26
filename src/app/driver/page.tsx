'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DriverSelectionRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/driver/login');
  }, [router]);

  return (
     <div className="flex min-h-screen w-full flex-col items-center justify-center">
        <p>Redirigiendo al portal de transportistas...</p>
     </div>
  );
}