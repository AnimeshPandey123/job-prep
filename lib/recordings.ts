const DB_NAME = "loop";
const STORE = "recordings";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveRecording(id: string, blob: Blob): Promise<void> {
  const db = await openDb();
  await run(db, "readwrite", (store) => store.put(blob, id));
  db.close();
}

export async function getRecording(id: string): Promise<Blob | null> {
  const db = await openDb();
  const blob = await run<Blob | undefined>(db, "readonly", (store) => store.get(id));
  db.close();
  return blob ?? null;
}

export async function clearRecordings(): Promise<void> {
  const db = await openDb();
  await run(db, "readwrite", (store) => store.clear());
  db.close();
}

function run<T>(
  db: IDBDatabase,
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = action(tx.objectStore(STORE));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
