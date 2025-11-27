import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  Timestamp,
} from 'firebase/firestore';
import {
  getFirebaseConfig,
  getInitialAuthToken,
  getCollectionPaths,
  getAppId,
  DEFAULT_SERVICES,
  DEFAULT_PERSONNEL,
} from '@/config/firebase';
import type { FirebaseContextType } from '@/types';

const FirebaseContext = createContext<FirebaseContextType | null>(null);

interface FirebaseProviderProps {
  children: ReactNode;
}

export const FirebaseProvider = ({ children }: FirebaseProviderProps) => {
  const [db, setDb] = useState<any>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [collectionPaths, setCollectionPaths] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initFirebase = async () => {
      const firebaseConfig = getFirebaseConfig();

      if (Object.keys(firebaseConfig).length === 0) {
        console.error('Firebase config not found');
        setIsLoading(false);
        return;
      }

      try {
        const app = initializeApp(firebaseConfig);
        const firestore = getFirestore(app);
        const auth = getAuth(app);

        setDb(firestore);

        const initialAuthToken = getInitialAuthToken();

        if (initialAuthToken) {
          await signInWithCustomToken(auth, initialAuthToken);
        } else {
          await signInAnonymously(auth);
        }

        onAuthStateChanged(auth, async (user) => {
          if (user) {
            setUserId(user.uid);
            const appId = getAppId();
            const paths = getCollectionPaths(appId);
            setCollectionPaths(paths);

            // Inicializar datos por defecto
            await initializeDefaultData(firestore, paths);
          }
          setIsLoading(false);
        });
      } catch (error) {
        console.error('Error initializing Firebase:', error);
        setIsLoading(false);
      }
    };

    initFirebase();
  }, []);

  const initializeDefaultData = async (firestore: any, paths: any) => {
    try {
      // Servicios por defecto
      const servicesRef = collection(firestore, paths.serviceNames);
      const servicesSnapshot = await getDocs(servicesRef);

      if (servicesSnapshot.empty) {
        for (const name of DEFAULT_SERVICES) {
          await addDoc(servicesRef, {
            name,
            createdAt: Timestamp.now(),
            isDefault: true,
          });
        }
      }

      // Personal por defecto
      const personnelRef = collection(firestore, paths.personnel);
      const personnelSnapshot = await getDocs(personnelRef);

      if (personnelSnapshot.empty) {
        for (const name of DEFAULT_PERSONNEL) {
          await addDoc(personnelRef, {
            name,
            createdAt: Timestamp.now(),
            isDefault: true,
          });
        }
      }
    } catch (error) {
      console.error('Error initializing default data:', error);
    }
  };

  const value: FirebaseContextType = {
    db,
    userId,
    collectionPaths,
    isLoading,
  };

  return (
    <FirebaseContext.Provider value={value}>
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within FirebaseProvider');
  }
  return context;
};
