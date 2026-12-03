type VoiceComment = {
  id: string;
  time: number;
  text: string;
};

type VoiceNote = {
  id: string;
  title: string;
  createdAt: number;
  audio: Blob | string;
  comments: VoiceComment[];
};

function openNotes(storageKey: string): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(`voice-notes-desk:${storageKey}`, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('notes', { keyPath: 'id' });
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}

async function withNotes<Result>(
  storageKey: string,
  mode: IDBTransactionMode,
  run: (notes: IDBObjectStore) => IDBRequest<Result>,
): Promise<Result> {
  const db = await openNotes(storageKey);
  try {
    return await new Promise<Result>((resolve, reject) => {
      const tx = db.transaction('notes', mode);
      const request = run(tx.objectStore('notes'));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

function readNotes(storageKey: string): Promise<VoiceNote[]> {
  return withNotes(storageKey, 'readonly', (notes) => notes.getAll());
}

function writeNote(storageKey: string, note: VoiceNote) {
  return withNotes(storageKey, 'readwrite', (notes) => notes.put(note));
}

function deleteNote(storageKey: string, id: string) {
  return withNotes(storageKey, 'readwrite', (notes) => notes.delete(id));
}

export { deleteNote, readNotes, type VoiceComment, type VoiceNote, writeNote };
