export interface Appointment {
  id: string;
  tutorName: string;
  petName: string;
  phone: string;
  serviceDescription: string;
  date: string;
  time: string;
  period: 'morning' | 'afternoon' | 'evening';
}

export interface TimeSlot {
  time: string;
  period: 'morning' | 'afternoon' | 'evening';
}

export interface Period {
  id: 'morning' | 'afternoon' | 'evening';
  name: string;
  icon: string;
  startTime: string;
  endTime: string;
}

export interface FormData {
  tutorName: string;
  petName: string;
  phone: string;
  serviceDescription: string;
  date: string;
  time: string;
}