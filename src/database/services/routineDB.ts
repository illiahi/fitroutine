import initDB from "@database/indexedDB";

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
