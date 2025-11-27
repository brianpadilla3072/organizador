import { FirebaseProvider, useFirebase } from './contexts/FirebaseContext';
import { SecurityProvider } from './contexts/SecurityContext';
import { Header } from './components/Layout/Header';
import { LockButton } from './components/Layout/LockButton';
import { ScheduleList } from './components/Schedule/ScheduleList';
import { AuthModal } from './components/Modals/AuthModal';
import { LoadingSpinner } from './components/UI/LoadingSpinner';

const AppContent = () => {
  const { isLoading } = useFirebase();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner message="Inicializando aplicación..." />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-12 max-w-4xl mx-auto relative">
      <LockButton />
      <Header />
      <ScheduleList />
      <AuthModal />
    </div>
  );
};

function App() {
  return (
    <FirebaseProvider>
      <SecurityProvider>
        <AppContent />
      </SecurityProvider>
    </FirebaseProvider>
  );
}

export default App;
