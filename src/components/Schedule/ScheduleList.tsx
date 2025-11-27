import { useState } from 'react';
import { useSchedule } from '@/hooks/useSchedule';
import { useSecurity } from '@/contexts/SecurityContext';
import { ScheduleCard } from './ScheduleCard';
import { EventModal } from '../Modals/EventModal';
import { PersonnelModal } from '../Modals/PersonnelModal';
import { ServiceModal } from '../Modals/ServiceModal';
import { LoadingSpinner } from '../UI/LoadingSpinner';
import { Button } from '../UI/Button';
import type { ServiceEvent } from '@/types';

export const ScheduleList = () => {
  const { groupedEvents, isLoading } = useSchedule();
  const { isAuthorized, requestAccess } = useSecurity();

  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [personnelModalOpen, setPersonnelModalOpen] = useState(false);
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<ServiceEvent | null>(null);

  const handleAddEvent = () => {
    requestAccess(() => {
      setSelectedEvent(null);
      setEventModalOpen(true);
    });
  };

  const handleEditEvent = (event: ServiceEvent) => {
    setSelectedEvent(event);
    setEventModalOpen(true);
  };

  const handleOpenPersonnel = () => {
    requestAccess(() => {
      setEventModalOpen(false);
      setPersonnelModalOpen(true);
    });
  };

  const handleOpenServices = () => {
    requestAccess(() => {
      setEventModalOpen(false);
      setServiceModalOpen(true);
    });
  };

  const handleClosePersonnel = () => {
    setPersonnelModalOpen(false);
    setEventModalOpen(true);
  };

  const handleCloseServices = () => {
    setServiceModalOpen(false);
    setEventModalOpen(true);
  };

  if (isLoading) {
    return <LoadingSpinner message="Cargando cronograma..." />;
  }

  const dates = Object.keys(groupedEvents);

  return (
    <>
      <div className="flex justify-center mb-8">
        {isAuthorized && (
          <Button
            onClick={handleAddEvent}
            className="shadow-xl transform hover:scale-105 focus:ring-4 focus:ring-amber-500 focus:ring-opacity-50 rounded-full py-3 px-6"
          >
            + Agregar Nuevo Servicio
          </Button>
        )}
      </div>

      <div className="space-y-6">
        {dates.length === 0 ? (
          <p className="text-center text-gray-500 mt-8">
            No hay servicios programados. ¡Agrega el primero!
          </p>
        ) : (
          dates.map((date) => (
            <ScheduleCard
              key={date}
              date={date}
              events={groupedEvents[date]}
              onEventClick={handleEditEvent}
            />
          ))
        )}
      </div>

      <EventModal
        isOpen={eventModalOpen}
        onClose={() => setEventModalOpen(false)}
        event={selectedEvent}
        onOpenPersonnel={handleOpenPersonnel}
        onOpenServices={handleOpenServices}
      />

      <PersonnelModal isOpen={personnelModalOpen} onClose={handleClosePersonnel} />

      <ServiceModal isOpen={serviceModalOpen} onClose={handleCloseServices} />
    </>
  );
};
