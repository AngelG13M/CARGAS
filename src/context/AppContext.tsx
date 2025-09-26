'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import type { Driver, Load } from '@/lib/types';
import { db } from '@/lib/firebase';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  query,
  orderBy
} from 'firebase/firestore';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface AppContextType {
  drivers: Driver[];
  loads: Load[];
  isAdminAuthenticated: boolean;
  authenticatedDriver: Driver | null;
  loginAdmin: (password: string) => boolean;
  loginDriver: (driverId: string, password?: string) => boolean;
  logout: () => void;
  addLoad: (load: Pick<Load, 'name' | 'driverId'>) => Promise<void>;
  updateLoad: (load: Load) => Promise<void>;
  deleteLoad: (loadId: string) => Promise<void>;
  addDriver: (driver: Omit<Driver, 'id' | 'avatarUrl'>) => Promise<void>;
  updateDriver: (driver: Driver) => Promise<void>;
  deleteDriver: (driverId: string) => Promise<void>;
  getDriverById: (id: string) => Driver | undefined;
  getLoadById: (id: string) => Load | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loads, setLoads] = useState<Load[]>([]);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [authenticatedDriver, setAuthenticatedDriver] = useState<Driver | null>(null);
  const listenersInitialized = useRef(false);

  useEffect(() => {
    // Prevent useEffect from running twice in development strict mode
    if (listenersInitialized.current) return;
    listenersInitialized.current = true;

    const driversQuery = query(collection(db, 'drivers'), orderBy('name', 'asc'));
    const unsubscribeDrivers = onSnapshot(driversQuery, (querySnapshot) => {
      const driversData: Driver[] = [];
      querySnapshot.forEach((doc) => {
        driversData.push({ id: doc.id, ...doc.data() } as Driver);
      });
      setDrivers(driversData);
    });

    const loadsQuery = query(collection(db, 'loads'), orderBy('name', 'asc'));
    const unsubscribeLoads = onSnapshot(loadsQuery, (querySnapshot) => {
      const loadsData: Load[] = [];
      querySnapshot.forEach((doc) => {
        loadsData.push({ id: doc.id, ...doc.data() } as Load);
      });
      setLoads(loadsData);
    });

    return () => {
      unsubscribeDrivers();
      unsubscribeLoads();
    };
  }, []);


  const loginAdmin = useCallback((password: string) => {
    if (password === 'Elux2025') {
      setIsAdminAuthenticated(true);
      setAuthenticatedDriver(null);
      return true;
    }
    return false;
  }, []);

  const loginDriver = useCallback((driverId: string, password?: string) => {
    const driver = drivers.find(d => d.id === driverId);
    if (driver && driver.password === password) {
      setAuthenticatedDriver(driver);
      setIsAdminAuthenticated(false);
      return true;
    }
    return false;
  }, [drivers]);

  const logout = useCallback(() => {
    setIsAdminAuthenticated(false);
    setAuthenticatedDriver(null);
  }, []);

  const addLoad = useCallback(async (newLoadData: Pick<Load, 'name' | 'driverId'>) => {
    const newLoad: Omit<Load, 'id'> = {
      ...newLoadData,
      status: 'Pendiente',
    };
    await addDoc(collection(db, 'loads'), newLoad);
  }, []);

  const updateLoad = useCallback(async (updatedLoad: Load) => {
    const { id, ...loadData } = updatedLoad;
    const loadRef = doc(db, 'loads', id);
    await updateDoc(loadRef, loadData);
  }, []);

  const deleteLoad = useCallback(async (loadId: string) => {
    await deleteDoc(doc(db, 'loads', loadId));
  }, []);

  const addDriver = useCallback(async (driverData: Omit<Driver, 'id' | 'avatarUrl'>) => {
    const randomAvatar = PlaceHolderImages.find(p => p.id.startsWith('driver-'))?.imageUrl || `https://picsum.photos/seed/${Date.now()}/200/200`;
    const newDriver: Omit<Driver, 'id'> = {
      ...driverData,
      avatarUrl: randomAvatar,
    };
    await addDoc(collection(db, 'drivers'), newDriver);
  }, []);

  const updateDriver = useCallback(async (updatedDriver: Driver) => {
    const { id, ...driverData } = updatedDriver;
    const driverRef = doc(db, 'drivers', id);
    await updateDoc(driverRef, driverData);
  }, []);

  const deleteDriver = useCallback(async (driverId: string) => {
    await deleteDoc(doc(db, 'drivers', driverId));
    // Also unassign this driver from any loads - this logic is now more complex with async operations.
    // For simplicity, we can handle this via a cloud function or ensure the UI reflects this.
    // Here, we just filter and update loads that might have this driverId.
    const loadsToUpdate = loads.filter(load => load.driverId === driverId);
    for (const load of loadsToUpdate) {
        const loadRef = doc(db, 'loads', load.id);
        await updateDoc(loadRef, { driverId: null });
    }
  }, [loads]);

  const getDriverById = useCallback((id: string) => {
    return drivers.find(d => d.id === id);
  }, [drivers]);

  const getLoadById = useCallback((id: string) => {
    return loads.find(l => l.id === id);
  }, [loads]);

  const value = {
    drivers,
    loads,
    isAdminAuthenticated,
    authenticatedDriver,
    loginAdmin,
    loginDriver,
    logout,
    addLoad,
    updateLoad,
    deleteLoad,
    addDriver,
    updateDriver,
    deleteDriver,
    getDriverById,
    getLoadById,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}