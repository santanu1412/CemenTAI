'use client';

import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, limit, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Alert } from '@/lib/types';

export function useAlerts(count = 50) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // This check is to prevent errors during server-side rendering or if db is not initialized.
    if (!db) {
      setLoading(false);
      setError(new Error("Firebase is not initialized."));
      return;
    }

    try {
      const q = query(
        collection(db, 'alerts'),
        orderBy('ts', 'desc'),
        limit(count)
      );

      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const alertsData: Alert[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          // Ensure timestamp is serializable
          const docData = {
            ...data,
            ts: data.ts instanceof Timestamp ? data.ts.toDate().toISOString() : data.ts,
          }
          alertsData.push({ id: doc.id, ...docData } as Alert);
        });
        setAlerts(alertsData);
        setLoading(false);
      }, (err) => {
        console.error("Error fetching alerts:", err);
        setError(err);
        setLoading(false);
      });

      // Cleanup subscription on unmount
      return () => unsubscribe();
    } catch (err) {
      console.error("Error setting up alert listener:", err);
      setError(err as Error);
      setLoading(false);
    }
  }, [count]);

  return { alerts, loading, error };
}
