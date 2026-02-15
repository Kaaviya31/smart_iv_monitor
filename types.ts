
export enum DeviceStatus {
  NORMAL = 'Normal',
  LOW = 'Low',
  CRITICAL = 'Critical',
  CLAMPED = 'Clamped'
}

export interface IVDevice {
  id: string;
  bedNumber: string;
  patientName: string;
  totalVolumeMl: number;
  currentVolumeMl: number;
  percentage: number;
  status: DeviceStatus;
  lastUpdated: Date;
  history: { time: string; level: number }[];
}

export type ViewState = 'dashboard' | 'alerts' | 'detail';
