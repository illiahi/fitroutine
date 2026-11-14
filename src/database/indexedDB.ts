const DB_NAME = "RoutineDB";
const DB_VERSION = 1;

const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      // 1. 운동 루틴
      if (!db.objectStoreNames.contains("routines")) {
        db.createObjectStore("routines", {
          keyPath: "id",
          autoIncrement: true,
        });
      }

      // 2. 루틴에 속한 운동
      if (!db.objectStoreNames.contains("exercises")) {
        const exerciseStore = db.createObjectStore("exercises", {
          keyPath: "id",
          autoIncrement: true,
        });

        exerciseStore.createIndex("routineId", "routineId", {
          unique: false,
        });
      }

      // 3. 운동에 속한 세트
      if (!db.objectStoreNames.contains("exerciseSets")) {
        const setStore = db.createObjectStore("exerciseSets", {
          keyPath: "id",
          autoIncrement: true,
        });

        setStore.createIndex("exerciseId", "exerciseId", {
          unique: false,
        });
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
};

export default initDB;
