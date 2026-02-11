// Simple file storage using IndexedDB for large files
// Falls back to memory storage if IndexedDB is not available

const DB_NAME = "poetryPortfolioFiles";
const STORE_NAME = "files";

interface StoredFile {
  id: string;
  type: "image" | "pdf" | "audio";
  data: string; // base64
  fileName: string;
  fileSize: number;
  timestamp: number;
}

class FileStorageManager {
  private db: IDBDatabase | null = null;
  private memoryCache: Map<string, StoredFile> = new Map();
  private isReady = false;

  async init(): Promise<void> {
    if (this.isReady) return;

    try {
      return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);

        request.onerror = () => {
          console.warn("IndexedDB init failed, using memory storage");
          this.isReady = true;
          resolve();
        };

        request.onsuccess = (event) => {
          this.db = (event.target as IDBOpenDBRequest).result;
          this.isReady = true;
          resolve();
        };

        request.onupgradeneeded = (event) => {
          const db = (event.target as IDBOpenDBRequest).result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: "id" });
          }
        };
      });
    } catch (error) {
      console.warn("IndexedDB not available, using memory storage", error);
      this.isReady = true;
    }
  }

  async saveFile(
    id: string,
    type: "image" | "pdf" | "audio",
    base64Data: string,
    fileName: string,
  ): Promise<void> {
    await this.init();

    const file: StoredFile = {
      id,
      type,
      data: base64Data,
      fileName,
      fileSize: base64Data.length,
      timestamp: Date.now(),
    };

    // Always keep in memory cache
    this.memoryCache.set(id, file);

    // Try to save to IndexedDB if available
    if (this.db) {
      try {
        return new Promise((resolve, reject) => {
          const transaction = this.db!.transaction(STORE_NAME, "readwrite");
          const store = transaction.objectStore(STORE_NAME);
          const request = store.put(file);

          request.onsuccess = () => resolve();
          request.onerror = () => reject(request.error);
          transaction.onerror = () => reject(transaction.error);
        });
      } catch (error) {
        console.warn("Failed to save to IndexedDB, using memory only", error);
      }
    }
  }

  async getFile(id: string): Promise<StoredFile | null> {
    // Check memory cache first
    if (this.memoryCache.has(id)) {
      return this.memoryCache.get(id) || null;
    }

    // Try IndexedDB
    if (this.db) {
      try {
        return new Promise((resolve, reject) => {
          const transaction = this.db!.transaction(STORE_NAME, "readonly");
          const store = transaction.objectStore(STORE_NAME);
          const request = store.get(id);

          request.onsuccess = () => {
            const result = request.result as StoredFile | undefined;
            if (result) {
              this.memoryCache.set(id, result);
            }
            resolve(result || null);
          };
          request.onerror = () => reject(request.error);
          transaction.onerror = () => reject(transaction.error);
        });
      } catch (error) {
        console.warn("Failed to read from IndexedDB", error);
        return null;
      }
    }

    return null;
  }

  async deleteFile(id: string): Promise<void> {
    this.memoryCache.delete(id);

    if (this.db) {
      try {
        return new Promise((resolve, reject) => {
          const transaction = this.db!.transaction(STORE_NAME, "readwrite");
          const store = transaction.objectStore(STORE_NAME);
          const request = store.delete(id);

          request.onsuccess = () => resolve();
          request.onerror = () => reject(request.error);
          transaction.onerror = () => reject(transaction.error);
        });
      } catch (error) {
        console.warn("Failed to delete from IndexedDB", error);
      }
    }
  }

  async clearAll(): Promise<void> {
    this.memoryCache.clear();

    if (this.db) {
      try {
        return new Promise((resolve, reject) => {
          const transaction = this.db!.transaction(STORE_NAME, "readwrite");
          const store = transaction.objectStore(STORE_NAME);
          const request = store.clear();

          request.onsuccess = () => resolve();
          request.onerror = () => reject(request.error);
          transaction.onerror = () => reject(transaction.error);
        });
      } catch (error) {
        console.warn("Failed to clear IndexedDB", error);
      }
    }
  }

  getMemoryCacheSize(): number {
    return this.memoryCache.size;
  }

  getMemoryCacheIds(): string[] {
    return Array.from(this.memoryCache.keys());
  }
}

export const fileStorage = new FileStorageManager();
