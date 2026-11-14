import initDB from "@database/indexedDB";

const initializeDB = async () => {
  const db = await initDB();

  db.close();
};

export default initializeDB;
