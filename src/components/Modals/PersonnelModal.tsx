import { useState, FormEvent } from 'react';
import { usePersonnel } from '@/hooks/usePersonnel';
import { Button } from '@/components/UI/Button';

interface PersonnelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PersonnelModal = ({ isOpen, onClose }: PersonnelModalProps) => {
  const { addPersonnel } = usePersonnel();
  const [name, setName] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      await addPersonnel(name.trim());
      setName('');
      onClose();
    } catch (error: any) {
      alert(error.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-2xl w-full max-w-sm p-6 shadow-2xl border border-gray-700">
        <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-3">
          <h3 className="text-xl font-bold text-white">Agregar Persona</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-white text-3xl leading-none"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300">Nombre:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-amber-500 focus:border-amber-500"
              autoFocus
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit">Añadir</Button>
          </div>
        </form>
      </div>
    </div>
  );
};
