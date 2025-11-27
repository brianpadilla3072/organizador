import { useState, FormEvent, useEffect } from 'react';
import { useSchedule } from '@/hooks/useSchedule';
import { usePersonnel } from '@/hooks/usePersonnel';
import { useServiceNames } from '@/hooks/useServiceNames';
import { Button } from '@/components/UI/Button';
import type { ServiceEvent } from '@/types';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  event?: ServiceEvent | null;
  onOpenPersonnel: () => void;
  onOpenServices: () => void;
}

export const EventModal = ({
  isOpen,
  onClose,
  event,
  onOpenPersonnel,
  onOpenServices,
}: EventModalProps) => {
  const { addEvent, updateEvent, deleteEvent } = useSchedule();
  const { personnelList } = usePersonnel();
  const { serviceNameList } = useServiceNames();

  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [person, setPerson] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (event) {
      setService(event.service);
      setDate(event.date);
      setPerson(event.person);
      setDescription(event.description || '');
    } else {
      setService('');
      setDate('');
      setPerson('');
      setDescription('');
    }
  }, [event, isOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    let finalPerson = person;
    if (person === 'Múltiple') {
      const names = window.prompt('Ingresa los nombres (separados por coma):');
      if (!names?.trim()) return;
      finalPerson = names.trim();
    }

    try {
      if (event) {
        await updateEvent(event.id, { service, date, person: finalPerson, description });
      } else {
        await addEvent({ service, date, person: finalPerson, description } as ServiceEvent);
      }
      onClose();
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleDelete = async () => {
    if (!event || !window.confirm('¿Eliminar este servicio?')) return;

    try {
      await deleteEvent(event.id);
      onClose();
    } catch (error: any) {
      alert(error.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm flex items-center justify-center p-4 z-40">
      <div className="bg-gray-800 rounded-2xl w-full max-w-md p-6 shadow-2xl border border-gray-700">
        <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-3">
          <h3 className="text-2xl font-bold text-white">
            {event ? 'Editar Servicio Programado' : 'Agregar Nuevo Servicio'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-white text-3xl leading-none"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Servicio */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Nombre del Servicio/Tarea:
            </label>
            <div className="flex space-x-2 mt-1">
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
                className="block w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-amber-500 focus:border-amber-500"
              >
                <option value="">Selecciona un servicio...</option>
                {serviceNameList.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={onOpenServices}
                className="flex-shrink-0 bg-gray-600 hover:bg-gray-700 text-white font-bold w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                title="Administrar servicios"
              >
                +
              </button>
            </div>
          </div>

          {/* Fecha */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Fecha del Servicio:
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          {/* Persona */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Persona(s) Asignada(s):
            </label>
            <div className="flex space-x-2 mt-1">
              <select
                value={person}
                onChange={(e) => setPerson(e.target.value)}
                required
                className="block w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-amber-500 focus:border-amber-500"
              >
                <option value="">Selecciona una persona...</option>
                <option value="Múltiple">Múltiple (Ingresar manualmente)</option>
                {personnelList.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={onOpenPersonnel}
                className="flex-shrink-0 bg-gray-600 hover:bg-gray-700 text-white font-bold w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                title="Agregar persona"
              >
                +
              </button>
            </div>
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Descripción (Opcional):
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          {/* Botones */}
          <div className="flex justify-between pt-4">
            {event && (
              <Button type="button" variant="danger" onClick={handleDelete}>
                Eliminar
              </Button>
            )}
            <Button type="submit" className="ml-auto">
              Guardar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
