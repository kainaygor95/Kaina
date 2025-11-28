export enum DriverStatus {
  ACTIVE = 'Ativo',
  CHURN = 'Churn',
  AWAY = 'Afastado',
  VACATION = 'Férias'
}

export enum VehicleStatus {
  RUNNING = 'Rodando',
  STOPPED = 'Parado'
}

export enum BaseLocation {
  SSP3 = 'SSP3',
  SSP22 = 'SSP22',
  SSP15 = 'SSP15'
}

export interface Driver {
  id: string;
  name: string;
  meliId: string;
  phone: string;
  base: BaseLocation;
  status: DriverStatus;
  linkedPlate?: string; // Plate number or null
}

export interface Vehicle {
  id: string;
  plate: string;
  base: BaseLocation;
  status: VehicleStatus;
  stopJustification?: string;
  linkedDriverId?: string;
  lastChecklist: string; // ISO Date
  nextChecklist: string; // ISO Date
}

export interface DashboardMetrics {
  totalDrivers: number;
  activeDrivers: number;
  churnDrivers: number;
  totalFleet: number;
  runningFleet: number;
  stoppedFleet: number;
  utilizationRate: number;
  checklistAlerts: {
    expired: number;
    warning: number;
    ok: number;
  };
}

// Helper to determine checklist status color
export const getChecklistStatusColor = (nextChecklistDate: string): string => {
  const today = new Date();
  const nextDate = new Date(nextChecklistDate);
  const diffTime = nextDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return 'text-red-600 bg-red-100 border-red-200'; // Expired
  if (diffDays <= 5) return 'text-yellow-600 bg-yellow-100 border-yellow-200'; // Warning
  return 'text-green-600 bg-green-100 border-green-200'; // OK
};

export const getChecklistLabel = (nextChecklistDate: string): string => {
    const today = new Date();
    const nextDate = new Date(nextChecklistDate);
    const diffTime = nextDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
    if (diffDays < 0) return 'Vencido';
    if (diffDays <= 5) return 'A Vencer';
    return 'Em dia';
};