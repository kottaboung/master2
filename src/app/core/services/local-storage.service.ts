import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LocalStorageService {
  private get storage(): Storage | null {
    return typeof window === 'undefined' ? null : window.localStorage;
  }

  getItem<T>(key: string): T | null {
    const storage = this.storage;
    if (!storage) {
      return null;
    }

    const value = storage.getItem(key);
    if (value === null) {
      return null;
    }

    try {
      return JSON.parse(value) as T;
    } catch {
      return value as T;
    }
  }

  setItem<T>(key: string, value: T): void {
    const storage = this.storage;
    if (!storage) {
      return;
    }

    const serializedValue = typeof value === 'string' ? value : JSON.stringify(value);
    storage.setItem(key, serializedValue);
  }

  removeItem(key: string): void {
    this.storage?.removeItem(key);
  }

  clear(): void {
    this.storage?.clear();
  }
}
