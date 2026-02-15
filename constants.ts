
import { DeviceStatus, IVDevice } from './types';

export const INITIAL_DEVICES: IVDevice[] = [
  {
    id: 'ESP-IV-001',
    bedNumber: '101A',
    patientName: 'John Doe',
    totalVolumeMl: 1000,
    currentVolumeMl: 850,
    percentage: 85,
    status: DeviceStatus.NORMAL,
    lastUpdated: new Date(),
    history: Array.from({ length: 10 }, (_, i) => ({ time: `${10 - i}m ago`, level: 85 + i }))
  },
  {
    id: 'ESP-IV-002',
    bedNumber: '102B',
    patientName: 'Jane Smith',
    totalVolumeMl: 500,
    currentVolumeMl: 60,
    percentage: 12,
    status: DeviceStatus.LOW,
    lastUpdated: new Date(),
    history: Array.from({ length: 10 }, (_, i) => ({ time: `${10 - i}m ago`, level: 12 + i }))
  },
  {
    id: 'ESP-IV-003',
    bedNumber: '205C',
    patientName: 'Robert Wilson',
    totalVolumeMl: 1000,
    currentVolumeMl: 30,
    percentage: 3,
    status: DeviceStatus.CRITICAL,
    lastUpdated: new Date(),
    history: Array.from({ length: 10 }, (_, i) => ({ time: `${10 - i}m ago`, level: 3 + i }))
  },
  {
    id: 'ESP-IV-004',
    bedNumber: '108D',
    patientName: 'Mary Johnson',
    totalVolumeMl: 500,
    currentVolumeMl: 400,
    percentage: 80,
    status: DeviceStatus.CLAMPED,
    lastUpdated: new Date(),
    history: Array.from({ length: 10 }, (_, i) => ({ time: `${10 - i}m ago`, level: 80 }))
  }
];
