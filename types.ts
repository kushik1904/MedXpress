
export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  avatar: string;
}

export interface VitalSign {
  name: string;
  value: string | number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
  icon: string;
}

export interface Prescription {
  id: string;
  medication: string;
  dosage: string;
  frequency: string;
  refillsLeft: number;
  doctor: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: Date;
}

export type ViewState = 'dashboard' | 'appointments' | 'records' | 'consultation' | 'ai-assistant' | 'shopping' | 'lab-tests' | 'settings';
