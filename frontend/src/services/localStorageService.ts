/** Persistencia local tipada para modo sin backend. */
export const localStorageService = {
  load<T>(key: string, initialValue: T): T {
    if (typeof window === "undefined") return structuredClone(initialValue);
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) {
        this.save(key, initialValue);
        return structuredClone(initialValue);
      }
      return JSON.parse(raw) as T;
    } catch (error) {
      if (error instanceof SyntaxError) {
        window.localStorage.removeItem(key);
        this.save(key, initialValue);
        return structuredClone(initialValue);
      }
      throw error;
    }
  },
  save<T>(key: string, value: T): void {
    if (typeof window !== "undefined") window.localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key: string): void {
    if (typeof window !== "undefined") window.localStorage.removeItem(key);
  },
};

export function nextId(items: readonly { id: number }[]): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}
