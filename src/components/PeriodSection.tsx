import React from 'react';
import { Clock } from 'lucide-react';
import type { Appointment } from '../types';
import AppointmentCard from './AppointmentCard';

interface PeriodSectionProps {
  id: 'morning' | 'afternoon' | 'evening';
  name: string;
  icon: string;
  startTime: string;
  endTime: string;
  appointments: Appointment[];
  onRemoveAppointment: (id: string) => void;
}

const PeriodSection: React.FC<PeriodSectionProps> = ({
  id,
  name,
  icon,
  startTime,
  endTime,
  appointments,
  onRemoveAppointment,
}) => {
  const getPeriodGradient = () => {
    switch (id) {
      case 'morning':
        return 'bg-gradient-to-r from-amber-50 to-orange-50';
      case 'afternoon':
        return 'bg-gradient-to-r from-blue-50 to-cyan-50';
      case 'evening':
        return 'bg-gradient-to-r from-indigo-50 to-purple-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden h-full">
      {/* Cabeçalho do período */}
      <div className={`p-4 ${getPeriodGradient()}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{icon}</span>
            <div>
              <h3 className="text-xl font-bold text-gray-800">{name}</h3>
              <p className="text-gray-600 text-sm">
                {startTime} - {endTime}
              </p>
            </div>
          </div>
          <span className="bg-white/80 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
            {appointments.length} agendamentos
          </span>
        </div>
      </div>

      {/* Lista de agendamentos */}
      <div className="p-4">
        {appointments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Clock className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>Nenhum agendamento para este período</p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map(appointment => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                onRemove={onRemoveAppointment}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PeriodSection;