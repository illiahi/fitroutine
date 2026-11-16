import initDB from "@database/indexedDB";
import type { ExerciseDBProps } from "@type/routine";

export const addExercise = async (routineId: number, exerciseId: number, order: number) => {
  const db = await initDB();

  return new Promise<number>((resolve, reject) => {
    const transaction = db.transaction("exercises", "readwrite");
    const store = transaction.objectStore("exercises");
    const request = store.add({
      routineId,
      exerciseId,
      order,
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

export const getExercises = async (routineId: number): Promise<ExerciseDBProps[]> => {
  const db = await initDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction("exercises", "readonly");

    const store = transaction.objectStore("exercises");
    const index = store.index("routineId");

    const request = index.getAll(routineId);

    request.onsuccess = () => {
      resolve(request.result);
      db.close();
    };

    request.onerror = () => {
      reject(request.error);
      db.close();
    };
  });
};
