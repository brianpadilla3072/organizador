import type { ServiceEvent } from '@/types';

interface ServiceItemProps {
  event: ServiceEvent;
  onClick: () => void;
  isClickable: boolean;
}

export const ServiceItem = ({ event, onClick, isClickable }: ServiceItemProps) => {
  const cursorClass = isClickable ? 'cursor-pointer hover:bg-white/5' : 'cursor-default';

  return (
    <div
      className={`service-item py-1 px-2 rounded-md ${cursorClass}`}
      onClick={isClickable ? onClick : undefined}
    >
      <h3 className="text-base font-bold text-white leading-tight break-words">
        {event.service}
      </h3>
      <p className="text-sm font-semibold text-amber-400 leading-tight break-words">
        {event.person}
      </p>
      {event.description && (
        <p className="text-xs text-gray-400 mt-1 break-words">{event.description}</p>
      )}
    </div>
  );
};
