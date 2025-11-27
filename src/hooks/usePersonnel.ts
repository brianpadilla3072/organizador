import { useState, useEffect } from 'react';
import {
  collection,
  query,
  onSnapshot,
  addDoc,
  Timestamp,
} from 'firebase/firestore';
import { useFirebase } from '@/contexts/FirebaseContext';
import type { Personnel } from '@/types';

export const usePersonnel = () => {
  const { db, userId, collectionPaths } = useFirebase();
  const [personnelList, setPersonnelList] = useState<Personnel[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!db || !collectionPaths) return;

    setIsLoading(true);
    const q = query(collection(db, collectionPaths.personnel));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const personnel: Personnel[] = [];
        querySnapshot.forEach((docSnap) => {
          personnel.push({ id: docSnap.id, ...docSnap.data() } as Personnel);
        });

        personnel.sort((a, b) => a.name.localeCompare(b.name));
        setPersonnelList(personnel);
        setIsLoading(false);
      },
      (error) => {
        console.error('Error listening to personnel:', error);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [db, collectionPaths]);

  const addPersonnel = async (name: string) => {
    if (!db || !collectionPaths || !userId) return;

    if (personnelList.some((p) => p.name.toUpperCase() === name.toUpperCase())) {
      throw new Error(`"${name}" ya existe.`);
    }

    try {
      await addDoc(collection(db, collectionPaths.personnel), {
        name,
        createdAt: Timestamp.now(),
        createdBy: userId,
      });
    } catch (error) {
      console.error('Error adding personnel:', error);
      throw error;
    }
  };

  return {
    personnelList,
    isLoading,
    addPersonnel,
  };
};
