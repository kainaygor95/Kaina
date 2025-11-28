import { BaseLocation, Driver, DriverStatus, Vehicle, VehicleStatus } from './types';

export const MOCK_DRIVERS: Driver[] = [
  { id: '1', name: 'Carlos Silva', meliId: 'MELI-001', phone: '11999999991', base: BaseLocation.SSP3, status: DriverStatus.ACTIVE, linkedPlate: 'ABC-1234' },
  { id: '2', name: 'João Souza', meliId: 'MELI-002', phone: '11999999992', base: BaseLocation.SSP22, status: DriverStatus.ACTIVE, linkedPlate: 'XYZ-9876' },
  { id: '3', name: 'Ana Pereira', meliId: 'MELI-003', phone: '11999999993', base: BaseLocation.SSP3, status: DriverStatus.CHURN },
  { id: '4', name: 'Roberto Lima', meliId: 'MELI-004', phone: '11999999994', base: BaseLocation.SSP15, status: DriverStatus.VACATION },
  { id: '5', name: 'Fernanda Costa', meliId: 'MELI-005', phone: '11999999995', base: BaseLocation.SSP22, status: DriverStatus.ACTIVE, linkedPlate: 'DEF-5678' },
];

const today = new Date();
const daysFromNow = (days: number) => {
  const d = new Date();
  d.setDate(today.getDate() + days);
  return d.toISOString().split('T')[0];
};

export const MOCK_VEHICLES: Vehicle[] = [
  { 
    id: 'v1', 
    plate: 'ABC-1234', 
    base: BaseLocation.SSP3, 
    status: VehicleStatus.RUNNING, 
    linkedDriverId: '1', 
    lastChecklist: daysFromNow(-10), 
    nextChecklist: daysFromNow(4) // Warning
  },
  { 
    id: 'v2', 
    plate: 'XYZ-9876', 
    base: BaseLocation.SSP22, 
    status: VehicleStatus.RUNNING, 
    linkedDriverId: '2', 
    lastChecklist: daysFromNow(-20), 
    nextChecklist: daysFromNow(-5) // Expired
  },
  { 
    id: 'v3', 
    plate: 'DEF-5678', 
    base: BaseLocation.SSP22, 
    status: VehicleStatus.RUNNING, 
    linkedDriverId: '5', 
    lastChecklist: daysFromNow(-2), 
    nextChecklist: daysFromNow(12) // OK
  },
  { 
    id: 'v4', 
    plate: 'GHI-9012', 
    base: BaseLocation.SSP3, 
    status: VehicleStatus.STOPPED, 
    stopJustification: 'Manutenção de freios',
    lastChecklist: daysFromNow(-30), 
    nextChecklist: daysFromNow(-15) // Expired
  },
  { 
    id: 'v5', 
    plate: 'JKL-3456', 
    base: BaseLocation.SSP15, 
    status: VehicleStatus.STOPPED, 
    stopJustification: 'Aguardando motorista',
    lastChecklist: daysFromNow(-1), 
    nextChecklist: daysFromNow(13) // OK
  },
];