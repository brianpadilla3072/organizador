export const LoadingSpinner = ({ message = 'Cargando...' }: { message?: string }) => {
  return (
    <div className="text-center text-amber-500 mt-8">
      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500 mb-2"></div>
      <p>{message}</p>
    </div>
  );
};
