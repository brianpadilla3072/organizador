import { useState, FormEvent } from 'react';
import { useSecurity } from '@/contexts/SecurityContext';
import { Button } from '@/components/UI/Button';

export const AuthModal = () => {
  const { showAuthModal, closeAuthModal, handleAuthSubmit } = useSecurity() as any;
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();

    const success = handleAuthSubmit(password);

    if (success) {
      setPassword('');
      setError(false);
    } else {
      setError(true);
      setShake(true);
      setPassword('');
      setTimeout(() => setShake(false), 820);
    }
  };

  if (!showAuthModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 backdrop-blur-md flex items-center justify-center p-4 z-[60]">
      <div className="bg-gray-900 rounded-2xl w-full max-w-xs p-8 shadow-2xl border border-gray-700 text-center relative">
        <button
          type="button"
          onClick={closeAuthModal}
          className="absolute top-4 right-4 text-gray-500 hover:text-white text-2xl"
        >
          &times;
        </button>

        <div className="mb-6">
          <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-amber-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white">Acceso Restringido</h3>
          <p className="text-sm text-gray-400 mt-2">
            Ingresa la clave de administrador para editar.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="Clave (admin)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`block w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white text-center focus:ring-amber-500 focus:border-amber-500 tracking-widest placeholder-gray-600 ${
              shake ? 'shake' : ''
            }`}
            autoFocus
          />

          {error && (
            <p className="text-red-500 text-xs font-bold">Clave incorrecta</p>
          )}

          <Button type="submit" className="w-full bg-white hover:bg-gray-200 text-gray-900">
            Ingresar
          </Button>
        </form>
      </div>
    </div>
  );
};
