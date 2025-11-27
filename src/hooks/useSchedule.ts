import { useState, useEffect } from 'react';
import {
  collection,
  query,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  Timestamp,
} from 'firebase/firestore';
import { useFirebase } from '@/contexts/FirebaseContext';
import type { ServiceEvent, GroupedEvents } from '@/types';

export const useSchedule = () => {
  const { db, userId, collectionPaths } = useFirebase();
  const [events, setEvents] = useState<ServiceEvent[]>([]);
  const [groupedEvents, setGroupedEvents] = useState<GroupedEvents>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!db || !collectionPaths) return;

    setIsLoading(true);
    const q = query(collection(db, collectionPaths.services));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const allEvents: ServiceEvent[] = [];
        querySnapshot.forEach((docSnap) => {
          allEvents.push({ id: docSnap.id, ...docSnap.data() } as ServiceEvent);
        });

        allEvents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        setEvents(allEvents);

        // Agrupar por fecha
        const grouped = allEvents.reduce((acc: GroupedEvents, event) => {
          if (!acc[event.date]) {
            acc[event.date] = [];
          }
          acc[event.date].push(event);
          return acc;
        }, {});

        setGroupedEvents(grouped);
        setIsLoading(false);
      },
      (error) => {
        console.error('Error listening to schedule:', error);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [db, collectionPaths]);

  const addEvent = async (eventData: Omit<ServiceEvent, 'id'>) => {
    if (!db || !collectionPaths || !userId) return;

    try {
      await addDoc(collection(db, collectionPaths.services), {
        ...eventData,
        createdAt: Timestamp.now(),
        updatedBy: userId,
      });
    } catch (error) {
      console.error('Error adding event:', error);
      throw error;
    }
  };

  const updateEvent = async (eventId: string, eventData: Partial<ServiceEvent>) => {
    if (!db || !collectionPaths || !userId) return;

    try {
      const docRef = doc(db, collectionPaths.services, eventId);
      await updateDoc(docRef, {
        ...eventData,
        updatedBy: userId,
      });
    } catch (error) {
      console.error('Error updating event:', error);
      throw error;
    }
  };

  const deleteEvent = async (eventId: string) => {
    if (!db || !collectionPaths) return;

    try {
      await deleteDoc(doc(db, collectionPaths.services, eventId));
    } catch (error) {
      console.error('Error deleting event:', error);
      throw error;
    }
  };

  return {
    events,
    groupedEvents,
    isLoading,
    addEvent,
    updateEvent,
    deleteEvent,
  };
};
