import { useState, FormEvent } from 'react';
import { useServiceNames } from '@/hooks/useServiceNames';
import { Button } from '@/components/UI/Button';

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ServiceModal = ({ isOpen, onClose }: ServiceModalProps) => {
  const { serviceNameList, addServiceName, deleteServiceName } = useServiceNames();
  const [name, setName] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      await addServiceName(name.trim());
      setName('');
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleDelete = async (serviceId: string) => {
    try {
      await deleteServiceName(serviceId);
    } catch (error: any) {
      alert(error.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-2xl w-full max-w-sm p-6 shadow-2xl border border-gray-700">
        <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-3">
          <h3 className="text-xl font-bold text-white">Administrar Nombres de Servicio</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-white text-3xl leading-none"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mb-6 border-b border-gray-700 pb-4">
          <p className="text-sm text-gray-400">
            Agrega un nuevo nombre de servicio a la lista:
          </p>
          <div className="flex space-x-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Ej: Mantenimiento Preventivo"
              className="flex-1 bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-amber-500 focus:border-amber-500"
            />
            <Button type="submit" className="flex-shrink-0">
              Añadir
            </Button>
          </div>
        </form>

        <div className="max-h-60 overflow-y-auto">
          <p className="text-sm font-bold text-gray-300 mb-2">Servicios Guardados:</p>
          <div className="space-y-2">
            {serviceNameList.length === 0 ? (
              <p className="text-gray-500 text-sm italic">
                No hay nombres de servicio guardados.
              </p>
            ) : (
              serviceNameList.map((service) => (
                <div
                  key={service.id}
                  className="flex justify-between items-center bg-gray-700 p-2 rounded-lg"
                >
                  <span className="text-white">{service.name}</span>
                  <button
                    type="button"
                    onClick={() => handleDelete(service.id)}
                    className="text-red-400 hover:text-red-500 ml-4 transition duration-150"
                    title="Eliminar servicio"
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
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
