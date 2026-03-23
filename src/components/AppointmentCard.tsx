import React from 'react';
import { Clock, User, Phone, Dog, Trash2 } from 'lucide-react';
import type { Appointment } from '../types';

interface AppointmentCardProps {
  appointment: Appointment;
  onRemove: (id: string) => void;
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, onRemove }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors bg-white">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-blue-600" />
          <span className="font-semibold text-gray-800">{appointment.time}</span>
        </div>
        <button
          onClick={() => onRemove(appointment.id)}
          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded transition-colors"
          title="Remover agendamento"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Dog className="h-4 w-4 text-gray-500" />
          <span className="font-medium text-gray-800">{appointment.petName}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-gray-500" />
          <span className="text-gray-600">{appointment.tutorName}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 text-gray-500" />
          <span className="text-gray-600">{appointment.phone}</span>
        </div>
        
        <div className="mt-2 pt-2 border-t border-gray-100">
          <p className="text-sm text-gray-700">{appointment.serviceDescription}</p>
        </div>
      </div>
    </div>
  );
};

export default AppointmentCard;