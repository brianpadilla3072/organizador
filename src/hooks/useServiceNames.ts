import { useState, useEffect } from 'react';
import {
  collection,
  query,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  Timestamp,
} from 'firebase/firestore';
import { useFirebase } from '@/contexts/FirebaseContext';
import type { ServiceName } from '@/types';

export const useServiceNames = () => {
  const { db, userId, collectionPaths } = useFirebase();
  const [serviceNameList, setServiceNameList] = useState<ServiceName[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!db || !collectionPaths) return;

    setIsLoading(true);
    const q = query(collection(db, collectionPaths.serviceNames));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const services: ServiceName[] = [];
        querySnapshot.forEach((docSnap) => {
          services.push({ id: docSnap.id, ...docSnap.data() } as ServiceName);
        });

        services.sort((a, b) => a.name.localeCompare(b.name));
        setServiceNameList(services);
        setIsLoading(false);
      },
      (error) => {
        console.error('Error listening to service names:', error);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [db, collectionPaths]);

  const addServiceName = async (name: string) => {
    if (!db || !collectionPaths || !userId) return;

    if (serviceNameList.some((s) => s.name.toUpperCase() === name.toUpperCase())) {
      throw new Error(`"${name}" ya existe.`);
    }

    try {
      await addDoc(collection(db, collectionPaths.serviceNames), {
        name,
        createdAt: Timestamp.now(),
        createdBy: userId,
      });
    } catch (error) {
      console.error('Error adding service name:', error);
      throw error;
    }
  };

  const deleteServiceName = async (serviceId: string) => {
    if (!db || !collectionPaths) return;

    if (
      !window.confirm(
        '¿Eliminar este nombre de servicio? Los servicios ya programados NO se modificarán.'
      )
    ) {
      return;
    }

    try {
      await deleteDoc(doc(db, collectionPaths.serviceNames, serviceId));
    } catch (error) {
      console.error('Error deleting service name:', error);
      throw error;
    }
  };

  return {
    serviceNameList,
    isLoading,
    addServiceName,
    deleteServiceName,
  };
};
