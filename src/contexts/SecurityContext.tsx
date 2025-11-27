import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ADMIN_PASSWORD, STORAGE_KEY } from '@/config/firebase';
import type { SecurityContextType } from '@/types';

const SecurityContext = createContext<SecurityContextType | null>(null);

interface SecurityProviderProps {
  children: ReactNode;
}

export const SecurityProvider = ({ children }: SecurityProviderProps) => {
  const [isAuthorized, setIsAuthorized] = useState<boolean>(
    localStorage.getItem(STORAGE_KEY) === 'true'
  );
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const requestAccess = useCallback((callback: () => void) => {
    if (isAuthorized) {
      callback();
    } else {
      setPendingAction(() => callback);
      setShowAuthModal(true);
    }
  }, [isAuthorized]);

  const handleAuthSubmit = useCallback((password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthorized(true);
      localStorage.setItem(STORAGE_KEY, 'true');
      setShowAuthModal(false);

      if (pendingAction) {
        pendingAction();
        setPendingAction(null);
      }
      return true;
    }
    return false;
  }, [pendingAction]);

  const logout = useCallback(() => {
    if (window.confirm('¿Quieres cerrar la sesión de administrador en este dispositivo?')) {
      setIsAuthorized(false);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const closeAuthModal = useCallback(() => {
    setShowAuthModal(false);
    setPendingAction(null);
  }, []);

  const value: SecurityContextType & {
    showAuthModal: boolean;
    closeAuthModal: () => void;
    handleAuthSubmit: (password: string) => boolean;
  } = {
    isAuthorized,
    requestAccess,
    logout,
    showAuthModal,
    closeAuthModal,
    handleAuthSubmit,
  };

  return (
    <SecurityContext.Provider value={value}>
      {children}
    </SecurityContext.Provider>
  );
};

export const useSecurity = () => {
  const context = useContext(SecurityContext);
  if (!context) {
    throw new Error('useSecurity must be used within SecurityProvider');
  }
  return context;
};
