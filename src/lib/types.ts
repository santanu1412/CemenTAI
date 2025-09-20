import type { Timestamp } from "firebase/firestore";

export interface Alert {
  id: string;
  alert_id: string;
  plant_id: string;
  source: 'rule' | 'ml';
  entity_id: string;
  category: 'process' | 'maintenance';
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  message: string;
  ts: Timestamp | string; // Firestore timestamp or ISO string
  status: 'OPEN' | 'CLOSED';
}

export interface SensorDataPoint {
  date: string;
  temperature: number;
  vibration: number;
}
