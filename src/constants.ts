import { format } from 'date-fns';

// Períodos do dia
export const PERIODS = [
  { id: 'morning' as const, name: 'Manhã', icon: '🌅', startTime: '08:00', endTime: '12:00' },
  { id: 'afternoon' as const, name: 'Tarde', icon: '☀️', startTime: '13:00', endTime: '18:00' },
  { id: 'evening' as const, name: 'Noite', icon: '🌙', startTime: '19:00', endTime: '22:00' },
];

// Horários válidos por período
export const VALID_TIME_SLOTS: TimeSlot[] = [
  // Manhã: 08:00 - 12:00 (intervalo de 30 minutos)
  ...Array.from({ length: 9 }, (_, i) => ({
    time: `${8 + Math.floor(i / 2)}:${i % 2 === 0 ? '00' : '30'}`,
    period: 'morning' as const,
  })),
  // Tarde: 13:00 - 18:00 (intervalo de 30 minutos)
  ...Array.from({ length: 11 }, (_, i) => ({
    time: `${13 + Math.floor(i / 2)}:${i % 2 === 0 ? '00' : '30'}`,
    period: 'afternoon' as const,
  })),
  // Noite: 19:00 - 22:00 (intervalo de 30 minutos)
  ...Array.from({ length: 7 }, (_, i) => ({
    time: `${19 + Math.floor(i / 2)}:${i % 2 === 0 ? '00' : '30'}`,
    period: 'evening' as const,
  })),
];

// Dados iniciais de exemplo
export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    tutorName: 'Maria Silva',
    petName: 'Rex',
    phone: '(11) 99999-9999',
    serviceDescription: 'Consulta de rotina',
    date: format(new Date(), 'yyyy-MM-dd'),
    time: '09:00',
    period: 'morning',
  },
  {
    id: '2',
    tutorName: 'João Santos',
    petName: 'Luna',
    phone: '(11) 98888-8888',
    serviceDescription: 'Vacinação anual',
    date: format(new Date(), 'yyyy-MM-dd'),
    time: '14:30',
    period: 'afternoon',
  },
  {
    id: '3',
    tutorName: 'Ana Costa',
    petName: 'Thor',
    phone: '(11) 97777-7777',
    serviceDescription: 'Banho e tosa',
    date: format(new Date(), 'yyyy-MM-dd'),
    time: '20:00',
    period: 'evening',
  },
];

interface TimeSlot {
  time: string;
  period: 'morning' | 'afternoon' | 'evening';
}

interface Appointment {
  id: string;
  tutorName: string;
  petName: string;
  phone: string;
  serviceDescription: string;
  date: string;
  time: string;
  period: 'morning' | 'afternoon' | 'evening';
}