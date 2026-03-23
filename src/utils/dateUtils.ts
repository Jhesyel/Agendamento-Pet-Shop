import { format, parseISO, isToday, isTomorrow, isYesterday } from 'date-fns';
import { ptBR } from 'date-fns/locale';

// Formatar data para exibição
export const formatDisplayDate = (dateString: string): string => {
  const date = parseISO(dateString);
  if (isToday(date)) return 'Hoje';
  if (isTomorrow(date)) return 'Amanhã';
  if (isYesterday(date)) return 'Ontem';
  return format(date, "dd 'de' MMMM", { locale: ptBR });
};

// Determinar período baseado no horário
export const getPeriodFromTime = (time: string): 'morning' | 'afternoon' | 'evening' => {
  const hour = parseInt(time.split(':')[0]);
  if (hour >= 8 && hour < 12) return 'morning';
  if (hour >= 13 && hour < 19) return 'afternoon';
  return 'evening';
};

// Validar formato do telefone
export const isValidPhone = (phone: string): boolean => {
  return /^\(\d{2}\) \d{5}-\d{4}$/.test(phone);
};

// Validar se horário está dentro das faixas válidas
export const isValidTimeSlot = (time: string, validTimeSlots: Array<{ time: string }>): boolean => {
  return validTimeSlots.some(slot => slot.time === time);
};