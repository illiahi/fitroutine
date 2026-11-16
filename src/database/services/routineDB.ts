import initDB from "@database/indexedDB";
import type { RoutineDBProps } from "@type/routine";

export const addRoutine = async (name: string) => {
  const db = await initDB();

  return new Promise<number>((resolve, reject) => {
    const transaction = db.transaction("routines", "readwrite");
    const store = transaction.objectStore("routines");
    const request = store.add({
      name,
      createdAt: new Date().toISOString(),
    });

    request.onsuccess = () => {
      resolve(request.result as number);
      db.close();
    };

    request.onerror = () => {
      reject(request.error);
      db.close();
    };
  });
};

export const getAllRoutine = async (): Promise<RoutineDBProps[]> => {
  const db = await initDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction("routines", "readonly");
    const store = transaction.objectStore("routines");
    const request = store.getAll();

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error);
    };

    transaction.oncomplete = () => {
      db.close();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };

    transaction.onabort = () => {
      db.close();
      reject(transaction.error);
    };
  });
};
