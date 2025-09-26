export type Driver = {
  id: string;
  name: string;
  avatarUrl: string;
  password?: string;
};

export type LoadStatus = 'Pendiente' | 'Cargando' | 'Despachado';

export type Load = {
  id: string;
  name: string;
  driverId: string | null;
  status: LoadStatus;
  startTime?: string;
  endTime?: string;
  peopleCount?: number;
  truckPhotoUrl?: string;
  observations?: string;
};