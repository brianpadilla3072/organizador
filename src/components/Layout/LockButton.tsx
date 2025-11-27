import { useSecurity } from '@/contexts/SecurityContext';

export const LockButton = () => {
  const { isAuthorized, logout, requestAccess } = useSecurity();

  const handleClick = () => {
    if (isAuthorized) {
      logout();
    } else {
      requestAccess(() => {});
    }
  };

  return (
    <button
      onClick={handleClick}
      className="absolute top-6 right-6 p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition duration-200 shadow-lg border border-gray-700 z-10"
      title={
        isAuthorized
          ? 'Sesión de Admin Activa (Clic para Cerrar)'
          : 'Modo Lectura (Clic para ingresar)'
      }
    >
      {isAuthorized ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-green-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"
          />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-gray-600 hover:text-gray-400"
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
      )}
    </button>
  );
};
