import { ServiceItem } from './ServiceItem';
import { useSecurity } from '@/contexts/SecurityContext';
import type { ServiceEvent } from '@/types';

interface ScheduleCardProps {
  date: string;
  events: ServiceEvent[];
  onEventClick: (event: ServiceEvent) => void;
}

export const ScheduleCard = ({ date, events, onEventClick }: ScheduleCardProps) => {
  const { isAuthorized } = useSecurity();

  const dateObj = new Date(date + 'T00:00:00');
  const monthYear = dateObj
    .toLocaleDateString('es-ES', { year: '2-digit', month: 'short' })
    .toUpperCase()
    .replace('.', '');
  const day = dateObj.getDate().toString().padStart(2, '0');
  const dayOfWeek = dateObj.toLocaleDateString('es-ES', { weekday: 'long' });

  return (
    <div className="event-card p-4 rounded-xl shadow-lg flex items-start space-x-4 relative group">
      {/* Bloque de fecha */}
      <div className="flex-shrink-0 text-center pr-4 border-r border-gray-700">
        <div className="text-xs font-bold text-gray-400">{monthYear}</div>
        <div className="day-number">{day}</div>
        <div className="text-sm font-light text-gray-400 capitalize mt-1">{dayOfWeek}</div>
      </div>

      {/* Lista de servicios */}
      <div className="flex-1 min-w-0 space-y-2">
        {events.map((event) => (
          <ServiceItem
            key={event.id}
            event={event}
            onClick={() => onEventClick(event)}
            isClickable={isAuthorized}
          />
        ))}
      </div>

      {/* Icono de candado */}
      <div
        className={`absolute top-4 right-4 ${
          isAuthorized ? 'opacity-100' : 'opacity-0'
        } transition-opacity text-gray-500`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
          />
        </svg>
      </div>
    </div>
  );
};
