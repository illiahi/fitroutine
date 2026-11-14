import initDB from "@database/indexedDB";

export const addExerciseSet = async (
  exerciseId: number,
  setNumber: number,
  weight: number,
  reps: number
) => {
  const db = await initDB();

  return new Promise<number>((resolve, reject) => {
    const transaction = db.transaction("exerciseSets", "readwrite");
    const store = transaction.objectStore("exerciseSets");
    const request = store.add({
      exerciseId,
      setNumber,
      weight,
      reps,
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

export const getExerciseSets = async (exerciseId: number) => {
  const db = await initDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction("exerciseSets", "readonly");

    const store = transaction.objectStore("exerciseSets");
    const index = store.index("exerciseId");

    const request = index.getAll(exerciseId);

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
